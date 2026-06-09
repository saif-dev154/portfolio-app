import type { Metadata } from "next";
import { Oswald, DM_Sans } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saif-dev.vercel.app"),
  title: {
    default: "Muhammad Saif Ur Rehman — Full Stack Developer",
    template: "%s | Saif Ur Rehman",
  },
  description:
    "Full Stack Developer with 4+ years of experience building production-grade web applications — SaaS platforms, payroll systems, recruitment tools — using Laravel, React, Next.js, and MySQL.",
  keywords: [
    "Full Stack Developer", "Laravel Developer", "React Developer",
    "Next.js Developer", "PHP Developer", "Web Developer Pakistan",
    "Muhammad Saif Ur Rehman", "Sargodha Developer",
  ],
  authors: [{ name: "Muhammad Saif Ur Rehman", url: "https://www.linkedin.com/in/muhammad-saif-ur-rehman-983775341" }],
  creator: "Muhammad Saif Ur Rehman",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://saif-dev.vercel.app",
    siteName: "Saif Ur Rehman — Portfolio",
    title: "Muhammad Saif Ur Rehman — Full Stack Developer",
    description: "Building production-grade web applications with Laravel, React & Next.js. 4+ years of experience, 30+ projects delivered.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Muhammad Saif Ur Rehman — Full Stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Saif Ur Rehman — Full Stack Developer",
    description: "Building production-grade web apps with Laravel, React & Next.js.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${oswald.variable} ${dmSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
