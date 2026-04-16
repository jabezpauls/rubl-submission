import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { getPresignedUploadUrl } from "@/lib/s3";
import { v4 as uuid } from "uuid";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { filename, mimeType, projectId } = await req.json();

  if (!filename || !mimeType) {
    return NextResponse.json(
      { error: "filename and mimeType are required" },
      { status: 400 }
    );
  }

  const ext = filename.split(".").pop() || "jpg";
  const s3Key = `uploads/${authUser.userId}/${projectId || "general"}/${uuid()}.${ext}`;

  const presignedUrl = await getPresignedUploadUrl(s3Key, mimeType);

  return NextResponse.json({ presignedUrl, s3Key });
}
