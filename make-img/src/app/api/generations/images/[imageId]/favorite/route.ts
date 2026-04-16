import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ imageId: string }> }
) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { imageId } = await params;
  const { isFavorite } = await req.json();

  const image = await db.generationImage.findFirst({
    where: { id: imageId },
    include: { generation: { select: { userId: true } } },
  });

  if (!image || image.generation.userId !== authUser.userId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updated = await db.generationImage.update({
    where: { id: imageId },
    data: { isFavorite: Boolean(isFavorite) },
  });

  // Auto-learn: when favoriting, record style/format preferences as brand memory
  if (isFavorite) {
    try {
      const generation = await db.generation.findFirst({
        where: { id: image.generationId },
        select: { stylePreset: true, prompt: true },
      });
      const brandKit = await db.brandKit.findFirst({
        where: { userId: authUser.userId, isDefault: true },
        select: { id: true },
      });
      if (generation?.stylePreset && brandKit) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (db as any).brandMemory.upsert({
          where: {
            brandKitId_category_key: {
              brandKitId: brandKit.id,
              category: "visual_patterns",
              key: `preferred_style_${generation.stylePreset}`,
            },
          },
          update: {
            confidence: { increment: 0.05 },
            content: { insight: `User frequently favorites "${generation.stylePreset}" style images` },
          },
          create: {
            brandKitId: brandKit.id,
            category: "visual_patterns",
            key: `preferred_style_${generation.stylePreset}`,
            content: { insight: `User favored "${generation.stylePreset}" style` },
            source: "agent_inferred",
            confidence: 0.5,
          },
        });
      }
    } catch {
      // Non-critical: don't fail the favorite action if memory save fails
    }
  }

  return NextResponse.json({ id: updated.id, isFavorite: updated.isFavorite });
}
