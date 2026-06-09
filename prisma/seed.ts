import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.project.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.achievement.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.admin.deleteMany();

  await prisma.profile.create({
    data: {
      heroTitle: "Transforming Ideas Into Exceptional Digital Products",
      heroSubtitle: "Full Stack Developer",
      aboutBio:
        "I turn complex ideas into clean, production-ready web applications. With 4+ years of full-stack experience across Laravel, React, Next.js, and MySQL, I've shipped SaaS platforms, enterprise payroll systems, global recruitment platforms, and AI-powered products — delivering real business value at every step. I don't just write code. I architect systems that scale, perform, and last.",
      stats: JSON.stringify({
        experience: "4+",
        projects: "30+",
        clients: "15+",
        technologies: "15+",
      }),
      socialLinks: JSON.stringify({
        linkedin: "https://www.linkedin.com/in/muhammad-saif-ur-rehman-983775341",
        email: "muhammad149892@gmail.com",
        phone: "+92 317 8814594",
        location: "Sargodha, Punjab, Pakistan",
      }),
    },
  });

  await prisma.project.createMany({
    data: [
      {
        title: "My EXtreme Trainer",
        category: "SaaS",
        shortDesc: "Full-featured SaaS fitness platform combining AI coaching, nutrition tracking, workout logging, and social community.",
        fullDesc: "A comprehensive SaaS fitness platform built with Next.js and Laravel API. Integrates OpenAI GPT-4 as an in-app personal trainer, DALL-E for AI-generated achievement posters, barcode scanning, photo meal logging via OpenAI Vision API, voice logging via Whisper, Stripe subscription system, social feed, private messaging, recipe library, meal planner, and admin panel.",
        techStack: JSON.stringify(["Next.js", "Laravel", "MySQL", "OpenAI API", "Stripe", "Tailwind CSS"]),
        liveUrl: "https://gyms.skillleo.com",
        featured: true,
        order: 1,
        status: "published",
      },
      {
        title: "AfriPay HR",
        category: "Payroll",
        shortDesc: "Zambia-compliant payroll platform with progressive PAYE tax engine, NAPSA/NHIMA calculations, and full audit trails.",
        fullDesc: "A full-stack, legally compliant payroll platform using Laravel, Inertia.js, and React. Engineered a progressive PAYE tax engine that splits salaries across ZRA tax bands. Implemented NAPSA, NHIMA, SDL calculations with database-stored statutory rates. Full payroll run engine with draft to approval workflow, compliance reports in CSV, Excel and PDF.",
        techStack: JSON.stringify(["Laravel", "Inertia.js", "React", "MySQL", "Bootstrap 5"]),
        liveUrl: "https://hrmsaas.skillleo.com",
        featured: true,
        order: 2,
        status: "published",
      },
      {
        title: "GlobeHire",
        category: "Recruitment",
        shortDesc: "End-to-end global recruitment platform automating the complete hiring lifecycle from job posting to visa processing.",
        fullDesc: "A full-stack recruitment management platform built with Laravel 11, PHP 8.2, MySQL. Features four role-based dashboards for Administrator, Employer, Recruitment Agent, and Candidate. Includes interview pipeline management, in-browser digital contract signing, visa document submission, and international flight coordination modules. Real-time AJAX updates throughout.",
        techStack: JSON.stringify(["Laravel 11", "PHP 8.2", "MySQL", "Bootstrap 5", "AJAX", "JavaScript"]),
        featured: true,
        order: 3,
        status: "published",
      },
      {
        title: "Pasticcere Pro",
        category: "Bakery",
        shortDesc: "Enterprise-level bakery management platform for an Italian bakery chain with recipe costing and financial analytics.",
        fullDesc: "A full-stack enterprise bakery management platform for an Italian bakery chain. Features a dynamic recipe and ingredient cost engine, labor and break-even calculator, daily showcase planner with margin projections, inventory management, financial reporting, production logs, returned goods handling, sales comparison reports, and a CRM with role-based access control.",
        techStack: JSON.stringify(["Laravel", "MySQL", "Bootstrap 5", "jQuery", "Blade"]),
        featured: false,
        order: 4,
        status: "published",
      },
    ],
  });

  await prisma.skill.createMany({
    data: [
      { name: "React.js", icon: "react", category: "Frontend", order: 1 },
      { name: "Next.js", icon: "nextjs", category: "Frontend", order: 2 },
      { name: "Inertia.js", icon: "inertia", category: "Frontend", order: 3 },
      { name: "JavaScript", icon: "javascript", category: "Frontend", order: 4 },
      { name: "HTML5", icon: "html5", category: "Frontend", order: 5 },
      { name: "CSS3", icon: "css3", category: "Frontend", order: 6 },
      { name: "Tailwind CSS", icon: "tailwind", category: "Frontend", order: 7 },
      { name: "Bootstrap 5", icon: "bootstrap", category: "Frontend", order: 8 },
      { name: "Laravel", icon: "laravel", category: "Backend", order: 1 },
      { name: "PHP", icon: "php", category: "Backend", order: 2 },
      { name: "REST API", icon: "api", category: "Backend", order: 3 },
      { name: "MySQL", icon: "mysql", category: "Database", order: 1 },
      { name: "PostgreSQL", icon: "postgresql", category: "Database", order: 2 },
      { name: "Prisma", icon: "prisma", category: "Database", order: 3 },
      { name: "Git", icon: "git", category: "Tools", order: 1 },
      { name: "GitHub", icon: "github", category: "Tools", order: 2 },
      { name: "Stripe", icon: "stripe", category: "Tools", order: 3 },
      { name: "OpenAI API", icon: "openai", category: "Tools", order: 4 },
      { name: "Cloudinary", icon: "cloudinary", category: "Tools", order: 5 },
      { name: "Vercel", icon: "vercel", category: "Tools", order: 6 },
      { name: "GitHub Actions", icon: "githubactions", category: "Tools", order: 7 },
      { name: "Docker", icon: "docker", category: "Tools", order: 8 },
    ],
  });

  await prisma.experience.createMany({
    data: [
      {
        company: "Skillleo",
        role: "Full Stack Developer",
        startDate: "Mar 2024",
        endDate: "Present",
        order: 1,
        bullets: JSON.stringify([
          "Develop and maintain full-stack web applications using Laravel, React.js, Inertia.js, and Next.js",
          "Build and integrate complex backend systems including role-based access control, approval workflows, and multi-module SaaS features",
          "Architect database schemas and optimize MySQL queries for performance and scalability across large datasets",
          "Deliver production-ready features with clean, reusable React components using Laravel as the backend engine",
          "Collaborate with the product team to translate business requirements into technically sound solutions",
          "Ensure code quality through testing, debugging, and continuous deployment practices",
        ]),
      },
      {
        company: "Eppicoders",
        role: "PHP Laravel Developer",
        startDate: "Aug 2022",
        endDate: "Sep 2023",
        order: 2,
        bullets: JSON.stringify([
          "Built and maintained full-featured e-commerce websites using Core PHP and Laravel including product management, cart, checkout, and order tracking",
          "Developed custom backend logic for inventory management, dynamic pricing, and multi-role admin panels",
          "Designed and optimized MySQL database structures to handle high-volume product catalogs and order data",
          "Implemented responsive cross-browser compatible frontends using HTML, CSS, JavaScript, and Bootstrap",
          "Handled application deployment, server configuration, and post-launch bug fixes",
        ]),
      },
    ],
  });

  await prisma.achievement.createMany({
    data: [
      {
        title: "Speed Programming in Web Development",
        description: "Awarded for outstanding performance in a web development competition focused on speed, problem-solving, and coding efficiency at University of Lahore, Sargodha Campus.",
        icon: "trophy",
        order: 1,
      },
      {
        title: "Backend Developer Program",
        description: "Selected and participated in a competitive backend development program organized by the CS Department at University of Lahore, Sargodha Campus.",
        icon: "code",
        order: 2,
      },
    ],
  });

  const hashedPassword = await bcrypt.hash("Admin@123", 12);
  await prisma.admin.create({
    data: { email: "admin@saif.dev", password: hashedPassword },
  });

  console.log("✅ Database seeded successfully");
  console.log("   Admin: admin@saif.dev / Admin@123");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
