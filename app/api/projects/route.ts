import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseProject, serializeProject } from "@/lib/db-helpers";

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      where: { status: "published" },
      orderBy: { order: "asc" },
    });
    return NextResponse.json({ data: projects.map((p) => parseProject(p as Parameters<typeof parseProject>[0])) });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const project = await prisma.project.create({ data: serializeProject(body) as Parameters<typeof prisma.project.create>[0]["data"] });
    return NextResponse.json({ data: parseProject(project as Parameters<typeof parseProject>[0]) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
