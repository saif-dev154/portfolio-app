import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  const r = await prisma.profile.updateMany({ data: { profilePhoto: "/profile_image.png" } });
  console.log("✅ Profile photo updated:", r);
}
main().catch(console.error).finally(() => prisma.$disconnect());
