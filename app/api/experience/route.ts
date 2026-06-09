import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseExperience, serializeExperience } from "@/lib/db-helpers";

export async function GET() {
  try {
    const experience = await prisma.experience.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json({ data: experience.map((e) => parseExperience(e as Parameters<typeof parseExperience>[0])) });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const exp = await prisma.experience.create({ data: serializeExperience(body) as Parameters<typeof prisma.experience.create>[0]["data"] });
    return NextResponse.json({ data: parseExperience(exp as Parameters<typeof parseExperience>[0]) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
