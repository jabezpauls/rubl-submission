import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const campaigns = await db.campaign.findMany({
    where: { userId: authUser.userId },
    orderBy: { updatedAt: "desc" },
    include: {
      projects: {
        select: { id: true, name: true, templateId: true },
      },
      _count: { select: { projects: true } },
    },
  });

  return NextResponse.json(campaigns);
}

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, description, brandKitId } = await req.json();

  if (!name?.trim()) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const campaign = await db.campaign.create({
    data: {
      userId: authUser.userId,
      name: name.trim(),
      description: description || null,
      brandKitId: brandKitId || null,
    },
  });

  return NextResponse.json(campaign);
}
