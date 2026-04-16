import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { executeTool } from "@/lib/agent-tools";

// POST: Approve or reject a pending action
export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { actionId, decision } = await req.json();

  if (!actionId || !["approve", "reject"].includes(decision)) {
    return NextResponse.json(
      { error: "actionId and decision (approve|reject) required" },
      { status: 400 }
    );
  }

  const action = await db.agentAction.findFirst({
    where: { id: actionId, userId: authUser.userId, status: "proposed" },
  });

  if (!action) {
    return NextResponse.json({ error: "Action not found or already processed" }, { status: 404 });
  }

  if (decision === "reject") {
    await db.agentAction.update({
      where: { id: actionId },
      data: { status: "rejected" },
    });

    // Save a system message about the rejection
    await db.agentMessage.create({
      data: {
        conversationId: action.conversationId,
        role: "system",
        content: `Action "${action.toolName}" was rejected by user.`,
      },
    });

    return NextResponse.json({ status: "rejected" });
  }

  // Approve and execute
  await db.agentAction.update({
    where: { id: actionId },
    data: { status: "executing" },
  });

  try {
    const result = await executeTool(
      action.toolName,
      action.parameters as Record<string, unknown>,
      authUser.userId
    );

    await db.agentAction.update({
      where: { id: actionId },
      data: {
        status: result.success ? "completed" : "failed",
        result: JSON.parse(JSON.stringify(result)),
        executedAt: new Date(),
      },
    });

    // Save tool result as a message
    await db.agentMessage.create({
      data: {
        conversationId: action.conversationId,
        role: "tool_result",
        content: result.summary,
        toolResults: JSON.parse(JSON.stringify([{ toolName: action.toolName, result }])),
      },
    });

    return NextResponse.json({
      status: result.success ? "completed" : "failed",
      result,
    });
  } catch (error) {
    await db.agentAction.update({
      where: { id: actionId },
      data: { status: "failed" },
    });

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Execution failed" },
      { status: 500 }
    );
  }
}

// GET: List pending actions for the user
export async function GET(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const actions = await db.agentAction.findMany({
    where: { userId: authUser.userId, status: "proposed" },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return NextResponse.json(actions);
}
