import { prisma } from "@/lib/prisma";
import { parseProject } from "@/lib/db-helpers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/layout/CustomCursor";
import AllProjectsGrid from "@/components/sections/AllProjectsGrid";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ProjectsPage() {
  const rawProjects = await prisma.project.findMany({
    where: { status: "published" },
    orderBy: { order: "asc" },
  });

  const projects = rawProjects.map(p => parseProject(p as Parameters<typeof parseProject>[0]));

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main style={{ background: "#131617", minHeight: "100vh", paddingTop: "120px", paddingBottom: "100px" }}>
        <div className="glint-container">

          {/* Back link — no event handlers (server component) */}
          <div style={{ marginBottom: "48px" }}>
            <Link href="/#projects" className="projects-back-link">
              <ArrowLeft size={14} />
              Back to Portfolio
            </Link>
          </div>

          <AllProjectsGrid projects={projects} />
        </div>
      </main>
      <Footer />
    </>
  );
}
