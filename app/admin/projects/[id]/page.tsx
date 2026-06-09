import { prisma } from "@/lib/prisma";
import { parseProject } from "@/lib/db-helpers";
import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const raw = await prisma.project.findUnique({ where: { id } });

  if (!raw) notFound();

  const project = parseProject(raw as Parameters<typeof parseProject>[0]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
        Edit Project
      </h2>
      <ProjectForm
        project={{
          ...project,
          liveUrl: project.liveUrl ?? undefined,
          githubUrl: project.githubUrl ?? undefined,
          image: project.image ?? undefined,
        }}
        isEdit
      />
    </div>
  );
}
