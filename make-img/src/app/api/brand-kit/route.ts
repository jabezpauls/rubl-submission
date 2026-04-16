import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const brandKits = await db.brandKit.findMany({
    where: { userId: authUser.userId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(brandKits);
}

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  // If this is marked as default, unset other defaults
  if (body.isDefault) {
    await db.brandKit.updateMany({
      where: { userId: authUser.userId, isDefault: true },
      data: { isDefault: false },
    });
  }

  const brandKit = await db.brandKit.create({
    data: {
      userId: authUser.userId,
      name: body.name || "My Brand",
      isDefault: body.isDefault ?? true,
      logoUrl: body.logoUrl || null,
      logoS3Key: body.logoS3Key || null,
      primaryColor: body.primaryColor || null,
      secondaryColor: body.secondaryColor || null,
      accentColor: body.accentColor || null,
      colorPalette: body.colorPalette || [],
      primaryFont: body.primaryFont || null,
      secondaryFont: body.secondaryFont || null,
      voiceTone: body.voiceTone || null,
      brandKeywords: body.brandKeywords || [],
    },
  });

  return NextResponse.json(brandKit);
}
