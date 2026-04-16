import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { uploadBuffer, getPublicUrl } from "@/lib/s3";
import { v4 as uuid } from "uuid";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const projectId = formData.get("projectId") as string | null;
  const slotId = formData.get("slotId") as string | null;
  const role = formData.get("role") as string | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "File too large. Maximum size is 10MB." }, { status: 413 });
  }

  const ext = file.name.split(".").pop() || "jpg";
  const s3Key = `uploads/${authUser.userId}/${projectId || "general"}/${uuid()}.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  await uploadBuffer(s3Key, buffer, file.type);
  const s3Url = getPublicUrl(s3Key);

  const upload = await db.upload.create({
    data: {
      userId: authUser.userId,
      projectId: projectId || null,
      filename: file.name,
      mimeType: file.type,
      fileSize: file.size,
      s3Key,
      s3Url,
      width: null,
      height: null,
      slotId: slotId || null,
      role: role || null,
    },
  });

  return NextResponse.json({
    id: upload.id,
    s3Key,
    s3Url,
  }, { status: 201 });
}
