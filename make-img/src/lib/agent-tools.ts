import { db } from "@/lib/db";
import { generateImage, extractText } from "@/lib/ai-client";
import { injectBrandKit } from "@/lib/brand-kit-injector";
import { getFormatPreset, FORMAT_PRESETS } from "@/lib/format-presets";
import { checkCredits } from "@/lib/usage";
import { generateVariations } from "@/app/api/generations/route";
import {
  buildFreestyleMetaPrompt,
  parsePromptResponse,
} from "@/lib/freestyle-prompt-builder";

// ---- Tool Definition Types ----

export interface ToolDefinition {
  name: string;
  description: string;
  parameters: Record<string, ToolParameter>;
  requiresApproval: boolean;
  estimateCredits?: (params: Record<string, unknown>) => number;
  execute: (params: Record<string, unknown>, userId: string) => Promise<ToolResult>;
}

interface ToolParameter {
  type: string;
  description: string;
  required?: boolean;
  enum?: string[];
}

export interface ToolResult {
  success: boolean;
  data?: unknown;
  error?: string;
  summary: string; // Human-readable summary for the chat
}

// ---- Tool Registry ----

export const agentTools: Record<string, ToolDefinition> = {
  generate_image: {
    name: "generate_image",
    description:
      "Generate a marketing image from a description. Creates a project and generates an image using AI. Returns the project ID and generation ID for tracking.",
    parameters: {
      description: { type: "string", description: "What the image should depict", required: true },
      format: {
        type: "string",
        description: "Format preset ID (e.g. instagram-post, youtube-thumbnail, linkedin-post)",
        required: true,
        enum: FORMAT_PRESETS.map((f) => f.id),
      },
      style: {
        type: "string",
        description: "Visual style (e.g. minimalist, bold-typography, neon-glow, corporate-clean, photorealistic, cinematic)",
      },
      projectName: { type: "string", description: "Name for the project" },
    },
    requiresApproval: true,
    estimateCredits: () => 1,
    execute: async (params, userId) => {
      const { description, format, style, projectName } = params as {
        description: string;
        format: string;
        style?: string;
        projectName?: string;
      };

      const creditCheck = await checkCredits(userId, 1);
      if (!creditCheck.allowed) {
        return { success: false, error: `Insufficient credits (${creditCheck.remaining} remaining)`, summary: "Not enough credits" };
      }

      const formatPreset = getFormatPreset(format);
      if (!formatPreset) {
        return { success: false, error: `Unknown format: ${format}`, summary: "Invalid format" };
      }

      // Build prompt via the freestyle meta-prompt pipeline
      const metaPrompt = buildFreestyleMetaPrompt(description, formatPreset, [], style || undefined);

      const promptResponse = await generateImage({
        prompt: metaPrompt,
        model: "gemini-2.5-flash",
      });

      const promptText = extractText(promptResponse);
      if (!promptText) {
        return { success: false, error: "Failed to build prompt", summary: "Prompt building failed" };
      }

      const promptResult = parsePromptResponse(promptText);

      // Find template
      const templateRecord = await db.template.findFirst({
        where: { slug: formatPreset.templateSlug },
      });
      if (!templateRecord) {
        return { success: false, error: "Template not found", summary: "Template missing" };
      }

      // Inject brand kit
      const brandKit = await db.brandKit.findFirst({
        where: { userId, isDefault: true },
      });
      let finalPrompt = promptResult.prompt;
      if (brandKit) {
        finalPrompt = injectBrandKit(finalPrompt, brandKit);
      }

      // Create project + generation
      const project = await db.project.create({
        data: {
          name: projectName || `${formatPreset.name} - ${description.slice(0, 40)}`,
          userId,
          templateId: templateRecord.id,
          editorState: JSON.parse(JSON.stringify({
            freestyleDescription: description,
            freestylePromptMetadata: promptResult,
            referenceImageUrls: [],
            referenceImagesWithPurpose: [],
          })),
        },
      });

      const generation = await db.generation.create({
        data: {
          userId,
          projectId: project.id,
          templateId: templateRecord.id,
          prompt: finalPrompt,
          model: "gemini-3.1-flash-image",
          stylePreset: style || null,
          status: "generating",
          variationCount: 1,
          completedCount: 0,
        },
      });

      // Fire generation in background
      generateVariations(
        generation.id,
        finalPrompt,
        [],
        "gemini-3.1-flash-image",
        1,
        userId
      ).catch(console.error);

      return {
        success: true,
        data: { projectId: project.id, generationId: generation.id },
        summary: `Generating a ${formatPreset.name} image${style ? ` in ${style} style` : ""}. Project: "${project.name}". Track at /editor/${project.id}`,
      };
    },
  },

  generate_copy: {
    name: "generate_copy",
    description:
      "Generate marketing copy (headlines, caption, hashtags, CTAs) for a design or campaign.",
    parameters: {
      description: { type: "string", description: "What the copy is about", required: true },
      tone: {
        type: "string",
        description: "Tone of voice",
        enum: ["professional", "casual", "bold", "playful", "luxury", "urgent"],
      },
      platform: { type: "string", description: "Target platform (instagram, linkedin, x, facebook)" },
    },
    requiresApproval: false,
    execute: async (params) => {
      const { description, tone, platform } = params as {
        description: string;
        tone?: string;
        platform?: string;
      };

      const toneInstruction = tone ? `Tone: ${tone}.` : "Tone: professional and engaging.";
      const platformInstruction = platform ? `Platform: ${platform}.` : "";

      const prompt = `You are an expert marketing copywriter. Generate creative copy for a marketing visual based on this description:

"${description.trim()}"

${toneInstruction}
${platformInstruction}

Return ONLY valid JSON (no markdown, no code blocks):
{
  "headlines": ["headline1", "headline2", "headline3"],
  "caption": "A social media caption (2-3 sentences with emojis where appropriate)",
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
  "ctas": ["CTA 1", "CTA 2", "CTA 3"]
}

Headlines should be punchy, 3-8 words each. CTAs should be action-oriented button text.`;

      const response = await generateImage({ prompt });
      const text = extractText(response);

      if (!text) {
        return { success: false, error: "No response from AI", summary: "Copy generation failed" };
      }

      let cleaned = text.trim();
      if (cleaned.startsWith("```")) {
        cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "");
      }

      try {
        const parsed = JSON.parse(cleaned);
        return {
          success: true,
          data: parsed,
          summary: `Generated copy:\n**Headlines:** ${(parsed.headlines || []).join(" | ")}\n**Caption:** ${parsed.caption || ""}\n**Hashtags:** ${(parsed.hashtags || []).join(" ")}\n**CTAs:** ${(parsed.ctas || []).join(" | ")}`,
        };
      } catch {
        return { success: false, error: "Failed to parse AI response", summary: "Copy parsing failed" };
      }
    },
  },

  create_campaign: {
    name: "create_campaign",
    description: "Create a new marketing campaign to organize content around a theme or goal.",
    parameters: {
      name: { type: "string", description: "Campaign name", required: true },
      description: { type: "string", description: "Campaign description/goal" },
    },
    requiresApproval: true,
    execute: async (params, userId) => {
      const { name, description } = params as { name: string; description?: string };

      const campaign = await db.campaign.create({
        data: { userId, name, description: description || null },
      });

      return {
        success: true,
        data: { campaignId: campaign.id },
        summary: `Created campaign "${name}". View at /campaigns/${campaign.id}`,
      };
    },
  },

  list_campaigns: {
    name: "list_campaigns",
    description: "List the user's campaigns with their status and project counts.",
    parameters: {},
    requiresApproval: false,
    execute: async (_params, userId) => {
      const campaigns = await db.campaign.findMany({
        where: { userId },
        include: { _count: { select: { projects: true } } },
        orderBy: { updatedAt: "desc" },
        take: 10,
      });

      if (campaigns.length === 0) {
        return { success: true, data: [], summary: "No campaigns found. Want me to create one?" };
      }

      const lines = campaigns.map(
        (c) => `- **${c.name}** (${c.status}, ${c._count.projects} projects)`
      );
      return {
        success: true,
        data: campaigns.map((c) => ({ id: c.id, name: c.name, status: c.status, projects: c._count.projects })),
        summary: `Found ${campaigns.length} campaigns:\n${lines.join("\n")}`,
      };
    },
  },

  list_projects: {
    name: "list_projects",
    description: "List the user's recent projects.",
    parameters: {
      campaignId: { type: "string", description: "Filter by campaign ID" },
    },
    requiresApproval: false,
    execute: async (params, userId) => {
      const { campaignId } = params as { campaignId?: string };

      const where: Record<string, unknown> = { userId };
      if (campaignId) where.campaignId = campaignId;

      const projects = await db.project.findMany({
        where,
        include: {
          template: { select: { name: true } },
          generations: {
            take: 1,
            orderBy: { createdAt: "desc" },
            include: { images: { take: 1 } },
          },
        },
        orderBy: { updatedAt: "desc" },
        take: 10,
      });

      if (projects.length === 0) {
        return { success: true, data: [], summary: "No projects found." };
      }

      const lines = projects.map(
        (p) => `- **${p.name}** (${p.template.name}, updated ${p.updatedAt.toLocaleDateString()})`
      );
      return {
        success: true,
        data: projects.map((p) => ({ id: p.id, name: p.name, template: p.template.name })),
        summary: `Found ${projects.length} projects:\n${lines.join("\n")}`,
      };
    },
  },

  check_usage: {
    name: "check_usage",
    description: "Check the user's current credit usage and remaining balance.",
    parameters: {},
    requiresApproval: false,
    execute: async (_params, userId) => {
      const { allowed, remaining } = await checkCredits(userId);
      const sub = await db.subscription.findUnique({ where: { userId } });
      const plan = sub?.plan || "free";
      const total = sub?.monthlyCredits || 20;

      return {
        success: true,
        data: { plan, remaining, total },
        summary: `**${plan.charAt(0).toUpperCase() + plan.slice(1)} plan**: ${remaining}/${total} credits remaining this month.`,
      };
    },
  },

  suggest_content: {
    name: "suggest_content",
    description:
      "Analyze the brand and campaigns to suggest content ideas. Returns creative concepts with format and style recommendations.",
    parameters: {
      topic: { type: "string", description: "Optional topic or theme to focus on" },
      platform: { type: "string", description: "Target platform (instagram, linkedin, x, facebook)" },
      count: { type: "string", description: "Number of ideas to generate (1-5, default 3)" },
    },
    requiresApproval: false,
    execute: async (params, userId) => {
      const { topic, platform, count } = params as {
        topic?: string;
        platform?: string;
        count?: string;
      };

      // Gather brand context
      const brandKit = await db.brandKit.findFirst({
        where: { userId, isDefault: true },
      });

      const recentGens = await db.generation.findMany({
        where: { userId, status: "completed" },
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { prompt: true, stylePreset: true },
      });

      const brandContext = brandKit
        ? `Brand: "${brandKit.name}". Colors: ${[brandKit.primaryColor, brandKit.secondaryColor, brandKit.accentColor].filter(Boolean).join(", ")}. Voice: ${brandKit.voiceTone || "not specified"}. Keywords: ${brandKit.brandKeywords.join(", ") || "none"}.`
        : "No brand kit configured.";

      const recentContext = recentGens.length > 0
        ? `Recent work: ${recentGens.map((g) => g.prompt.slice(0, 80)).join("; ")}`
        : "";

      const ideaCount = Math.min(Math.max(parseInt(count || "3") || 3, 1), 5);

      const prompt = `You are a creative marketing strategist. Suggest ${ideaCount} content ideas.

${brandContext}
${recentContext}
${topic ? `Focus topic: ${topic}` : ""}
${platform ? `Target platform: ${platform}` : "All platforms"}

Return ONLY valid JSON (no markdown, no code blocks):
{
  "ideas": [
    {
      "title": "Short concept title",
      "description": "1-2 sentence description of the visual",
      "format": "recommended format preset (e.g. instagram-post, linkedin-post)",
      "style": "recommended style (e.g. bold-typography, minimalist, cinematic)",
      "rationale": "Why this idea fits the brand/goal"
    }
  ]
}`;

      const response = await generateImage({ prompt });
      const text = extractText(response);

      if (!text) {
        return { success: false, error: "No response from AI", summary: "Idea generation failed" };
      }

      let cleaned = text.trim();
      if (cleaned.startsWith("```")) {
        cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "");
      }

      try {
        const parsed = JSON.parse(cleaned);
        const ideas = parsed.ideas || [];
        const lines = ideas.map(
          (idea: { title: string; format: string; style: string; rationale: string }, i: number) =>
            `**${i + 1}. ${idea.title}** (${idea.format}, ${idea.style})\n   ${idea.rationale}`
        );

        return {
          success: true,
          data: parsed,
          summary: `Here are ${ideas.length} content ideas:\n\n${lines.join("\n\n")}`,
        };
      } catch {
        return { success: false, error: "Failed to parse ideas", summary: "Parsing failed" };
      }
    },
  },

  // ===== Phase 2: Campaign Intelligence =====

  plan_campaign: {
    name: "plan_campaign",
    description:
      "Create a content calendar/plan for a campaign. Generates a multi-platform content schedule with dates, platforms, content types, and themes.",
    parameters: {
      campaignId: { type: "string", description: "Campaign ID to plan for", required: true },
      goal: { type: "string", description: "Campaign goal (e.g. product launch, brand awareness, seasonal sale)", required: true },
      platforms: { type: "string", description: "Comma-separated platforms (instagram, linkedin, x, facebook)" , required: true },
      durationDays: { type: "string", description: "Campaign duration in days (default 14)" },
      postsPerWeek: { type: "string", description: "Posts per platform per week (default 3)" },
    },
    requiresApproval: true,
    execute: async (params, userId) => {
      const { campaignId, goal, platforms, durationDays, postsPerWeek } = params as {
        campaignId: string;
        goal: string;
        platforms: string;
        durationDays?: string;
        postsPerWeek?: string;
      };

      const campaign = await db.campaign.findFirst({ where: { id: campaignId, userId } });
      if (!campaign) return { success: false, error: "Campaign not found", summary: "Campaign not found" };

      const days = parseInt(durationDays || "14") || 14;
      const ppw = parseInt(postsPerWeek || "3") || 3;
      const platformList = platforms.split(",").map((p) => p.trim());

      // Get brand context
      const brandKit = await db.brandKit.findFirst({ where: { userId, isDefault: true } });
      const brandContext = brandKit
        ? `Brand: "${brandKit.name}". Voice: ${brandKit.voiceTone || "professional"}. Keywords: ${brandKit.brandKeywords.join(", ")}.`
        : "";

      const prompt = `You are a content strategist. Create a ${days}-day content calendar.

Campaign: "${campaign.name}"
Goal: ${goal}
Platforms: ${platformList.join(", ")}
Posts per platform per week: ${ppw}
${brandContext}

Return ONLY valid JSON (no markdown):
{
  "rationale": "Brief explanation of the strategy",
  "slots": [
    {
      "dayOffset": 0,
      "platform": "instagram",
      "contentType": "post",
      "theme": "Short theme description",
      "suggestedStyle": "bold-typography",
      "suggestedFormat": "instagram-post"
    }
  ]
}

Distribute posts evenly. Vary content types (post, story, carousel). Consider platform best practices.`;

      const response = await generateImage({ prompt });
      const text = extractText(response);
      if (!text) return { success: false, error: "AI failed", summary: "Plan generation failed" };

      let cleaned = text.trim();
      if (cleaned.startsWith("```")) {
        cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "");
      }

      try {
        const parsed = JSON.parse(cleaned);
        const now = new Date();

        const plan = await db.campaignPlan.create({
          data: {
            campaignId,
            status: "draft",
            rationale: parsed.rationale || null,
            contentCalendar: parsed,
          },
        });

        // Create content slots
        const slots = parsed.slots || [];
        for (const slot of slots) {
          const scheduledDate = new Date(now);
          scheduledDate.setDate(scheduledDate.getDate() + (slot.dayOffset || 0));

          await db.contentSlot.create({
            data: {
              campaignPlanId: plan.id,
              campaignId,
              scheduledDate,
              platform: slot.platform,
              contentType: slot.contentType || "post",
              theme: slot.theme,
              status: "planned",
              agentNotes: slot.suggestedStyle ? `Style: ${slot.suggestedStyle}, Format: ${slot.suggestedFormat}` : null,
            },
          });
        }

        const platformSummary = platformList.map((p) => {
          const count = slots.filter((s: { platform: string }) => s.platform === p).length;
          return `${p}: ${count} posts`;
        }).join(", ");

        return {
          success: true,
          data: { planId: plan.id, slotCount: slots.length },
          summary: `Created content plan for "${campaign.name}" (${days} days):\n${parsed.rationale || ""}\n\n**Schedule:** ${platformSummary}\n**Total:** ${slots.length} content pieces`,
        };
      } catch {
        return { success: false, error: "Failed to parse plan", summary: "Plan parsing failed" };
      }
    },
  },

  analyze_campaign: {
    name: "analyze_campaign",
    description: "Analyze a campaign for content gaps, missing platforms, and improvement opportunities.",
    parameters: {
      campaignId: { type: "string", description: "Campaign ID to analyze", required: true },
    },
    requiresApproval: false,
    execute: async (params, userId) => {
      const { campaignId } = params as { campaignId: string };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const campaign: any = await (db.campaign as any).findFirst({
        where: { id: campaignId, userId },
        include: {
          projects: { include: { template: true, generations: { include: { images: true }, take: 1 } } },
          plans: { include: { contentSlots: true } },
        },
      });

      if (!campaign) return { success: false, error: "Campaign not found", summary: "Campaign not found" };

      const allPlatforms = ["instagram", "linkedin", "x", "facebook", "youtube", "pinterest"];
      const coveredPlatforms = new Set<string>();

      // From projects
      campaign.projects.forEach((p: { template: { name: string } }) => {
        const name = p.template.name.toLowerCase();
        if (name.includes("instagram")) coveredPlatforms.add("instagram");
        if (name.includes("linkedin")) coveredPlatforms.add("linkedin");
        if (name.includes("facebook")) coveredPlatforms.add("facebook");
        if (name.includes("youtube")) coveredPlatforms.add("youtube");
        if (name.includes("pinterest")) coveredPlatforms.add("pinterest");
        if (name.includes("x/twitter") || name.includes("twitter")) coveredPlatforms.add("x");
      });

      // From content slots
      const totalSlots: Array<{ status: string; platform: string }> = campaign.plans.flatMap((p: { contentSlots: Array<{ status: string; platform: string }> }) => p.contentSlots);
      const slotsByStatus = {
        planned: totalSlots.filter((s) => s.status === "planned").length,
        generating: totalSlots.filter((s) => s.status === "generating").length,
        review: totalSlots.filter((s) => s.status === "review").length,
        approved: totalSlots.filter((s) => s.status === "approved").length,
        published: totalSlots.filter((s) => s.status === "published").length,
      };

      totalSlots.forEach((s) => coveredPlatforms.add(s.platform));

      const missingPlatforms = allPlatforms.filter((p) => !coveredPlatforms.has(p));

      const lines: string[] = [];
      lines.push(`**Campaign: "${campaign.name}"** (${campaign.status})`);
      lines.push(`**Projects:** ${campaign.projects.length}`);
      lines.push(`**Content slots:** ${totalSlots.length} (${slotsByStatus.planned} planned, ${slotsByStatus.published} published)`);
      lines.push(`**Platforms covered:** ${[...coveredPlatforms].join(", ") || "none"}`);

      if (missingPlatforms.length > 0) {
        lines.push(`**Missing platforms:** ${missingPlatforms.join(", ")} — consider adding content for these`);
      }

      if (totalSlots.length === 0 && campaign.plans.length === 0) {
        lines.push("\n**Recommendation:** This campaign has no content plan. Use `plan_campaign` to create one.");
      }

      return {
        success: true,
        data: { coveredPlatforms: [...coveredPlatforms], missingPlatforms, slotsByStatus, projectCount: campaign.projects.length },
        summary: lines.join("\n"),
      };
    },
  },

  // ===== Phase 2: Brand Memory =====

  save_brand_memory: {
    name: "save_brand_memory",
    description: "Save a brand insight or preference to the brand memory for future reference.",
    parameters: {
      category: {
        type: "string",
        description: "Memory category",
        required: true,
        enum: ["audience", "competitor", "positioning", "tone_examples", "visual_patterns", "performance_insights"],
      },
      insight: { type: "string", description: "The insight or preference to remember", required: true },
      confidence: { type: "string", description: "Confidence level 0-1 (default 0.8)" },
    },
    requiresApproval: false,
    execute: async (params, userId) => {
      const { category, insight, confidence } = params as {
        category: string;
        insight: string;
        confidence?: string;
      };

      const brandKit = await db.brandKit.findFirst({ where: { userId, isDefault: true } });
      if (!brandKit) {
        return { success: false, error: "No default brand kit", summary: "Set up a brand kit first to save brand memories." };
      }

      await db.brandMemory.create({
        data: {
          brandKitId: brandKit.id,
          userId,
          category,
          content: { insight, timestamp: new Date().toISOString() },
          source: "agent_inferred",
          confidence: parseFloat(confidence || "0.8") || 0.8,
        },
      });

      return {
        success: true,
        data: { category, insight },
        summary: `Saved brand memory: **${category}** — "${insight}"`,
      };
    },
  },

  get_brand_memory: {
    name: "get_brand_memory",
    description: "Retrieve brand memories/insights for context.",
    parameters: {
      category: { type: "string", description: "Filter by category (optional)" },
    },
    requiresApproval: false,
    execute: async (params, userId) => {
      const { category } = params as { category?: string };

      const brandKit = await db.brandKit.findFirst({ where: { userId, isDefault: true } });
      if (!brandKit) {
        return { success: true, data: [], summary: "No brand kit configured yet." };
      }

      const where: Record<string, unknown> = { brandKitId: brandKit.id };
      if (category) where.category = category;

      const memories = await db.brandMemory.findMany({
        where,
        orderBy: { confidence: "desc" },
        take: 20,
      });

      if (memories.length === 0) {
        return { success: true, data: [], summary: "No brand memories saved yet. I'll learn your preferences as we work together." };
      }

      const lines = memories.map((m) => {
        const content = m.content as { insight?: string };
        return `- **${m.category}** (${Math.round(m.confidence * 100)}%): ${content.insight || JSON.stringify(m.content)}`;
      });

      return {
        success: true,
        data: memories,
        summary: `Brand memories (${memories.length}):\n${lines.join("\n")}`,
      };
    },
  },

  // ===== Phase 3: Workflow Operations =====

  run_campaign_workflow: {
    name: "run_campaign_workflow",
    description: "Execute a full campaign content generation workflow — generates copy and images for all content slots in a campaign plan.",
    parameters: {
      campaignId: { type: "string", description: "Campaign ID", required: true },
      planId: { type: "string", description: "Campaign plan ID", required: true },
    },
    requiresApproval: true,
    estimateCredits: (params) => 5, // rough estimate
    execute: async (params, userId) => {
      const { createWorkflow: createWf, runWorkflow: runWf } = await import("@/lib/workflow-engine");

      const { campaignId, planId } = params as { campaignId: string; planId: string };

      const plan = await db.campaignPlan.findFirst({
        where: { id: planId, campaignId },
        include: { contentSlots: { where: { status: "planned" }, take: 10 } },
      });

      if (!plan) return { success: false, error: "Plan not found", summary: "Campaign plan not found" };

      const campaign = await db.campaign.findFirst({ where: { id: campaignId, userId } });
      if (!campaign) return { success: false, error: "Campaign not found", summary: "Campaign not found" };

      const formatMap: Record<string, string> = {
        instagram: "instagram-post",
        facebook: "facebook-post",
        linkedin: "linkedin-post",
        x: "x-twitter",
        youtube: "youtube-thumbnail",
        pinterest: "pinterest-pin",
      };

      const contentSlots = plan.contentSlots.map((slot) => ({
        platform: slot.platform,
        format: formatMap[slot.platform] || "instagram-post",
        theme: slot.theme || campaign.name,
        style: undefined,
      }));

      if (contentSlots.length === 0) {
        return { success: false, error: "No planned content slots", summary: "No content slots to generate. Create a plan first." };
      }

      const { buildCampaignContentWorkflow } = await import("@/lib/workflow-engine");
      const workflowDef = buildCampaignContentWorkflow(campaign.name, contentSlots, campaignId);
      const workflowId = await createWf(userId, workflowDef);

      // Start the workflow (will pause at first approval step)
      const result = await runWf(workflowId, userId);

      return {
        success: true,
        data: { workflowId, ...result },
        summary: `Started campaign workflow "${campaign.name}" with ${contentSlots.length} content pieces.\n${result.message}`,
      };
    },
  },

  // ===== Phase 4: Performance & Publishing =====

  get_performance: {
    name: "get_performance",
    description: "Get performance metrics for published content. Shows engagement, reach, and insights.",
    parameters: {
      platform: { type: "string", description: "Filter by platform (optional)" },
      limit: { type: "string", description: "Number of results (default 10)" },
    },
    requiresApproval: false,
    execute: async (params, userId) => {
      const { platform, limit } = params as { platform?: string; limit?: string };

      const where: Record<string, unknown> = { userId };
      if (platform) where.platform = platform;

      const published = await db.publishedContent.findMany({
        where,
        include: { snapshots: { orderBy: { snapshotAt: "desc" }, take: 1 } },
        orderBy: { publishedAt: "desc" },
        take: parseInt(limit || "10") || 10,
      });

      if (published.length === 0) {
        return { success: true, data: [], summary: "No published content tracked yet. Publish some content first, and I'll track its performance." };
      }

      const lines = published.map((p) => {
        const latest = p.snapshots[0];
        const metrics = latest
          ? `${latest.impressions} impressions, ${latest.engagement} engagements (${(latest.engagementRate * 100).toFixed(1)}%)`
          : "no metrics yet";
        return `- **${p.platform}** (${p.publishedAt.toLocaleDateString()}): ${metrics}`;
      });

      // Calculate averages
      const withMetrics = published.filter((p) => p.snapshots.length > 0);
      const avgEngagement = withMetrics.length > 0
        ? withMetrics.reduce((sum, p) => sum + (p.snapshots[0]?.engagementRate || 0), 0) / withMetrics.length
        : 0;

      return {
        success: true,
        data: { posts: published.length, avgEngagementRate: avgEngagement },
        summary: `Performance overview (${published.length} posts):\n${lines.join("\n")}${
          avgEngagement > 0 ? `\n\n**Avg engagement rate:** ${(avgEngagement * 100).toFixed(1)}%` : ""
        }`,
      };
    },
  },

  schedule_publish: {
    name: "schedule_publish",
    description: "Schedule content for publishing to a social media platform at a specific time.",
    parameters: {
      contentSlotId: { type: "string", description: "Content slot ID to publish" },
      imageUrl: { type: "string", description: "Image URL to publish", required: true },
      platform: { type: "string", description: "Platform to publish to (meta, linkedin, x)", required: true },
      caption: { type: "string", description: "Post caption" },
      hashtags: { type: "string", description: "Comma-separated hashtags" },
      scheduledTime: { type: "string", description: "ISO datetime to publish (empty for now)" },
    },
    requiresApproval: true,
    execute: async (params, userId) => {
      const { contentSlotId, imageUrl, platform, caption, hashtags, scheduledTime } = params as {
        contentSlotId?: string;
        imageUrl: string;
        platform: string;
        caption?: string;
        hashtags?: string;
        scheduledTime?: string;
      };

      // Check social account
      const account = await db.socialAccount.findFirst({
        where: { userId, platform },
      });

      if (!account) {
        return {
          success: false,
          error: `No ${platform} account connected`,
          summary: `You need to connect your ${platform} account first. Go to Settings to link it.`,
        };
      }

      const hashtagArray = hashtags ? hashtags.split(",").map((h) => h.trim()) : [];

      // Track as published content
      const published = await db.publishedContent.create({
        data: {
          userId,
          contentSlotId: contentSlotId || null,
          platform,
          imageUrl,
          caption: caption || null,
          hashtags: hashtagArray,
          publishedAt: scheduledTime ? new Date(scheduledTime) : new Date(),
        },
      });

      // Update content slot if provided
      if (contentSlotId) {
        await db.contentSlot.update({
          where: { id: contentSlotId },
          data: {
            status: scheduledTime ? "scheduled" : "published",
            caption: caption || null,
            hashtags: hashtagArray,
          },
        }).catch(() => {}); // silently fail if slot doesn't exist
      }

      if (scheduledTime) {
        return {
          success: true,
          data: { publishedContentId: published.id, scheduledFor: scheduledTime },
          summary: `Scheduled for ${new Date(scheduledTime).toLocaleString()} on ${platform}. Content tracked for performance monitoring.`,
        };
      }

      // Publish immediately via existing social publish
      try {
        const fullCaption = [caption, hashtagArray.join(" ")].filter(Boolean).join("\n\n");

        if (platform === "meta") {
          const fbRes = await fetch(
            `https://graph.facebook.com/v19.0/me/photos?access_token=${account.accessToken}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ url: imageUrl, message: fullCaption }),
            }
          );
          const fbData = await fbRes.json();
          if (fbData.error) throw new Error(fbData.error.message);

          await db.publishedContent.update({
            where: { id: published.id },
            data: { platformPostId: fbData.id },
          });

          return {
            success: true,
            data: { publishedContentId: published.id, postUrl: `https://facebook.com/${fbData.id}` },
            summary: `Published to ${platform}! Post URL: https://facebook.com/${fbData.id}\nPerformance will be tracked automatically.`,
          };
        }

        // LinkedIn and X are placeholders for now
        return {
          success: true,
          data: { publishedContentId: published.id },
          summary: `Content tracked for ${platform}. Direct API publishing for ${platform} coming soon — for now, download and post manually.`,
        };
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : "Publish failed",
          summary: `Publishing to ${platform} failed: ${error instanceof Error ? error.message : "unknown error"}`,
        };
      }
    },
  },

  resize_image: {
    name: "resize_image",
    description: "Intelligently resize/adapt an existing image to a new format and aspect ratio.",
    parameters: {
      imageUrl: { type: "string", description: "Source image URL", required: true },
      targetWidth: { type: "string", description: "Target width in pixels", required: true },
      targetHeight: { type: "string", description: "Target height in pixels", required: true },
      targetName: { type: "string", description: "Target format name (e.g. 'Instagram Story')" },
      projectId: { type: "string", description: "Project ID to associate with" },
    },
    requiresApproval: true,
    estimateCredits: () => 1,
    execute: async (params, userId) => {
      const { imageUrl, targetWidth, targetHeight, targetName, projectId } = params as {
        imageUrl: string;
        targetWidth: string;
        targetHeight: string;
        targetName?: string;
        projectId?: string;
      };

      const { fetchAndCompressImage } = await import("@/lib/image-utils");
      const { generateImage: genImg, extractBase64Image } = await import("@/lib/ai-client");
      const { uploadBuffer, getPublicUrl } = await import("@/lib/s3");
      const { v4: uuid } = await import("uuid");

      const creditCheck = await checkCredits(userId, 1);
      if (!creditCheck.allowed) {
        return { success: false, error: "Insufficient credits", summary: "Not enough credits for resize" };
      }

      const imageData = await fetchAndCompressImage(imageUrl);
      if (!imageData) {
        return { success: false, error: "Failed to fetch image", summary: "Could not fetch source image" };
      }

      const w = parseInt(targetWidth);
      const h = parseInt(targetHeight);

      const prompt = `Adapt this design to a ${w}x${h} pixel format for ${targetName || "a different platform"}.
Intelligently recompose the layout. Maintain all key visual elements and text. Reflow for optimal visual balance.
Output a ${w}x${h} pixel image.`;

      const response = await genImg({
        prompt,
        images: [{ mediaType: imageData.mediaType, base64Data: imageData.base64, slotName: "source", role: "source" }],
      });

      const base64 = extractBase64Image(response);
      if (!base64) {
        return { success: false, error: "No image returned", summary: "Resize failed — no image generated" };
      }

      const buffer = Buffer.from(base64, "base64");
      const s3Key = `resizes/${userId}/${uuid()}.png`;
      await uploadBuffer(s3Key, buffer, "image/png");
      const s3Url = getPublicUrl(s3Key);

      return {
        success: true,
        data: { imageUrl: s3Url, width: w, height: h },
        summary: `Resized to ${w}x${h} (${targetName || "custom"}). [View image](${s3Url})`,
      };
    },
  },

  edit_background: {
    name: "edit_background",
    description: "Edit an image's background: remove it, replace it, or blur it.",
    parameters: {
      imageUrl: { type: "string", description: "Source image URL", required: true },
      action: { type: "string", description: "Action to perform", required: true, enum: ["remove", "replace", "blur"] },
      replacementPrompt: { type: "string", description: "For 'replace': describe the new background" },
      replacementColor: { type: "string", description: "For 'replace': hex color for solid background" },
    },
    requiresApproval: true,
    estimateCredits: () => 1,
    execute: async (params, userId) => {
      const { imageUrl, action, replacementPrompt, replacementColor } = params as {
        imageUrl: string;
        action: string;
        replacementPrompt?: string;
        replacementColor?: string;
      };

      const creditCheck = await checkCredits(userId, 1);
      if (!creditCheck.allowed) {
        return { success: false, error: "Insufficient credits", summary: "Not enough credits" };
      }

      const { fetchAndCompressImage } = await import("@/lib/image-utils");
      const { generateImage: genImg, extractBase64Image } = await import("@/lib/ai-client");
      const { uploadBuffer, getPublicUrl } = await import("@/lib/s3");
      const { v4: uuid } = await import("uuid");
      const { deductCredits } = await import("@/lib/usage");

      const imageData = await fetchAndCompressImage(imageUrl);
      if (!imageData) {
        return { success: false, error: "Failed to fetch image", summary: "Could not fetch source image" };
      }

      let prompt: string;
      switch (action) {
        case "remove":
          prompt = "Remove the background completely. Make it white/transparent. Keep subject intact with clean edges.";
          break;
        case "replace":
          prompt = replacementPrompt
            ? `Replace the background with: ${replacementPrompt}. Keep subject intact.`
            : `Replace the background with solid ${replacementColor || "#ffffff"}. Keep subject intact.`;
          break;
        case "blur":
          prompt = "Apply strong gaussian blur to background. Keep subject in perfect focus. Depth-of-field effect.";
          break;
        default:
          return { success: false, error: "Invalid action", summary: "Use remove, replace, or blur" };
      }

      const response = await genImg({
        prompt,
        images: [{ mediaType: imageData.mediaType, base64Data: imageData.base64, slotName: "source", role: "source" }],
      });

      const base64 = extractBase64Image(response);
      if (!base64) {
        return { success: false, error: "No image returned", summary: "Background edit failed" };
      }

      const buffer = Buffer.from(base64, "base64");
      const s3Key = `edits/${userId}/${uuid()}.png`;
      await uploadBuffer(s3Key, buffer, "image/png");
      const s3Url = getPublicUrl(s3Key);

      await deductCredits(userId, "background_edit");

      return {
        success: true,
        data: { imageUrl: s3Url },
        summary: `Background ${action === "remove" ? "removed" : action === "blur" ? "blurred" : "replaced"}. [View result](${s3Url})`,
      };
    },
  },
};

