import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateImage, extractText } from "@/lib/ai-client";
import { buildAgentContext } from "@/lib/agent-context-builder";
import {
  getToolDescriptionsForPrompt,
  parseToolCalls,
  executeTool,
  agentTools,
} from "@/lib/agent-tools";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const userId = authUser.userId;
  const { message, conversationId, pageContext } = await req.json();

  if (!message?.trim()) {
    return new Response(JSON.stringify({ error: "Message is required" }), { status: 400 });
  }

  // Get or create conversation
  let conversation;
  if (conversationId) {
    conversation = await db.agentConversation.findFirst({
      where: { id: conversationId, userId },
    });
  }

  if (!conversation) {
    conversation = await db.agentConversation.create({
      data: {
        userId,
        title: message.slice(0, 100),
      },
    });
  }

  // Save user message
  await db.agentMessage.create({
    data: {
      conversationId: conversation.id,
      role: "user",
      content: message,
    },
  });

  // Load conversation history (last 20 messages)
  const history = await db.agentMessage.findMany({
    where: { conversationId: conversation.id },
    orderBy: { createdAt: "asc" },
    take: 20,
  });

  // Build context
  const agentContext = await buildAgentContext(userId);
  const toolDescriptions = getToolDescriptionsForPrompt();

  // Build the full prompt for the AI
  const systemPrompt = `${agentContext.systemPrompt}\n\n${toolDescriptions}${
    pageContext ? `\n\nUSER'S CURRENT PAGE: ${pageContext}` : ""
  }`;

  // Build conversation as a single prompt (since we use the image gen API)
  const conversationText = history
    .map((msg: { role: string; content: string }) => {
      const prefix = msg.role === "user" ? "User" : msg.role === "agent" ? "Assistant" : "System";
      return `${prefix}: ${msg.content}`;
    })
    .join("\n\n");

  const fullPrompt = `${systemPrompt}\n\n--- CONVERSATION ---\n${conversationText}\n\nAssistant:`;

  try {
    // Call AI
    const response = await generateImage({ prompt: fullPrompt, model: "gemini-2.5-flash" });
    const agentReply = extractText(response);

    if (!agentReply) {
      return new Response(JSON.stringify({ error: "No response from AI" }), { status: 500 });
    }

    // Parse tool calls from the response
    const { cleanText, toolCalls } = parseToolCalls(agentReply);

    // Process tool calls
    const toolResults: Array<{ name: string; result: unknown; requiresApproval: boolean }> = [];
    const pendingActions: Array<{ id: string; toolName: string; parameters: Record<string, unknown>; estimatedCredits: number }> = [];

    for (const toolCall of toolCalls) {
      const toolDef = agentTools[toolCall.name];
      if (!toolDef) continue;

      if (toolDef.requiresApproval) {
        // Create a pending action for approval
        const estimatedCredits = toolDef.estimateCredits
          ? toolDef.estimateCredits(toolCall.parameters)
          : 0;

        const action = await db.agentAction.create({
          data: {
            conversationId: conversation.id,
            userId,
            toolName: toolCall.name,
            parameters: JSON.parse(JSON.stringify(toolCall.parameters)),
            status: "proposed",
            requiresApproval: true,
            estimatedCredits,
          },
        });

        pendingActions.push({
          id: action.id,
          toolName: toolCall.name,
          parameters: toolCall.parameters,
          estimatedCredits,
        });
      } else {
        // Auto-execute
        const result = await executeTool(toolCall.name, toolCall.parameters, userId);
        toolResults.push({ name: toolCall.name, result, requiresApproval: false });
      }
    }

    // Build the final response content
    let finalContent = cleanText;
    if (toolResults.length > 0) {
      const resultSummaries = toolResults
        .map((tr) => {
          const r = tr.result as { summary: string };
          return r.summary;
        })
        .join("\n\n");
      finalContent = finalContent
        ? `${finalContent}\n\n${resultSummaries}`
        : resultSummaries;
    }

    // Save agent message
    await db.agentMessage.create({
      data: {
        conversationId: conversation.id,
        role: "agent",
        content: finalContent || agentReply,
        toolCalls: toolCalls.length > 0 ? JSON.parse(JSON.stringify(toolCalls)) : undefined,
        toolResults: toolResults.length > 0 ? JSON.parse(JSON.stringify(toolResults)) : undefined,
      },
    });

    // Update conversation title if it's the first exchange
    if (history.length <= 1) {
      await db.agentConversation.update({
        where: { id: conversation.id },
        data: { title: message.slice(0, 100) },
      });
    }

    return new Response(
      JSON.stringify({
        conversationId: conversation.id,
        message: finalContent || agentReply,
        toolResults: toolResults.map((tr) => ({
          name: tr.name,
          ...((tr.result as Record<string, unknown>) || {}),
        })),
        pendingActions,
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("[Agent Chat] Error:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Agent error",
      }),
      { status: 500 }
    );
  }
}
