import { TemplateDefinition } from "@/types/template";

export interface PromptCompilerInput {
  template: TemplateDefinition;
  slotAssignments: Record<
    string,
    {
      imageUrl?: string;
      imageDescription?: string;
      text?: string;
      fontFamilyOverride?: string;
      colorOverride?: string;
      canvasPosition?: { x: number; y: number; width: number; height: number };
      regions?: { label: string; bounds: { x: number; y: number; width: number; height: number } }[];
    }
  >;
  selectedStylePreset?: string;
  userPromptAddition?: string;
  freestylePrompt?: string;
}

function describePosition(
  pos: { x: number; y: number; width: number; height: number },
  canvasWidth: number,
  canvasHeight: number
): string {
  const centerX = pos.x + pos.width / 2;
  const centerY = pos.y + pos.height / 2;

  // Determine horizontal position (3 zones)
  let hPos: string;
  if (centerX < canvasWidth * 0.33) hPos = "left";
  else if (centerX > canvasWidth * 0.67) hPos = "right";
  else hPos = "center";

  // Determine vertical position (3 zones)
  let vPos: string;
  if (centerY < canvasHeight * 0.33) vPos = "top";
  else if (centerY > canvasHeight * 0.67) vPos = "bottom";
  else vPos = "center";

  // Combine
  let location: string;
  if (vPos === "center" && hPos === "center") location = "center";
  else if (vPos === "center") location = `${hPos} side`;
  else if (hPos === "center") location = `${vPos} area`;
  else location = `${vPos}-${hPos} area`;

  // Determine relative size
  const area = pos.width * pos.height;
  const canvasArea = canvasWidth * canvasHeight;
  const ratio = area / canvasArea;
  let size: string;
  if (ratio > 0.3) size = "large and prominent";
  else if (ratio > 0.1) size = "medium-sized";
  else size = "small";

  return `placed in the ${location} of the image, ${size}`;
}

export interface CompiledPrompt {
  prompt: string;
  debugSections: {
    subject: string;
    background: string;
    textOverlay: string;
    style: string;
    composition: string;
    quality: string;
  };
}

export function compilePrompt(input: PromptCompilerInput): CompiledPrompt {
  const { template, slotAssignments, selectedStylePreset, userPromptAddition } = input;
  const { promptRules } = template;

  // Track which slots have uploaded images (for prompt context)
  const slotsWithImages: string[] = [];
  for (const slot of template.slots) {
    if (slotAssignments[slot.id]?.imageUrl) {
      slotsWithImages.push(slot.name);
    }
  }

  // Build subject description from image slots with subject/product/hero roles
  const subjectRoles = ["subject", "product", "hero"];
  const subjectSlot = template.slots.find(
    (s) => s.type === "image" && subjectRoles.includes(s.role)
  );
  let subjectDescription = "";
  if (subjectSlot && slotAssignments[subjectSlot.id]) {
    const assignment = slotAssignments[subjectSlot.id];
    if (assignment.imageUrl) {
      subjectDescription = `I have provided a reference image for the main subject "${subjectSlot.name}".`;
      if (assignment.imageDescription) {
        subjectDescription += ` ${assignment.imageDescription}.`;
      }
      subjectDescription += ` Use this image as the basis for the subject in the generated output.`;
    } else {
      subjectDescription = `The main subject is: ${assignment.imageDescription || "a prominent person or object"}.`;
    }
    if (assignment.canvasPosition) {
      subjectDescription += ` The subject should be ${describePosition(assignment.canvasPosition, template.canvas.width, template.canvas.height)}.`;
    }
    if (assignment.regions?.length) {
      subjectDescription += ` Focus on the ${assignment.regions.map((r) => r.label).join(", ")} region(s).`;
    }
  }

  // Build background description
  const bgSlot = template.slots.find((s) => s.role === "background");
  let backgroundDescription = "";
  if (bgSlot && slotAssignments[bgSlot.id]) {
    const bgAssignment = slotAssignments[bgSlot.id];
    if (bgAssignment.imageUrl) {
      backgroundDescription = `I have provided a reference image for the background.`;
      if (bgAssignment.imageDescription) {
        backgroundDescription += ` ${bgAssignment.imageDescription}.`;
      }
      backgroundDescription += ` Use this image as the background style/scene reference.`;
    } else if (bgAssignment.imageDescription) {
      backgroundDescription = `Background: ${bgAssignment.imageDescription}.`;
    } else {
      backgroundDescription = "Generate an appropriate complementary background.";
    }
  } else {
    backgroundDescription = "Generate an appropriate complementary background.";
  }

  // Style reference slot
  const styleRefSlot = template.slots.find((s) => s.type === "style_ref");
  let styleRefDescription = "";
  if (styleRefSlot && slotAssignments[styleRefSlot.id]?.imageUrl) {
    styleRefDescription = `I have provided a style reference image. Match the visual style, color palette, and mood of this reference image.`;
    if (slotAssignments[styleRefSlot.id].imageDescription) {
      styleRefDescription += ` ${slotAssignments[styleRefSlot.id].imageDescription}.`;
    }
  }

  // Build text overlay instructions
  const textSlots = template.slots.filter((s) => s.type === "text");
  let textOverlay = "";
  for (const slot of textSlots) {
    const assignment = slotAssignments[slot.id];
    if (assignment?.text) {
      const fontFamily = assignment.fontFamilyOverride || slot.textDefaults?.fontFamily || "bold";
      const color = assignment.colorOverride || slot.textDefaults?.color || "white";
      let posDesc = "";
      if (assignment.canvasPosition) {
        posDesc = `, ${describePosition(assignment.canvasPosition, template.canvas.width, template.canvas.height)}`;
      }
      textOverlay += `Include ${slot.role} text: "${assignment.text}" in ${fontFamily} font, ${color} color${posDesc}. `;
    }
  }

  // Resolve style modifier
  let styleModifier = "";
  if (selectedStylePreset) {
    const preset = template.stylePresets.find((p) => p.id === selectedStylePreset);
    if (preset) {
      styleModifier = preset.promptModifier;
    }
  }

  // Build composition from hints
  const composition = promptRules.compositionHints.join(". ") + ".";

  // Assemble prompt using skeleton
  let prompt = promptRules.skeleton
    .replace("{{freestyle_prompt}}", input.freestylePrompt || "")
    .replace("{{subject_description}}", subjectDescription)
    .replace("{{background_description}}", backgroundDescription)
    .replace("{{text_overlay}}", textOverlay)
    .replace("{{style_modifier}}", styleModifier)
    .replace("{{composition}}", composition);

  // Add prefix/suffix/quality/style ref
  prompt = [
    promptRules.stylePrefix,
    prompt,
    styleRefDescription,
    promptRules.styleSuffix,
    promptRules.qualityBoost,
    userPromptAddition || "",
  ]
    .filter(Boolean)
    .join(" ");

  // Clean up whitespace
  prompt = prompt.replace(/\s+/g, " ").trim();

  return {
    prompt,
    debugSections: {
      subject: subjectDescription,
      background: backgroundDescription,
      textOverlay,
      style: styleModifier,
      composition,
      quality: promptRules.qualityBoost || "",
    },
  };
}
