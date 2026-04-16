export type SlotType = "image" | "text" | "style_ref";

export type SlotRole =
  | "subject"
  | "background"
  | "style"
  | "logo"
  | "overlay"
  | "title"
  | "subtitle"
  | "description"
  | "cta"
  | "product"
  | "hero";

export interface SlotPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TextDefaults {
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  maxLength?: number;
  placeholder?: string;
}

export interface TemplateSlot {
  id: string;
  name: string;
  type: SlotType;
  role: SlotRole;
  required: boolean;
  position: SlotPosition;
  placeholder?: string;
  constraints?: {
    minWidth?: number;
    minHeight?: number;
    aspectRatio?: string;
    maxFileSize?: number;
  };
  textDefaults?: TextDefaults;
}

export interface StylePreset {
  id: string;
  name: string;
  description: string;
  promptModifier: string;
  thumbnail?: string;
}

export interface PromptRules {
  skeleton: string;
  compositionHints: string[];
  negativePrompt?: string;
  stylePrefix?: string;
  styleSuffix?: string;
  qualityBoost?: string;
}

export interface TemplateDefinition {
  id: string;
  version: number;
  name: string;
  description: string;
  category: string;
  canvas: {
    width: number;
    height: number;
  };
  thumbnail: string;
  slots: TemplateSlot[];
  promptRules: PromptRules;
  stylePresets: StylePreset[];
  tags: string[];
}
