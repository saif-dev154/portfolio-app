import type { Project, Experience, Profile, ProfileStats, ProfileSocialLinks } from "@/types";

type RawProject = Omit<Project, "techStack" | "images"> & { techStack: string; images: string };
type RawExperience = Omit<Experience, "bullets"> & { bullets: string };
type RawProfile = Omit<Profile, "stats" | "socialLinks"> & {
  stats: string;
  socialLinks: string;
};

export function parseProject(raw: RawProject): Project {
  const { techStack, images, ...rest } = raw;
  return {
    ...rest,
    techStack: JSON.parse(techStack || "[]"),
    images: JSON.parse(images || "[]"),
  };
}

export function parseExperience(raw: RawExperience): Experience {
  return {
    ...raw,
    bullets: JSON.parse(raw.bullets || "[]"),
  };
}

export function parseProfile(raw: RawProfile): Profile {
  return {
    ...raw,
    stats: JSON.parse(raw.stats || "{}") as ProfileStats,
    socialLinks: JSON.parse(raw.socialLinks || "{}") as ProfileSocialLinks,
  };
}

export function serializeProject(data: Partial<Project>): Record<string, unknown> {
  const result: Record<string, unknown> = { ...data };
  if (Array.isArray(data.techStack)) {
    result.techStack = JSON.stringify(data.techStack);
  }
  if (Array.isArray(data.images)) {
    result.images = JSON.stringify(data.images);
  }
  return result;
}

export function serializeExperience(data: Partial<Experience>): Record<string, unknown> {
  const result: Record<string, unknown> = { ...data };
  if (Array.isArray(data.bullets)) {
    result.bullets = JSON.stringify(data.bullets);
  }
  return result;
}

export function serializeProfile(data: Partial<Profile>): Record<string, unknown> {
  const result: Record<string, unknown> = { ...data };
  if (data.stats && typeof data.stats === "object") {
    result.stats = JSON.stringify(data.stats);
  }
  if (data.socialLinks && typeof data.socialLinks === "object") {
    result.socialLinks = JSON.stringify(data.socialLinks);
  }
  return result;
}
