import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const newSkills = [
    { name: "Vercel", icon: "vercel", category: "Tools", order: 6 },
    { name: "GitHub Actions", icon: "githubactions", category: "Tools", order: 7 },
    { name: "Docker", icon: "docker", category: "Tools", order: 8 },
  ];

  for (const skill of newSkills) {
    const existing = await prisma.skill.findFirst({ where: { name: skill.name } });
    if (!existing) {
      await prisma.skill.create({ data: skill });
      console.log(`✅ Added: ${skill.name}`);
    } else {
      console.log(`⏭  Skipped (already exists): ${skill.name}`);
    }
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
