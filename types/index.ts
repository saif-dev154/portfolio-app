export interface Project {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  techStack: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  image?: string | null;
  images: string[];
  featured: boolean;
  order: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
  category: string;
  order: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  logo?: string | null;
  order: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

export interface ProfileStats {
  experience: string;
  projects: string;
  clients: string;
  technologies: string;
}

export interface ProfileSocialLinks {
  linkedin: string;
  email: string;
  phone: string;
  location: string;
}

export interface Profile {
  id: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutBio: string;
  profilePhoto?: string | null;
  stats: ProfileStats;
  socialLinks: ProfileSocialLinks;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}
