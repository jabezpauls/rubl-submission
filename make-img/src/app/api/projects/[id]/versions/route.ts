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

  const project = await db.project.findFirst({
    where: { id, userId: authUser.userId },
  });

  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const versions = await db.projectVersion.findMany({
    where: { projectId: id },
    orderBy: { version: "desc" },
    take: 50,
  });

  return NextResponse.json(versions);
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { label, editorState, thumbnailUrl, generationId } = await req.json();

  const project = await db.project.findFirst({
    where: { id, userId: authUser.userId },
  });

  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Get next version number
  const lastVersion = await db.projectVersion.findFirst({
    where: { projectId: id },
    orderBy: { version: "desc" },
    select: { version: true },
  });

  const nextVersion = (lastVersion?.version || 0) + 1;

  const version = await db.projectVersion.create({
    data: {
      projectId: id,
      version: nextVersion,
      label: label || `Version ${nextVersion}`,
      editorState: editorState || project.editorState || {},
      thumbnailUrl: thumbnailUrl || null,
      generationId: generationId || null,
    },
  });

  return NextResponse.json(version);
}
