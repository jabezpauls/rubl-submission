import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { getPublicUrl } from "@/lib/s3";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { s3Key, filename, mimeType, fileSize, width, height, projectId, slotId, role } =
    await req.json();

  if (!s3Key || !filename || !mimeType) {
    return NextResponse.json(
      { error: "s3Key, filename, and mimeType are required" },
      { status: 400 }
    );
  }

  const s3Url = getPublicUrl(s3Key);

  const upload = await db.upload.create({
    data: {
      userId: authUser.userId,
      projectId: projectId || null,
      filename,
      mimeType,
      fileSize: fileSize || 0,
      s3Key,
      s3Url,
      width: width || null,
      height: height || null,
      slotId: slotId || null,
      role: role || null,
    },
  });

  return NextResponse.json(upload, { status: 201 });
}

export async function GET(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("projectId");

  const uploads = await db.upload.findMany({
    where: {
      userId: authUser.userId,
      ...(projectId && { projectId }),
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(uploads);
}
