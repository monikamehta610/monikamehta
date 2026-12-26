import type { MetadataRoute } from "next";
import { COURSES } from "@/data/courses";
import { SITE_URL } from "@/lib/site";

// Generated at build time, so this works with `output: "export"` on Cloudflare Pages.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    "/",
    "/students",
    "/teachers",
    "/research-studio",
    "/science-journal",
    "/premium",
    "/about",
    "/courses",
    ...COURSES.map((c) => `/courses/${c.slug}`),
  ];

  const slideDecks = COURSES.flatMap((c) => c.slides)
    .filter((s) => s.htmlFile)
    .map((s) => s.htmlFile as string);

  return [...pages, ...slideDecks].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path.startsWith("/slides/") ? "monthly" : "weekly",
    priority: path === "/" ? 1 : path.startsWith("/slides/") ? 0.6 : 0.8,
  }));
}
