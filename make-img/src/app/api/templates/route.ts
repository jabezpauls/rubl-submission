import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const templates = await db.template.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      slug: true,
      name: true,
      description: true,
      category: true,
      canvasWidth: true,
      canvasHeight: true,
      thumbnail: true,
      tags: true,
      definition: true,
    },
  });

  return NextResponse.json(templates);
}
