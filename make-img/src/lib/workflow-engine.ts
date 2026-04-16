import { db } from "@/lib/db";
import { executeTool, type ToolResult } from "@/lib/agent-tools";

export interface WorkflowStep {
  toolName: string;
  parameters: Record<string, unknown>;
  dependsOn?: number[]; // indices of steps this depends on
  approvalRequired: boolean;
  status: "pending" | "running" | "completed" | "failed" | "waiting_approval" | "skipped";
  result?: ToolResult;
  label?: string; // human-readable description
}

export interface WorkflowDefinition {
  name: string;
  steps: WorkflowStep[];
  campaignId?: string;
}

/**
 * Create a new workflow from a definition.
 */
export async function createWorkflow(
  userId: string,
  definition: WorkflowDefinition,
  conversationId?: string
): Promise<string> {
  // Estimate total credits
  const totalCredits = definition.steps.filter(
    (s) => s.approvalRequired
  ).length; // rough estimate: 1 credit per approval-required step

  const workflow = await db.workflow.create({
    data: {
      userId,
      conversationId: conversationId || null,
      campaignId: definition.campaignId || null,
      name: definition.name,
      steps: JSON.parse(JSON.stringify(definition.steps)),
      status: "draft",
      currentStepIndex: 0,
      totalCredits,
    },
  });

  return workflow.id;
}

/**
 * Run a workflow from its current step.
 * Pauses at approval checkpoints.
 * Returns the updated steps and whether the workflow is complete.
 */
export async function runWorkflow(
  workflowId: string,
  userId: string
): Promise<{ status: string; currentStep: number; steps: WorkflowStep[]; message: string }> {
  const workflow = await db.workflow.findFirst({
    where: { id: workflowId, userId },
  });

  if (!workflow) {
    return { status: "error", currentStep: 0, steps: [], message: "Workflow not found" };
  }

  const steps = workflow.steps as unknown as WorkflowStep[];
  let currentIdx = workflow.currentStepIndex;
  let statusMessage = "";

  // Update workflow to running
  await db.workflow.update({
    where: { id: workflowId },
    data: { status: "running" },
  });

  while (currentIdx < steps.length) {
    const step = steps[currentIdx];

    // Check dependencies
    if (step.dependsOn && step.dependsOn.length > 0) {
      const allDepsComplete = step.dependsOn.every(
        (depIdx) => steps[depIdx]?.status === "completed"
      );
      if (!allDepsComplete) {
        // Can't run yet - skip to next or wait
        const anyDepFailed = step.dependsOn.some(
          (depIdx) => steps[depIdx]?.status === "failed"
        );
        if (anyDepFailed) {
          step.status = "skipped";
          currentIdx++;
          continue;
        }
        break; // Wait for deps
      }
    }

    // Check if approval is needed
    if (step.approvalRequired && step.status !== "running") {
      step.status = "waiting_approval";
      statusMessage = `Step ${currentIdx + 1}/${steps.length} "${step.label || step.toolName}" requires approval.`;
      break;
    }

    // Execute the step
    step.status = "running";
    await saveStepProgress(workflowId, steps, currentIdx);

    try {
      // Resolve dynamic parameters from previous step results
      const resolvedParams = resolveParameters(step.parameters, steps);
      const result = await executeTool(step.toolName, resolvedParams, userId);

      step.result = result;
      step.status = result.success ? "completed" : "failed";

      if (!result.success) {
        statusMessage = `Step ${currentIdx + 1} "${step.label || step.toolName}" failed: ${result.error}`;
        await saveStepProgress(workflowId, steps, currentIdx, "paused");
        return { status: "paused", currentStep: currentIdx, steps, message: statusMessage };
      }
    } catch (error) {
      step.status = "failed";
      statusMessage = `Step ${currentIdx + 1} failed: ${error instanceof Error ? error.message : "Unknown error"}`;
      await saveStepProgress(workflowId, steps, currentIdx, "paused");
      return { status: "paused", currentStep: currentIdx, steps, message: statusMessage };
    }

    currentIdx++;
  }

  // Check if complete
  const allDone = steps.every(
    (s) => s.status === "completed" || s.status === "skipped"
  );

  const finalStatus = allDone ? "completed" : "running";
  await saveStepProgress(workflowId, steps, currentIdx, finalStatus);

  if (allDone) {
    statusMessage = `Workflow "${workflow.name}" completed. ${steps.filter((s) => s.status === "completed").length}/${steps.length} steps succeeded.`;
  } else if (!statusMessage) {
    const waitingStep = steps.find((s) => s.status === "waiting_approval");
    if (waitingStep) {
      statusMessage = `Waiting for approval on "${waitingStep.label || waitingStep.toolName}"`;
    }
  }

  return { status: finalStatus, currentStep: currentIdx, steps, message: statusMessage };
}

