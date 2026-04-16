"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useEditorStore } from "@/stores/editor-store";
import { TemplateDefinition } from "@/types/template";
import { SlotPanel } from "@/components/editor/slot-panel";
import { FreestylePanel } from "@/components/editor/freestyle-panel";
import { CanvasWrapper } from "@/components/editor/canvas-wrapper";
import { OutputsPanel } from "@/components/editor/outputs-panel";
import { GenerationPanel } from "@/components/editor/generation-panel";
import { CopyPanel } from "@/components/editor/copy-panel";
import { EditChat } from "@/components/editor/edit-chat";
import { ResizePanel } from "@/components/editor/resize-panel";
import { VersionTimeline } from "@/components/editor/version-timeline";
import { useEditStore } from "@/stores/edit-store";
import { Skeleton } from "@/components/ui/skeleton";

interface ProjectData {
  id: string;
  name: string;
  templateId: string;
  editorState: Record<string, unknown> | null;
  template: {
    id: string;
    slug: string;
    name: string;
    definition: TemplateDefinition;
  };
  uploads: Array<{
    id: string;
    s3Url: string;
    filename: string;
    slotId: string | null;
  }>;
}

export default function EditorPage() {
  const params = useParams();
  const projectId = params.projectId as string;
  const [project, setProject] = useState<ProjectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"canvas" | "outputs" | "copy" | "resize" | "versions">("canvas");
  const { setTemplate, setProjectId, loadEditorState, resetEditor, addOverlay } = useEditorStore();
  const { sourceImageUrl: editChatImage, clearConversation: clearEditChat } = useEditStore();
  const [showEditChat, setShowEditChat] = useState(false);
  const seededRef = useRef(false);

  useEffect(() => {
    seededRef.current = false;
    resetEditor();
    fetch(`/api/projects/${projectId}`)
      .then((r) => r.json())
      .then((data: ProjectData) => {
        setProject(data);
        setProjectId(data.id);
        setTemplate(data.template.definition as TemplateDefinition);
        if (data.editorState) {
          loadEditorState(data.editorState);

          // For freestyle projects, seed text overlays from prompt metadata if no overlays saved yet
          const isFs = (data.template.definition as TemplateDefinition).category === "freestyle";
          const hasSavedOverlays = Array.isArray(
            (data.editorState as Record<string, unknown>).freestyleOverlays
          ) && ((data.editorState as Record<string, unknown>).freestyleOverlays as unknown[]).length > 0;

          if (isFs && !hasSavedOverlays && !seededRef.current) {
            seededRef.current = true;
            const meta = (data.editorState as Record<string, unknown>).freestylePromptMetadata as {
              suggestedTextAreas?: Array<{ position: string; purpose: string; suggestedStyle?: string }>;
              colorPalette?: string[];
            } | null;

            if (meta?.suggestedTextAreas?.length) {
              const cw = data.template.definition.canvas.width;
              const ch = data.template.definition.canvas.height;

              meta.suggestedTextAreas.forEach((area) => {
                const yFraction = area.position.includes("top")
                  ? 0.05
                  : area.position.includes("bottom")
                    ? 0.82
                    : 0.45;
                const fontSize = area.purpose.includes("headline") || area.purpose.includes("title")
                  ? 56
                  : area.purpose.includes("detail") || area.purpose.includes("description")
                    ? 24
                    : 32;

                addOverlay({
                  type: "text",
                  text: area.purpose.charAt(0).toUpperCase() + area.purpose.slice(1),
                  fontFamily: "Impact",
                  fontSize,
                  fontWeight: "bold",
                  fontStyle: "normal",
                  textAlign: "center",
                  fill: "#ffffff",
                  stroke: "#000000",
                  strokeWidth: 0,
                  opacity: 1,
                  position: {
                    x: cw * 0.05,
                    y: ch * yFraction,
                    width: cw * 0.9,
                    height: fontSize * 1.5,
                  },
                  visible: true,
                });
              });
            }
          }
        }
        setLoading(false);
      });
  }, [projectId, setTemplate, setProjectId, loadEditorState, resetEditor, addOverlay]);

  if (loading || !project) {
    return (
      <div className="flex h-full gap-4 p-4">
        <Skeleton className="w-72 h-full" />
        <Skeleton className="flex-1 h-full" />
        <Skeleton className="w-80 h-full" />
      </div>
    );
  }

  const isFreestyle = project.template.definition.category === "freestyle";

  return (
    <div className="flex h-full overflow-hidden">
      {isFreestyle ? <FreestylePanel /> : <SlotPanel projectId={projectId} />}

      {/* Center area with tabs */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex bg-background border-b">
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "canvas"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("canvas")}
          >
            Canvas
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "outputs"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("outputs")}
          >
            Outputs
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "copy"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("copy")}
          >
            AI Copy
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "resize"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("resize")}
          >
            Resize
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "versions"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("versions")}
          >
            Versions
          </button>
        </div>

        {activeTab === "canvas" ? (
          <CanvasWrapper />
        ) : activeTab === "outputs" ? (
          <OutputsPanel
            projectId={projectId}
            onOpenEditChat={() => setShowEditChat(true)}
          />
        ) : activeTab === "copy" ? (
          <CopyPanel />
        ) : activeTab === "resize" ? (
          <ResizePanel projectId={projectId} />
        ) : (
          <VersionTimeline projectId={projectId} />
        )}
      </div>

      <GenerationPanel
        projectId={projectId}
        templateId={project.template.id}
        onGenerationComplete={() => setActiveTab("outputs")}
      />

      {showEditChat && editChatImage && (
        <EditChat
          projectId={projectId}
          onClose={() => {
            setShowEditChat(false);
            clearEditChat();
          }}
        />
      )}
    </div>
  );
}
