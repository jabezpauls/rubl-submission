import { db } from "@/lib/db";

const PLAN_LIMITS: Record<string, number> = {
  free: 20,
  pro: 500,
  enterprise: 5000,
};

export interface UsageSummary {
  plan: string;
  monthlyCredits: number;
  usedCredits: number;
  remainingCredits: number;
  periodStart: Date;
  periodEnd: Date;
}

async function getOrCreateSubscription(userId: string) {
  let sub = await db.subscription.findUnique({ where: { userId } });
  if (!sub) {
    sub = await db.subscription.create({
      data: {
        userId,
        plan: "free",
        status: "active",
        monthlyCredits: PLAN_LIMITS.free,
      },
    });
  }

  // Reset period if expired
  if (new Date() > sub.currentPeriodEnd) {
    const now = new Date();
    const end = new Date(now);
    end.setDate(end.getDate() + 30);
    sub = await db.subscription.update({
      where: { id: sub.id },
      data: { currentPeriodStart: now, currentPeriodEnd: end },
    });
  }

  return sub;
}

export async function getUsageSummary(userId: string): Promise<UsageSummary> {
  const sub = await getOrCreateSubscription(userId);

  const usedCredits = await db.usageRecord.aggregate({
    _sum: { credits: true },
    where: {
      userId,
      createdAt: { gte: sub.currentPeriodStart },
    },
  });

  const used = usedCredits._sum.credits ?? 0;

  return {
    plan: sub.plan,
    monthlyCredits: sub.monthlyCredits,
    usedCredits: used,
    remainingCredits: Math.max(0, sub.monthlyCredits - used),
    periodStart: sub.currentPeriodStart,
    periodEnd: sub.currentPeriodEnd,
  };
}

export async function checkCredits(userId: string, needed: number = 1): Promise<{ allowed: boolean; remaining: number }> {
  const summary = await getUsageSummary(userId);
  return {
    allowed: summary.remainingCredits >= needed,
    remaining: summary.remainingCredits,
  };
}

export async function deductCredits(
  userId: string,
  action: string,
  credits: number = 1,
  generationId?: string
) {
  await db.usageRecord.create({
    data: {
      userId,
      action,
      credits,
      generationId,
    },
  });
}
