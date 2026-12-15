import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return [{ url }, ...["about", "work", "work/security-cloud-modernization", "projects", "experience", "capabilities", "contact"].map((route) => ({ url: `${url}/${route}` })), ...projects.map((project) => ({ url: `${url}/projects/${project.slug}` }))];
}
