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
  const brandKit = await db.brandKit.findFirst({
    where: { id, userId: authUser.userId },
  });

  if (!brandKit) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(brandKit);
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();

  const existing = await db.brandKit.findFirst({
    where: { id, userId: authUser.userId },
  });

  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (body.isDefault) {
    await db.brandKit.updateMany({
      where: { userId: authUser.userId, isDefault: true, NOT: { id } },
      data: { isDefault: false },
    });
  }

  const updated = await db.brandKit.update({
    where: { id },
    data: {
      ...(body.name !== undefined && { name: body.name }),
      ...(body.isDefault !== undefined && { isDefault: body.isDefault }),
      ...(body.logoUrl !== undefined && { logoUrl: body.logoUrl }),
      ...(body.logoS3Key !== undefined && { logoS3Key: body.logoS3Key }),
      ...(body.primaryColor !== undefined && { primaryColor: body.primaryColor }),
      ...(body.secondaryColor !== undefined && { secondaryColor: body.secondaryColor }),
      ...(body.accentColor !== undefined && { accentColor: body.accentColor }),
      ...(body.colorPalette !== undefined && { colorPalette: body.colorPalette }),
      ...(body.primaryFont !== undefined && { primaryFont: body.primaryFont }),
      ...(body.secondaryFont !== undefined && { secondaryFont: body.secondaryFont }),
      ...(body.voiceTone !== undefined && { voiceTone: body.voiceTone }),
      ...(body.brandKeywords !== undefined && { brandKeywords: body.brandKeywords }),
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const existing = await db.brandKit.findFirst({
    where: { id, userId: authUser.userId },
  });

  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await db.brandKit.delete({ where: { id } });

  return NextResponse.json({ success: true });
}
