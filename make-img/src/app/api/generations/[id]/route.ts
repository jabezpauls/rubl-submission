import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const generation = await db.generation.findFirst({
    where: { id, userId: authUser.userId },
    include: { images: { orderBy: { variationIdx: "asc" } } },
  });

  if (!generation) {
    return NextResponse.json({ error: "Generation not found" }, { status: 404 });
  }

  return NextResponse.json({
    id: generation.id,
    status: generation.status,
    prompt: generation.prompt,
    promptDebug: generation.promptDebug,
    model: generation.model,
    variationCount: generation.variationCount,
    completedCount: generation.completedCount,
    errorMessage: generation.errorMessage,
    images: generation.images.map((img) => ({
      id: img.id,
      url: img.s3Url,
      variationIdx: img.variationIdx,
      isSelected: img.isSelected,
    })),
    createdAt: generation.createdAt,
  });
}
