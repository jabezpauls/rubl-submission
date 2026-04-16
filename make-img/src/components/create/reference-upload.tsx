"use client";

import { useCallback, useRef, useState } from "react";
import { useFreestyleStore, type ReferenceImage } from "@/stores/freestyle-store";
import { useUpload } from "@/hooks/use-upload";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Upload, X, ImagePlus, Loader2 } from "lucide-react";

const PURPOSE_OPTIONS: { value: ReferenceImage["purpose"]; label: string }[] = [
  { value: "product", label: "Product" },
  { value: "style", label: "Style Ref" },
  { value: "brand-asset", label: "Brand" },
  { value: "background", label: "Background" },
  { value: "other", label: "Other" },
];

function ImageCard({
  image,
  onRemove,
  onPurposeChange,
}: {
  image: ReferenceImage;
  onRemove: () => void;
  onPurposeChange: (purpose: ReferenceImage["purpose"]) => void;
}) {
  return (
    <div className="group relative flex flex-col rounded-lg border border-border bg-background overflow-hidden">
      <div className="relative aspect-square bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.url}
          alt={image.filename}
          className="w-full h-full object-cover"
        />
        <button
          onClick={onRemove}
          className="absolute top-1.5 right-1.5 size-6 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
        >
          <X className="size-3.5" />
        </button>
      </div>

      <div className="p-2 space-y-2">
        <p className="text-xs text-muted-foreground truncate">{image.filename}</p>
        <div className="flex flex-wrap gap-1">
          {PURPOSE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onPurposeChange(opt.value)}
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors cursor-pointer",
                image.purpose === opt.value
                  ? "bg-foreground text-white"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ReferenceUpload() {
  const {
    description,
    setDescription,
    referenceImages,
    addReferenceImage,
    removeReferenceImage,
    setImagePurpose,
  } = useFreestyleStore();

  const { upload, uploading } = useUpload();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = useCallback(
    async (files: FileList) => {
      for (const file of Array.from(files)) {
        if (!file.type.startsWith("image/")) continue;
        try {
          const result = await upload(file, undefined, undefined, "reference");
          addReferenceImage({
            uploadId: result.uploadId,
            url: result.s3Url,
            filename: file.name,
          });
        } catch (err) {
          console.error("Upload failed:", err);
        }
      }
    },
    [upload, addReferenceImage]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      if (e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files);
      }
    },
    [handleFiles]
  );

  const placeholders = [
    "Product launch post for our new sneaker collection — urban street style, bold and energetic...",
    "Elegant dinner party invitation with gold accents and dark background...",
    "Tech startup announcement — futuristic, blue neon theme, clean layout...",
    "Summer sale promotion — bright colors, tropical vibes, eye-catching...",
  ];

  const [placeholderIdx] = useState(() => Math.floor(Math.random() * placeholders.length));

  return (
    <div className="space-y-6">
      {/* Description */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          Describe your vision
        </label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={placeholders[placeholderIdx]}
          rows={4}
          className="resize-none text-sm bg-background"
        />
        <p className="text-xs text-muted-foreground">
          Be specific about style, mood, colors, and composition. The AI will craft the perfect generation prompt.
        </p>
      </div>

      {/* Upload Zone */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Reference images
            <span className="text-muted-foreground font-normal ml-1">(optional)</span>
          </label>
          {referenceImages.length > 0 && (
            <Badge variant="secondary" className="text-xs">
              {referenceImages.length} image{referenceImages.length !== 1 ? "s" : ""}
            </Badge>
          )}
        </div>

        <div
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 transition-all cursor-pointer",
            dragOver
              ? "border-foreground bg-muted"
              : "border-border hover:border-border hover:bg-muted/50"
          )}
        >
          {uploading ? (
            <Loader2 className="size-8 text-muted-foreground animate-spin" />
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="size-12 rounded-full bg-muted flex items-center justify-center">
                <ImagePlus className="size-5 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">
                  Drop images here or click to browse
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Product photos, brand assets, style references
                </p>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files) handleFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>
      </div>

      {/* Uploaded Images Grid */}
      {referenceImages.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {referenceImages.map((img) => (
            <ImageCard
              key={img.uploadId}
              image={img}
              onRemove={() => removeReferenceImage(img.uploadId)}
              onPurposeChange={(purpose) => setImagePurpose(img.uploadId, purpose)}
            />
          ))}

          {/* Add more button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border hover:border-border aspect-square transition-colors cursor-pointer"
          >
            <Upload className="size-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Add more</span>
          </button>
        </div>
      )}
    </div>
  );
}
