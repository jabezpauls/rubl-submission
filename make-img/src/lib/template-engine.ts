import { TemplateDefinition } from "@/types/template";
import ytThumbnail from "@/data/templates/yt-thumbnail.json";
import instagramPost from "@/data/templates/instagram-post.json";
import marketingPoster from "@/data/templates/marketing-poster.json";

const templates: TemplateDefinition[] = [
  ytThumbnail as TemplateDefinition,
  instagramPost as TemplateDefinition,
  marketingPoster as TemplateDefinition,
];

export function getTemplateById(id: string): TemplateDefinition | undefined {
  return templates.find((t) => t.id === id);
}

export function getAllTemplates(): TemplateDefinition[] {
  return templates;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateSlotAssignments(
  template: TemplateDefinition,
  assignments: Record<string, { imageUrl?: string; text?: string }>
): ValidationResult {
  const errors: string[] = [];

  for (const slot of template.slots) {
    if (!slot.required) continue;
    const assignment = assignments[slot.id];

    if (!assignment) {
      errors.push(`Required slot "${slot.name}" is not filled`);
      continue;
    }

    if (slot.type === "text" && !assignment.text) {
      errors.push(`Required text slot "${slot.name}" is empty`);
    }

    if (slot.type === "image" && !assignment.imageUrl) {
      errors.push(`Required image slot "${slot.name}" has no image`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
