import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const conversations = await db.agentConversation.findMany({
    where: { userId: authUser.userId },
    orderBy: { updatedAt: "desc" },
    take: 20,
    include: {
      messages: {
        orderBy: { createdAt: "desc" },
        take: 1,
        select: { content: true, createdAt: true },
      },
    },
  });

  return NextResponse.json(
    conversations.map((c: { id: string; title: string | null; updatedAt: Date; messages: Array<{ content: string; createdAt: Date }> }) => ({
      id: c.id,
      title: c.title || "New conversation",
      updatedAt: c.updatedAt,
      lastMessage: c.messages[0]?.content?.slice(0, 100) || null,
    }))
  );
}
