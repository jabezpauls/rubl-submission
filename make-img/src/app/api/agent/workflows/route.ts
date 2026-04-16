import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  getWorkflowStatus,
  runWorkflow,
  approveWorkflowStep,
} from "@/lib/workflow-engine";

// GET: List workflows or get status of a specific one
export async function GET(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const workflowId = searchParams.get("id");

  if (workflowId) {
    const status = await getWorkflowStatus(workflowId, authUser.userId);
    if (!status) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(status);
  }

  const workflows = await db.workflow.findMany({
    where: { userId: authUser.userId },
    orderBy: { createdAt: "desc" },
    take: 20,
    select: {
      id: true,
      name: true,
      status: true,
      currentStepIndex: true,
      totalCredits: true,
      createdAt: true,
    },
  });

  return NextResponse.json(workflows);
}

// POST: Approve a workflow step or resume a workflow
export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { workflowId, action, stepIndex } = await req.json();

  if (!workflowId || !action) {
    return NextResponse.json({ error: "workflowId and action required" }, { status: 400 });
  }

  switch (action) {
    case "approve_step": {
      if (typeof stepIndex !== "number") {
        return NextResponse.json({ error: "stepIndex required" }, { status: 400 });
      }
      const result = await approveWorkflowStep(workflowId, stepIndex, authUser.userId);
      return NextResponse.json(result);
    }

    case "resume": {
      const result = await runWorkflow(workflowId, authUser.userId);
      return NextResponse.json(result);
    }

    default:
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }
}
