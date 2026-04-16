import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { compilePrompt } from "@/lib/prompt-compiler";
import { TemplateDefinition } from "@/types/template";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { templateId, slotAssignments, stylePreset, userPromptAddition } =
    await req.json();

  if (!templateId) {
    return NextResponse.json({ error: "templateId is required" }, { status: 400 });
  }

  const templateRecord = await db.template.findFirst({
    where: { OR: [{ id: templateId }, { slug: templateId }] },
  });

  if (!templateRecord) {
    return NextResponse.json({ error: "Template not found" }, { status: 404 });
  }

  const template = templateRecord.definition as unknown as TemplateDefinition;

  const compiled = compilePrompt({
    template,
    slotAssignments: slotAssignments || {},
    selectedStylePreset: stylePreset,
    userPromptAddition,
  });

  return NextResponse.json(compiled);
}
