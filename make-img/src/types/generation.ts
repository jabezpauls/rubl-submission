export interface GenerationRequest {
  projectId: string;
  templateId: string;
  slotAssignments: Record<string, SlotAssignmentInput>;
  stylePreset?: string;
  userPromptAddition?: string;
  variationCount: number;
  model?: "gemini-3.1-flash-image" | "gemini-3.1-pro-high";
}

export interface SlotAssignmentInput {
  imageUrl?: string;
  imageDescription?: string;
  text?: string;
  regions?: RegionInput[];
}

export interface RegionInput {
  label: string;
  bounds: { x: number; y: number; width: number; height: number };
}

export interface GenerationResult {
  id: string;
  status: "pending" | "generating" | "completed" | "error";
  prompt: string;
  images: GenerationImageResult[];
  variationCount: number;
  completedCount: number;
  errorMessage?: string;
}

export interface GenerationImageResult {
  id: string;
  url: string;
  variationIdx: number;
  isSelected: boolean;
}
