import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://saif-dev.vercel.app";

  const projects = await prisma.project.findMany({
    where: { status: "published" },
    select: { id: true, updatedAt: true },
  });

  const projectUrls: MetadataRoute.Sitemap = projects.map(p => ({
    url: `${base}/projects/${p.id}`,
    lastModified: p.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...projectUrls,
  ];
}
