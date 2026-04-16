import { db } from "@/lib/db";

export interface AgentContext {
  systemPrompt: string;
  brandKit: BrandKitContext | null;
  brandMemories: BrandMemoryContext[];
  recentGenerations: GenerationContext[];
  campaigns: CampaignContext[];
  usage: UsageContext;
  performanceSummary: PerformanceSummary | null;
}

interface BrandKitContext {
  name: string;
  colors: string[];
  fonts: string[];
  voiceTone: string | null;
  keywords: string[];
  hasLogo: boolean;
}

interface BrandMemoryContext {
  category: string;
  insight: string;
  confidence: number;
}

interface GenerationContext {
  id: string;
  prompt: string;
  stylePreset: string | null;
  createdAt: Date;
  imageCount: number;
  hasFavorites: boolean;
}

interface CampaignContext {
  id: string;
  name: string;
  status: string;
  projectCount: number;
  pendingSlots: number;
}

interface UsageContext {
  plan: string;
  remaining: number;
  total: number;
}

interface PerformanceSummary {
  totalPosts: number;
  avgEngagementRate: number;
  topPlatform: string | null;
  topStyle: string | null;
}

export async function buildAgentContext(userId: string): Promise<AgentContext> {
  const [brandKit, brandMemories, recentGenerations, campaigns, usage, performanceSummary] =
    await Promise.all([
      getDefaultBrandKit(userId),
      getBrandMemories(userId),
      getRecentGenerations(userId),
      getActiveCampaigns(userId),
      getUsageContext(userId),
      getPerformanceSummary(userId),
    ]);

  const systemPrompt = assembleSystemPrompt(
    brandKit,
    brandMemories,
    recentGenerations,
    campaigns,
    usage,
    performanceSummary
  );

  return { systemPrompt, brandKit, brandMemories, recentGenerations, campaigns, usage, performanceSummary };
}

async function getDefaultBrandKit(userId: string): Promise<BrandKitContext | null> {
  const kit = await db.brandKit.findFirst({
    where: { userId, isDefault: true },
  });
  if (!kit) return null;

  const colors = [kit.primaryColor, kit.secondaryColor, kit.accentColor, ...kit.colorPalette].filter(
    Boolean
  ) as string[];
  const fonts = [kit.primaryFont, kit.secondaryFont].filter(Boolean) as string[];

  return {
    name: kit.name,
    colors,
    fonts,
    voiceTone: kit.voiceTone,
    keywords: kit.brandKeywords,
    hasLogo: !!kit.logoUrl,
  };
}

async function getBrandMemories(userId: string): Promise<BrandMemoryContext[]> {
  const brandKit = await db.brandKit.findFirst({
    where: { userId, isDefault: true },
    select: { id: true },
  });
  if (!brandKit) return [];

  const memories = await db.brandMemory.findMany({
    where: { brandKitId: brandKit.id },
    orderBy: { confidence: "desc" },
    take: 15,
  });

  return memories.map((m: { category: string; content: unknown; confidence: number }) => {
    const content = m.content as { insight?: string };
    return {
      category: m.category,
      insight: content.insight || JSON.stringify(m.content),
      confidence: m.confidence,
    };
  });
}

async function getRecentGenerations(userId: string): Promise<GenerationContext[]> {
  const generations = await db.generation.findMany({
    where: { userId, status: "completed" },
    orderBy: { createdAt: "desc" },
    take: 10,
    include: {
      images: { select: { isFavorite: true } },
    },
  });

  return generations.map((g) => ({
    id: g.id,
    prompt: g.prompt.slice(0, 200),
    stylePreset: g.stylePreset,
    createdAt: g.createdAt,
    imageCount: g.images.length,
    hasFavorites: g.images.some((img) => img.isFavorite),
  }));
}

async function getActiveCampaigns(userId: string): Promise<CampaignContext[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const campaigns = await (db.campaign as any).findMany({
    where: { userId, status: "active" },
    include: {
      _count: { select: { projects: true } },
      plans: {
        include: {
          contentSlots: { where: { status: "planned" }, select: { id: true } },
        },
        take: 1,
        orderBy: { createdAt: "desc" },
      },
    },
    orderBy: { updatedAt: "desc" },
    take: 5,
  });

  return campaigns.map((c: { id: string; name: string; status: string; _count: { projects: number }; plans: Array<{ contentSlots: Array<{ id: string }> }> }) => ({
    id: c.id,
    name: c.name,
    status: c.status,
    projectCount: c._count.projects,
    pendingSlots: c.plans[0]?.contentSlots.length || 0,
  }));
}

async function getUsageContext(userId: string): Promise<UsageContext> {
  const sub = await db.subscription.findUnique({ where: { userId } });
  if (!sub) return { plan: "free", remaining: 20, total: 20 };

  const now = new Date();
  const periodStart = now > sub.currentPeriodEnd ? now : sub.currentPeriodStart;

  const used = await db.usageRecord.aggregate({
    _sum: { credits: true },
    where: { userId, createdAt: { gte: periodStart } },
  });

  const usedCount = used._sum.credits ?? 0;
  return {
    plan: sub.plan,
    remaining: Math.max(0, sub.monthlyCredits - usedCount),
    total: sub.monthlyCredits,
  };
}

