import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateVariations } from "@/app/api/generations/route";
import { FORMAT_PRESETS } from "@/lib/format-presets";
import { injectBrandKit } from "@/lib/brand-kit-injector";
import { checkCredits } from "@/lib/usage";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, basePrompt, headlines, colorSchemes, formatIds } = await req.json();

  if (!basePrompt?.trim()) {
    return NextResponse.json({ error: "basePrompt is required" }, { status: 400 });
  }

  const headlineList = (headlines || [""]).filter((h: string) => h.trim());
  const colorList = (colorSchemes || [""]).filter((c: string) => c.trim());
  const formats = (formatIds || []).map((id: string) => FORMAT_PRESETS.find((p) => p.id === id)).filter(Boolean);

  if (formats.length === 0) {
    return NextResponse.json({ error: "At least one format is required" }, { status: 400 });
  }

  // Compute cartesian product
  const variations: Array<{ headline: string; colorScheme: string; format: typeof FORMAT_PRESETS[0] }> = [];
  for (const headline of headlineList.length > 0 ? headlineList : [""]) {
    for (const color of colorList.length > 0 ? colorList : [""]) {
      for (const format of formats) {
        variations.push({ headline, colorScheme: color, format: format! });
      }
    }
  }

  const totalVariations = variations.length;
  if (totalVariations > 50) {
    return NextResponse.json({ error: "Too many variations (max 50)" }, { status: 400 });
  }

  const creditCheck = await checkCredits(authUser.userId, totalVariations);
  if (!creditCheck.allowed) {
    return NextResponse.json(
      { error: `Insufficient credits. Need ${totalVariations}, have ${creditCheck.remaining}.` },
      { status: 402 }
    );
  }

  // Load brand kit
  const brandKit = await db.brandKit.findFirst({
    where: { userId: authUser.userId, isDefault: true },
  });

  const batchJob = await db.batchJob.create({
    data: {
      userId: authUser.userId,
      name: name || `Batch ${new Date().toLocaleDateString()}`,
      status: "running",
      basePrompt,
      parameters: { headlines: headlineList, colorSchemes: colorList, formatIds },
      totalVariations,
      completedCount: 0,
    },
  });

  // Process each variation
  const generationIds: string[] = [];

  for (const v of variations) {
    let prompt = basePrompt;
    if (v.headline) prompt += `\n\nHEADLINE TEXT: "${v.headline}" — include this exact text prominently in the design.`;
    if (v.colorScheme) prompt += `\n\nCOLOR SCHEME: ${v.colorScheme}`;
    if (brandKit) prompt = injectBrandKit(prompt, brandKit);

    const templateRecord = await db.template.findFirst({
      where: { slug: v.format.templateSlug },
    });

    if (!templateRecord) continue;

    const generation = await db.generation.create({
      data: {
        userId: authUser.userId,
        templateId: templateRecord.id,
        prompt,
        promptDebug: {
          type: "batch",
          headline: v.headline,
          colorScheme: v.colorScheme,
          format: v.format.name,
        },
        model: "gemini-3.1-flash-image",
        status: "generating",
        variationCount: 1,
        completedCount: 0,
        batchJobId: batchJob.id,
      },
    });

    generationIds.push(generation.id);

    // Fire and forget each generation
    generateVariations(generation.id, prompt, [], "gemini-3.1-flash-image", 1, authUser.userId)
      .then(async () => {
        await db.batchJob.update({
          where: { id: batchJob.id },
          data: { completedCount: { increment: 1 } },
        });
      })
      .catch(console.error);
  }

  // Mark batch as running (will be completed when all are done)
  // Check completion asynchronously
  (async () => {
    const checkInterval = setInterval(async () => {
      const job = await db.batchJob.findFirst({ where: { id: batchJob.id } });
      if (job && job.completedCount >= job.totalVariations) {
        clearInterval(checkInterval);
        await db.batchJob.update({
          where: { id: batchJob.id },
          data: { status: "completed" },
        });
      }
    }, 5000);

    // Timeout after 30 minutes
    setTimeout(() => clearInterval(checkInterval), 30 * 60 * 1000);
  })();

  return NextResponse.json({
    batchJobId: batchJob.id,
    totalVariations,
    generationIds,
  });
}

export async function GET(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const jobId = searchParams.get("jobId");

  if (jobId) {
    const job = await db.batchJob.findFirst({
      where: { id: jobId, userId: authUser.userId },
      include: {
        generations: {
          include: { images: { take: 1 } },
          orderBy: { createdAt: "asc" },
        },
      },
    });
    return NextResponse.json(job);
  }

  const jobs = await db.batchJob.findMany({
    where: { userId: authUser.userId },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return NextResponse.json(jobs);
}