// ---- Tool Descriptions for System Prompt ----

export function getToolDescriptionsForPrompt(): string {
  const toolLines = Object.values(agentTools).map((tool) => {
    const params = Object.entries(tool.parameters)
      .map(([name, param]) => {
        const req = param.required ? " (required)" : "";
        const enumStr = param.enum ? ` [${param.enum.join(", ")}]` : "";
        return `    - ${name}: ${param.type}${req} — ${param.description}${enumStr}`;
      })
      .join("\n");
    const approval = tool.requiresApproval ? " [requires approval]" : " [auto-execute]";
    return `  ${tool.name}${approval}: ${tool.description}\n${params}`;
  });

  return `AVAILABLE TOOLS:
When you want to take an action, include a JSON tool call block in your response like this:
<tool_call>{"name": "tool_name", "parameters": {"param1": "value1"}}</tool_call>

${toolLines.join("\n\n")}`;
}

// ---- Tool Call Parsing ----

export interface ParsedToolCall {
  name: string;
  parameters: Record<string, unknown>;
}

export function parseToolCalls(text: string): { cleanText: string; toolCalls: ParsedToolCall[] } {
  const toolCalls: ParsedToolCall[] = [];
  const cleanText = text.replace(/<tool_(?:call|code)>([\s\S]*?)<\/tool_(?:call|code)>/g, (_match, json) => {
    try {
      const parsed = JSON.parse(json.trim());
      if (parsed.name && typeof parsed.name === "string") {
        toolCalls.push({
          name: parsed.name,
          parameters: parsed.parameters || {},
        });
      }
    } catch {
      // Ignore malformed tool calls
    }
    return "";
  }).trim();

  return { cleanText, toolCalls };
}

// ---- Execute a Tool ----

export async function executeTool(
  toolName: string,
  parameters: Record<string, unknown>,
  userId: string
): Promise<ToolResult> {
  const tool = agentTools[toolName];
  if (!tool) {
    return { success: false, error: `Unknown tool: ${toolName}`, summary: `Tool "${toolName}" not found` };
  }

  try {
    return await tool.execute(parameters, userId);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`[Agent Tool] ${toolName} failed:`, error);
    return { success: false, error: message, summary: `${toolName} failed: ${message}` };
  }
}
