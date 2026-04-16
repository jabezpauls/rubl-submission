import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { v4 as uuid } from "uuid";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, description, canvasWidth, canvasHeight, slots, promptRules, stylePresets, tags } = await req.json();

  if (!name?.trim() || !canvasWidth || !canvasHeight) {
    return NextResponse.json(
      { error: "name, canvasWidth, and canvasHeight are required" },
      { status: 400 }
    );
  }

  const slug = `user-${authUser.userId.slice(0, 8)}-${name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}-v1`;

  const definition = {
    id: slug,
    version: 1,
    name,
    description: description || "",
    category: "custom",
    canvas: { width: canvasWidth, height: canvasHeight },
    slots: slots || [],
    promptRules: promptRules || {
      skeleton: "{{freestyle_prompt}}",
      compositionHints: [],
      stylePrefix: "",
      styleSuffix: "",
      qualityBoost: "high resolution, sharp details, professional quality",
    },
    stylePresets: stylePresets || [
      { id: "photorealistic", name: "Photorealistic", description: "Realistic look", promptModifier: "photorealistic, professional photography" },
      { id: "illustration", name: "Illustration", description: "Digital art", promptModifier: "digital illustration, clean vector art" },
      { id: "minimalist", name: "Minimalist", description: "Clean design", promptModifier: "minimalist design, clean lines" },
    ],
    tags: tags || ["custom"],
  };

  const template = await db.template.create({
    data: {
      slug,
      name,
      description: description || null,
      category: "custom",
      version: 1,
      isSystem: false,
      creatorId: authUser.userId,
      canvasWidth,
      canvasHeight,
      definition,
      tags: tags || ["custom"],
      isActive: true,
    },
  });

  return NextResponse.json(template);
}
