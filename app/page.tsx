import { prisma } from "@/lib/prisma";
import { parseProject, parseExperience, parseProfile } from "@/lib/db-helpers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/layout/CustomCursor";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import type { Profile } from "@/types";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getPortfolioData() {
  const [rawProfile, rawProjects, skills, rawExperience, achievements] =
    await Promise.all([
      prisma.profile.findFirst(),
      prisma.project.findMany({
        where: { status: "published" },
        orderBy: { order: "asc" },
      }),
      prisma.skill.findMany({
        orderBy: [{ category: "asc" }, { order: "asc" }],
      }),
      prisma.experience.findMany({ orderBy: { order: "asc" } }),
      prisma.achievement.findMany({ orderBy: { order: "asc" } }),
    ]);

  const fallbackProfile: Profile = {
    id: "fallback",
    heroTitle: "Transforming Ideas Into Exceptional Digital Products",
    heroSubtitle: "Full Stack Developer",
    aboutBio:
      "I turn complex ideas into clean, production-ready web applications. With 4+ years of full-stack experience across Laravel, React, Next.js, and MySQL, I've shipped SaaS platforms, enterprise payroll systems, global recruitment platforms, and AI-powered products — delivering real business value at every step. I don't just write code. I architect systems that scale, perform, and last.",
    profilePhoto: null,
    stats: { experience: "4+", projects: "30+", clients: "15+", technologies: "15+" },
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/muhammad-saif-ur-rehman-983775341",
      email: "muhammad149892@gmail.com",
      phone: "+92 317 8814594",
      location: "Sargodha, Punjab, Pakistan",
    },
  };

  const profile: Profile = rawProfile
    ? parseProfile(rawProfile as Parameters<typeof parseProfile>[0])
    : fallbackProfile;

  const projects = rawProjects.map((p) => parseProject(p as Parameters<typeof parseProject>[0]));
  const experience = rawExperience.map((e) => parseExperience(e as Parameters<typeof parseExperience>[0]));

  return { profile, projects, skills, experience, achievements };
}

export default async function Home() {
  const { profile, projects, skills, experience, achievements } =
    await getPortfolioData();

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        {/* 1. Hero */}
        <Hero profile={profile} />

        {/* 2. About */}
        <About profile={profile} />

        {/* 3. Skills & Experience */}
        <Skills skills={skills} />

        {/* 4. Work History / Career */}
        <Experience experience={experience} />

        {/* 5. Services (Achievements section repurposed) */}
        <Achievements achievements={achievements} />

        {/* 6. Projects / Portfolio */}
        <Projects projects={projects} />

        {/* 7. Contact */}
        <Contact profile={profile} />
      </main>
      <Footer />
    </>
  );
}
