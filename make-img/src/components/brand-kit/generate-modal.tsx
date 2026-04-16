"use client";

import { useState, useRef, useCallback } from "react";
import { Wand2, Upload, Link2, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

const FONT_OPTIONS = [
  "Inter", "Roboto", "Open Sans", "Montserrat", "Lato", "Poppins",
  "Playfair Display", "Merriweather", "Oswald", "Raleway",
  "Impact", "Arial Black", "Georgia", "Helvetica",
];

interface GeneratedBrandKit {
  name: string;
  primaryColor: string | null;
  secondaryColor: string | null;
  accentColor: string | null;
  colorPalette: string[];
  primaryFont: string | null;
  secondaryFont: string | null;
  voiceTone: string | null;
  brandKeywords: string[];
}

type ModalStep = "input" | "loading" | "review";

interface GenerateBrandKitModalProps {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
}

function ColorSwatch({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | null;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value || "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded border cursor-pointer"
        />
        <Input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
          className="text-sm h-10 font-mono w-28"
        />
      </div>
    </div>
  );
}

const EMPTY_KIT: GeneratedBrandKit = {
  name: "Generated Brand Kit",
  primaryColor: null,
  secondaryColor: null,
  accentColor: null,
  colorPalette: [],
  primaryFont: null,
  secondaryFont: null,
  voiceTone: null,
  brandKeywords: [],
};

export function GenerateBrandKitModal({
  open,
  onClose,
  onSaved,
}: GenerateBrandKitModalProps) {
  const [step, setStep] = useState<ModalStep>("input");

  // Input step state
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [logoInputMode, setLogoInputMode] = useState<"file" | "url">("file");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [logoUrlInput, setLogoUrlInput] = useState("");

  // Upload result
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState<string | null>(null);
  const [uploadedLogoS3Key, setUploadedLogoS3Key] = useState<string | null>(null);

  // Review step state
  const [reviewForm, setReviewForm] = useState<GeneratedBrandKit>(EMPTY_KIT);
  const [reviewLogoUrl, setReviewLogoUrl] = useState<string | null>(null);
  const [keywordInput, setKeywordInput] = useState("");

  // Shared
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
      setLogoFile(file);
      setLogoPreviewUrl(URL.createObjectURL(file));
      setLogoUrlInput("");
    },
    [logoPreviewUrl]
  );

  const handleClearFile = useCallback(() => {
    if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
    setLogoFile(null);
    setLogoPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [logoPreviewUrl]);

  const handleClose = useCallback(() => {
    if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
    setStep("input");
    setWebsiteUrl("");
    setLogoInputMode("file");
    setLogoFile(null);
    setLogoPreviewUrl(null);
    setLogoUrlInput("");
    setUploadedLogoUrl(null);
    setUploadedLogoS3Key(null);
    setReviewForm(EMPTY_KIT);
    setReviewLogoUrl(null);
    setKeywordInput("");
    setError(null);
    setSaving(false);
    onClose();
  }, [logoPreviewUrl, onClose]);

  const handleGenerate = useCallback(async () => {
    setError(null);
    const url = websiteUrl.trim();

    if (!url) {
      setError("Please enter a website URL.");
      return;
    }
    if (!/^https?:\/\//i.test(url)) {
      setError("Website URL must start with http:// or https://");
      return;
    }
    try {
      new URL(url);
    } catch {
      setError("Invalid website URL.");
      return;
    }

    setStep("loading");

    try {
      let finalLogoUrl: string | null = null;
      let finalLogoS3Key: string | null = null;

      if (logoInputMode === "file" && logoFile) {
        // Step 1: Presign
        const presignRes = await fetch("/api/uploads/presign", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: logoFile.name, mimeType: logoFile.type }),
        });
        if (!presignRes.ok) throw new Error("Failed to get upload URL for logo.");
        const { presignedUrl, s3Key } = await presignRes.json();

        // Step 2: Upload to S3
        const putRes = await fetch(presignedUrl, {
          method: "PUT",
          body: logoFile,
          headers: { "Content-Type": logoFile.type },
        });
        if (!putRes.ok) throw new Error("Failed to upload logo to storage.");

        // Step 3: Register in DB
        const registerRes = await fetch("/api/uploads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            s3Key,
            filename: logoFile.name,
            mimeType: logoFile.type,
            fileSize: logoFile.size,
          }),
        });
        if (!registerRes.ok) throw new Error("Failed to register logo upload.");
        const uploadRecord = await registerRes.json();
        finalLogoUrl = uploadRecord.s3Url;
        finalLogoS3Key = s3Key;
      } else if (logoInputMode === "url" && logoUrlInput.trim()) {
        finalLogoUrl = logoUrlInput.trim();
      }

      setUploadedLogoUrl(finalLogoUrl);
      setUploadedLogoS3Key(finalLogoS3Key);

      // Call generate endpoint
      const generateRes = await fetch("/api/brand-kit/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ websiteUrl: url, logoUrl: finalLogoUrl }),
      });

      if (!generateRes.ok) {
        const errData = await generateRes.json().catch(() => ({}));
        throw new Error(
          (errData as { error?: string }).error ||
            `Generation failed (${generateRes.status}). Please try again.`
        );
      }

      const kitData: GeneratedBrandKit = await generateRes.json();
      setReviewForm(kitData);
      setReviewLogoUrl(finalLogoUrl);
      setStep("review");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed. Please try again.");
      setStep("input");
    }
  }, [websiteUrl, logoInputMode, logoFile, logoUrlInput]);

  const handleSave = useCallback(async () => {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/brand-kit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...reviewForm,
          logoUrl: reviewLogoUrl,
          logoS3Key: uploadedLogoS3Key,
          isDefault: false,
        }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error((errData as { error?: string }).error || "Failed to save brand kit.");
      }
      handleClose();
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  }, [reviewForm, reviewLogoUrl, uploadedLogoS3Key, handleClose, onSaved]);

  const stepTitle = {
    input: "Generate Brand Kit from Website",
    loading: "Analyzing Your Brand...",
    review: "Review Generated Brand Kit",
  }[step];

  const stepDescription = {
    input:
      "Enter your website URL and optionally upload your logo to auto-generate a brand kit.",
    loading:
      "Scraping your website CSS and running AI analysis. This typically takes 10–30 seconds.",
    review: "Review and edit the generated brand kit, then save it.",
  }[step];

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) handleClose(); }}>
      <DialogContent
        className="sm:max-w-xl flex flex-col max-h-[90vh] overflow-hidden"
        showCloseButton={step !== "loading"}
      >
        <DialogHeader className="shrink-0">
          <DialogTitle>{stepTitle}</DialogTitle>
          <DialogDescription>{stepDescription}</DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 min-h-0 -mx-6 px-6">
          {step === "input" && (
            <div className="space-y-5 py-2">
              {/* Website URL */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Website URL</label>
                <Input
                  type="url"
                  placeholder="https://yourwebsite.com"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleGenerate(); }}
                  autoFocus
                />
                <p className="text-xs text-muted-foreground">
                  We&apos;ll extract colors and fonts from your site&apos;s CSS.
                </p>
              </div>

              {/* Logo Section */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Logo (optional)</label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant={logoInputMode === "file" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setLogoInputMode("file")}
                  >
                    <Upload className="size-3.5" />
                    Upload File
                  </Button>
                  <Button
                    type="button"
                    variant={logoInputMode === "url" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setLogoInputMode("url")}
                  >
                    <Link2 className="size-3.5" />
                    Paste URL
                  </Button>
                </div>

                {logoInputMode === "file" && (
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    {!logoFile ? (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 hover:bg-accent/50 transition-colors"
                      >
                        <Upload className="size-6 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload PNG, JPG, or SVG
                        </p>
                      </button>
                    ) : (
                      <div className="flex items-center gap-3 border rounded-lg p-3">
                        {logoPreviewUrl && (
                          <img
                            src={logoPreviewUrl}
                            alt="Logo preview"
                            className="w-12 h-12 object-contain rounded border bg-muted p-1"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{logoFile.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {(logoFile.size / 1024).toFixed(0)} KB
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={handleClearFile}
                        >
                          <X className="size-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {logoInputMode === "url" && (
                  <Input
                    type="url"
                    placeholder="https://example.com/logo.png"
                    value={logoUrlInput}
                    onChange={(e) => setLogoUrlInput(e.target.value)}
                  />
                )}
              </div>
            </div>
          )}

          {step === "loading" && (
            <div className="flex flex-col items-center justify-center py-14 space-y-4">
              <Loader2 className="size-10 animate-spin text-primary" />
              <div className="text-center space-y-1">
                <p className="text-sm font-medium">Analyzing your brand...</p>
                <p className="text-xs text-muted-foreground max-w-sm">
                  Scraping website CSS, extracting colors and fonts, then running AI analysis.
                </p>
              </div>
            </div>
          )}

          {step === "review" && (
            <div className="space-y-6 py-2">
              {/* Logo preview */}
              {reviewLogoUrl && (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Logo</label>
                  <img
                    src={reviewLogoUrl}
                    alt="Brand logo"
                    className="h-16 w-auto object-contain rounded border bg-muted p-2"
                  />
                </div>
              )}

              {/* Brand name */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Brand Name</label>
                <Input
                  value={reviewForm.name}
                  onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                  placeholder="My Brand"
                />
              </div>

              {/* Colors */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Brand Colors</h3>
                <div className="flex flex-wrap gap-4">
                  <ColorSwatch
                    label="Primary"
                    value={reviewForm.primaryColor}
                    onChange={(v) => setReviewForm({ ...reviewForm, primaryColor: v })}
                  />
                  <ColorSwatch
                    label="Secondary"
                    value={reviewForm.secondaryColor}
                    onChange={(v) => setReviewForm({ ...reviewForm, secondaryColor: v })}
                  />
                  <ColorSwatch
                    label="Accent"
                    value={reviewForm.accentColor}
                    onChange={(v) => setReviewForm({ ...reviewForm, accentColor: v })}
                  />
                </div>
              </div>

              {/* Color palette */}
              {reviewForm.colorPalette.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold">Additional Palette</h3>
                  <div className="flex flex-wrap gap-2">
                    {reviewForm.colorPalette.map((color, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <div
                          className="w-7 h-7 rounded border flex-shrink-0"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                        <span className="text-xs font-mono text-muted-foreground">
                          {color}
                        </span>
                        <button
                          className="text-muted-foreground hover:text-destructive text-sm leading-none"
                          onClick={() =>
                            setReviewForm({
                              ...reviewForm,
                              colorPalette: reviewForm.colorPalette.filter((_, j) => j !== i),
                            })
                          }
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Fonts */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Fonts</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">
                      Primary Font
                    </label>
                    <select
                      value={reviewForm.primaryFont || ""}
                      onChange={(e) =>
                        setReviewForm({
                          ...reviewForm,
                          primaryFont: e.target.value || null,
                        })
                      }
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option value="">Select font...</option>
                      {FONT_OPTIONS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">
                      Secondary Font
                    </label>
                    <select
                      value={reviewForm.secondaryFont || ""}
                      onChange={(e) =>
                        setReviewForm({
                          ...reviewForm,
                          secondaryFont: e.target.value || null,
                        })
                      }
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option value="">Select font...</option>
                      {FONT_OPTIONS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Voice / Tone */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Brand Voice</h3>
                <Textarea
                  value={reviewForm.voiceTone || ""}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, voiceTone: e.target.value })
                  }
                  placeholder="e.g. Professional yet approachable, modern and innovative"
                  rows={2}
                  className="text-sm resize-none"
                />
              </div>

              {/* Brand Keywords */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Brand Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {reviewForm.brandKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="text-xs bg-muted px-2.5 py-1 rounded-full flex items-center gap-1"
                    >
                      {kw}
                      <button
                        className="text-muted-foreground hover:text-foreground"
                        onClick={() =>
                          setReviewForm({
                            ...reviewForm,
                            brandKeywords: reviewForm.brandKeywords.filter(
                              (_, j) => j !== i
                            ),
                          })
                        }
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={keywordInput}
                    onChange={(e) => setKeywordInput(e.target.value)}
                    placeholder="Add keyword..."
                    className="text-sm h-9"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && keywordInput.trim()) {
                        setReviewForm({
                          ...reviewForm,
                          brandKeywords: [
                            ...reviewForm.brandKeywords,
                            keywordInput.trim(),
                          ],
                        });
                        setKeywordInput("");
                      }
                    }}
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (keywordInput.trim()) {
                        setReviewForm({
                          ...reviewForm,
                          brandKeywords: [
                            ...reviewForm.brandKeywords,
                            keywordInput.trim(),
                          ],
                        });
                        setKeywordInput("");
                      }
                    }}
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          )}
        </ScrollArea>

        {error && (
          <p className="shrink-0 text-sm text-destructive bg-destructive/10 rounded-md px-3 py-2 mt-1">
            {error}
          </p>
        )}

        <DialogFooter className="shrink-0">
          {step === "input" && (
            <>
              <DialogClose asChild>
                <Button variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
              </DialogClose>
              <Button onClick={handleGenerate} disabled={!websiteUrl.trim()}>
                <Wand2 className="size-4" />
                Generate
              </Button>
            </>
          )}
          {step === "review" && (
            <>
              <Button variant="outline" onClick={() => setStep("input")}>
                Back
              </Button>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Brand Kit"
                )}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
