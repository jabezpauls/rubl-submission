import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const projects = await db.project.findMany({
    where: { userId: authUser.userId },
    orderBy: { updatedAt: "desc" },
    include: {
      template: {
        select: { name: true, slug: true, canvasWidth: true, canvasHeight: true },
      },
      generations: {
        orderBy: { createdAt: "desc" },
        take: 1,
        include: {
          images: { take: 1 },
        },
      },
      _count: { select: { generations: true } },
    },
  });

  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, templateId } = await req.json();

  if (!templateId) {
    return NextResponse.json({ error: "templateId is required" }, { status: 400 });
  }

  const template = await db.template.findUnique({ where: { id: templateId } });
  if (!template) {
    return NextResponse.json({ error: "Template not found" }, { status: 404 });
  }

  const project = await db.project.create({
    data: {
      name: name || `${template.name} Project`,
      userId: authUser.userId,
      templateId: template.id,
    },
  });

  return NextResponse.json(project, { status: 201 });
}