/**
 * Approve a specific step in a workflow and continue execution.
 */
export async function approveWorkflowStep(
  workflowId: string,
  stepIndex: number,
  userId: string
): Promise<{ status: string; currentStep: number; steps: WorkflowStep[]; message: string }> {
  const workflow = await db.workflow.findFirst({
    where: { id: workflowId, userId },
  });

  if (!workflow) {
    return { status: "error", currentStep: 0, steps: [], message: "Workflow not found" };
  }

  const steps = workflow.steps as unknown as WorkflowStep[];
  if (stepIndex < steps.length && steps[stepIndex].status === "waiting_approval") {
    steps[stepIndex].status = "running"; // Mark as approved for execution
  }

  await saveStepProgress(workflowId, steps, stepIndex);
  return runWorkflow(workflowId, userId);
}

/**
 * Get workflow status.
 */
export async function getWorkflowStatus(workflowId: string, userId: string) {
  const workflow = await db.workflow.findFirst({
    where: { id: workflowId, userId },
  });

  if (!workflow) return null;

  return {
    id: workflow.id,
    name: workflow.name,
    status: workflow.status,
    currentStepIndex: workflow.currentStepIndex,
    steps: workflow.steps as unknown as WorkflowStep[],
    totalCredits: workflow.totalCredits,
    createdAt: workflow.createdAt,
  };
}

// ---- Helpers ----

async function saveStepProgress(
  workflowId: string,
  steps: WorkflowStep[],
  currentIdx: number,
  status?: string
) {
  const data: Record<string, unknown> = {
    steps: JSON.parse(JSON.stringify(steps)),
    currentStepIndex: currentIdx,
  };
  if (status) data.status = status;

  await db.workflow.update({ where: { id: workflowId }, data });
}

/**
 * Resolve dynamic parameter references like {{step.0.result.data.projectId}}
 */
function resolveParameters(
  params: Record<string, unknown>,
  steps: WorkflowStep[]
): Record<string, unknown> {
  const resolved: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && value.startsWith("{{step.")) {
      const match = value.match(/^\{\{step\.(\d+)\.result\.(.+)\}\}$/);
      if (match) {
        const stepIdx = parseInt(match[1]);
        const path = match[2].split(".");
        let obj: unknown = steps[stepIdx]?.result;
        for (const segment of path) {
          if (obj && typeof obj === "object") {
            obj = (obj as Record<string, unknown>)[segment];
          } else {
            obj = undefined;
            break;
          }
        }
        resolved[key] = obj ?? value;
      } else {
        resolved[key] = value;
      }
    } else {
      resolved[key] = value;
    }
  }

  return resolved;
}

// ---- Pre-built Workflow Templates ----

export function buildCampaignContentWorkflow(
  campaignName: string,
  contentSlots: Array<{ platform: string; format: string; theme: string; style?: string }>,
  campaignId?: string
): WorkflowDefinition {
  const steps: WorkflowStep[] = [];

  // Step 0: Generate copy for the campaign
  steps.push({
    toolName: "generate_copy",
    parameters: {
      description: `Marketing campaign: ${campaignName}. Create compelling copy for a multi-platform campaign covering: ${contentSlots.map((s) => s.platform).join(", ")}`,
      tone: "professional",
    },
    approvalRequired: false,
    status: "pending",
    label: "Generate campaign copy",
  });

  // Steps 1+: Generate image for each slot
  contentSlots.forEach((slot, i) => {
    steps.push({
      toolName: "generate_image",
      parameters: {
        description: `${campaignName} - ${slot.theme}`,
        format: slot.format,
        style: slot.style || "bold-typography",
        projectName: `${campaignName} - ${slot.platform} ${slot.theme}`,
      },
      dependsOn: [0],
      approvalRequired: true,
      status: "pending",
      label: `Generate ${slot.platform} image: ${slot.theme}`,
    });
  });

  return {
    name: `${campaignName} - Full Content`,
    steps,
    campaignId,
  };
}

export function buildResizeWorkflow(
  sourceProjectId: string,
  sourceImageUrl: string,
  targetFormats: Array<{ formatId: string; name: string; width: number; height: number }>
): WorkflowDefinition {
  const steps: WorkflowStep[] = targetFormats.map((format) => ({
    toolName: "resize_image",
    parameters: {
      imageUrl: sourceImageUrl,
      targetWidth: format.width,
      targetHeight: format.height,
      targetName: format.name,
      projectId: sourceProjectId,
    },
    approvalRequired: true,
    status: "pending" as const,
    label: `Resize to ${format.name} (${format.width}x${format.height})`,
  }));

  return {
    name: "Multi-format Resize",
    steps,
  };
}
