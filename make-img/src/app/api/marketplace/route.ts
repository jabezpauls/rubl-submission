import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category");
  const sort = searchParams.get("sort") || "popular";
  const page = parseInt(searchParams.get("page") || "1");
  const limit = 20;

  const where: Record<string, unknown> = {
    isPublished: true,
    isActive: true,
  };

  if (category) where.category = category;
  if (query) {
    where.OR = [
      { name: { contains: query, mode: "insensitive" } },
      { description: { contains: query, mode: "insensitive" } },
    ];
  }

  const orderBy =
    sort === "newest"
      ? { createdAt: "desc" as const }
      : sort === "name"
        ? { name: "asc" as const }
        : { usageCount: "desc" as const };

  const [templates, total] = await Promise.all([
    db.template.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        category: true,
        thumbnail: true,
        tags: true,
        canvasWidth: true,
        canvasHeight: true,
        usageCount: true,
        creatorId: true,
        createdAt: true,
      },
    }),
    db.template.count({ where }),
  ]);

  return NextResponse.json({ templates, total, page, totalPages: Math.ceil(total / limit) });
}

// Publish/unpublish a template
export async function PATCH(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { templateId, isPublished } = await req.json();
  if (!templateId) {
    return NextResponse.json({ error: "templateId required" }, { status: 400 });
  }

  const template = await db.template.findFirst({
    where: { id: templateId, creatorId: authUser.userId },
  });

  if (!template) {
    return NextResponse.json({ error: "Template not found" }, { status: 404 });
  }

  const updated = await db.template.update({
    where: { id: templateId },
    data: { isPublished: isPublished ?? true },
  });

  return NextResponse.json(updated);
}