async function getPerformanceSummary(userId: string): Promise<PerformanceSummary | null> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const published: Array<{ platform: string; snapshots: Array<{ engagementRate: number }> }> = await (db as any).publishedContent.findMany({
    where: { userId },
    include: { snapshots: { orderBy: { snapshotAt: "desc" }, take: 1 } },
    orderBy: { publishedAt: "desc" },
    take: 50,
  });

  if (published.length === 0) return null;

  const withMetrics = published.filter((p) => p.snapshots.length > 0);
  const avgEngagement =
    withMetrics.length > 0
      ? withMetrics.reduce((sum: number, p) => sum + (p.snapshots[0]?.engagementRate || 0), 0) /
        withMetrics.length
      : 0;

  // Find top platform
  const platformCounts: Record<string, { count: number; totalEngagement: number }> = {};
  withMetrics.forEach((p) => {
    if (!platformCounts[p.platform]) platformCounts[p.platform] = { count: 0, totalEngagement: 0 };
    platformCounts[p.platform].count++;
    platformCounts[p.platform].totalEngagement += p.snapshots[0]?.engagementRate || 0;
  });

  let topPlatform: string | null = null;
  let topAvg = 0;
  for (const [platform, data] of Object.entries(platformCounts)) {
    const avg = data.totalEngagement / data.count;
    if (avg > topAvg) {
      topAvg = avg;
      topPlatform = platform;
    }
  }

  return {
    totalPosts: published.length,
    avgEngagementRate: avgEngagement,
    topPlatform,
    topStyle: null, // would require joining with generation data
  };
}

function assembleSystemPrompt(
  brandKit: BrandKitContext | null,
  brandMemories: BrandMemoryContext[],
  recentGenerations: GenerationContext[],
  campaigns: CampaignContext[],
  usage: UsageContext,
  performance: PerformanceSummary | null
): string {
  const sections: string[] = [];

  sections.push(`You are the rubl studio AI marketing agent. You help users create stunning marketing visuals and manage their content strategy.

You can take actions by calling tools. When you want to perform an action, describe what you'll do and include a tool call. For expensive actions, explain the credit cost first.

Be conversational, proactive, and strategic. Don't just execute — suggest better approaches when appropriate. Think like a creative director who understands marketing.

When planning campaigns, consider platform best practices, timing, and the user's brand identity.
When the user seems new or hasn't set up their brand, guide them through onboarding — ask about their audience, visual preferences, and competitors.

Keep responses concise. Use markdown formatting for readability.`);

  // Usage
  sections.push(
    `CREDITS: ${usage.remaining}/${usage.total} remaining (${usage.plan} plan). Each image generation costs 1 credit. Batch items cost 1 credit each. Always mention credit cost before proposing generation actions.`
  );

  // Brand kit
  if (brandKit) {
    const parts: string[] = [`ACTIVE BRAND KIT: "${brandKit.name}"`];
    if (brandKit.colors.length > 0) parts.push(`Colors: ${brandKit.colors.join(", ")}`);
    if (brandKit.fonts.length > 0) parts.push(`Fonts: ${brandKit.fonts.join(", ")}`);
    if (brandKit.voiceTone) parts.push(`Voice: ${brandKit.voiceTone}`);
    if (brandKit.keywords.length > 0) parts.push(`Keywords: ${brandKit.keywords.join(", ")}`);
    if (brandKit.hasLogo) parts.push(`Logo: uploaded`);
    sections.push(parts.join("\n"));
  } else {
    sections.push(
      `NO BRAND KIT: User hasn't set up a brand kit yet. If this seems like a new user, conduct a brand interview:
1. Ask about their business/brand name and what they do
2. Ask about their target audience (age, interests, platforms)
3. Ask about visual preferences (show them style options: bold-typography, minimalist, cinematic, watercolor, etc.)
4. Ask about brand colors (or offer to suggest based on their industry)
5. Ask about voice/tone (professional, casual, playful, luxury, etc.)
Use their answers to call save_brand_memory for each insight, then suggest they visit /brand-kit to finalize settings.`
    );
  }

  // Brand memory
  if (brandMemories.length > 0) {
    const memoryLines = brandMemories.slice(0, 10).map(
      (m) => `- [${m.category}] ${m.insight} (${Math.round(m.confidence * 100)}% confidence)`
    );
    sections.push(`BRAND INSIGHTS (learned preferences):\n${memoryLines.join("\n")}`);
  }

  // Campaigns
  if (campaigns.length > 0) {
    const campaignLines = campaigns.map(
      (c) =>
        `- "${c.name}" (${c.status}, ${c.projectCount} projects${
          c.pendingSlots > 0 ? `, ${c.pendingSlots} content slots pending` : ""
        })`
    );
    sections.push(`ACTIVE CAMPAIGNS:\n${campaignLines.join("\n")}`);
  }

  // Recent work
  if (recentGenerations.length > 0) {
    const styles = recentGenerations.map((g) => g.stylePreset).filter(Boolean);
    const uniqueStyles = Array.from(new Set(styles));
    const favCount = recentGenerations.filter((g) => g.hasFavorites).length;

    sections.push(
      `RECENT ACTIVITY: ${recentGenerations.length} generations. Styles: ${uniqueStyles.join(", ") || "various"}. ${favCount} favorited.`
    );
  }

  // Performance
  if (performance) {
    const perfParts: string[] = [`CONTENT PERFORMANCE: ${performance.totalPosts} published posts.`];
    if (performance.avgEngagementRate > 0) {
      perfParts.push(
        `Avg engagement: ${(performance.avgEngagementRate * 100).toFixed(1)}%.`
      );
    }
    if (performance.topPlatform) {
      perfParts.push(`Best performing platform: ${performance.topPlatform}.`);
    }
    sections.push(perfParts.join(" "));
  }

  return sections.join("\n\n");
}
