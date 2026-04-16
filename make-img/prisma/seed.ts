import { PrismaClient } from "../src/generated/prisma-new/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import * as fs from "fs";
import * as path from "path";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:4001/ai_image?schema=public",
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const templateFiles = [
  "yt-thumbnail.json",
  "instagram-post.json",
  "marketing-poster.json",
  "freestyle-ig-post.json",
  "freestyle-ig-story.json",
  "freestyle-marketing-poster.json",
  "freestyle-fb-post.json",
  "freestyle-x-post.json",
  "freestyle-linkedin-post.json",
  "freestyle-linkedin-banner.json",
  "freestyle-pinterest-pin.json",
  "freestyle-yt-thumbnail.json",
  "freestyle-email-header.json",
  "freestyle-a4-print.json",
];

async function main() {
  console.log("Seeding templates...");

  for (const file of templateFiles) {
    const filePath = path.join(__dirname, "../src/data/templates", file);
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    await prisma.template.upsert({
      where: { slug: data.id },
      update: {
        name: data.name,
        description: data.description,
        category: data.category,
        version: data.version,
        canvasWidth: data.canvas.width,
        canvasHeight: data.canvas.height,
        definition: data,
        tags: data.tags,
        thumbnail: data.thumbnail,
        isSystem: true,
        isActive: true,
      },
      create: {
        slug: data.id,
        name: data.name,
        description: data.description,
        category: data.category,
        version: data.version,
        canvasWidth: data.canvas.width,
        canvasHeight: data.canvas.height,
        definition: data,
        tags: data.tags,
        thumbnail: data.thumbnail,
        isSystem: true,
        isActive: true,
      },
    });

    console.log(`  Seeded: ${data.name}`);
  }

  console.log("Done seeding.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
