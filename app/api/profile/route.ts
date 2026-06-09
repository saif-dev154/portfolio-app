import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseProfile, serializeProfile } from "@/lib/db-helpers";

export async function GET() {
  try {
    const profile = await prisma.profile.findFirst();
    if (!profile) return NextResponse.json({ data: null });
    return NextResponse.json({ data: parseProfile(profile as Parameters<typeof parseProfile>[0]) });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const serialized = serializeProfile(body);
    const existing = await prisma.profile.findFirst();

    let profile;
    if (existing) {
      profile = await prisma.profile.update({ where: { id: existing.id }, data: serialized as Parameters<typeof prisma.profile.update>[0]["data"] });
    } else {
      profile = await prisma.profile.create({ data: serialized as Parameters<typeof prisma.profile.create>[0]["data"] });
    }

    return NextResponse.json({ data: parseProfile(profile as Parameters<typeof parseProfile>[0]) });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
