import type { MetadataRoute } from "next";
import { COURSES, allLessons, isAuthored, isFreeModule } from "@/content";
import { siteUrl } from "@/lib/certificate";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages = ["", "/courses", "/pricing", "/verify", "/about", "/contact", "/privacy", "/terms"].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const courses = COURSES.map((c) => ({ url: `${base}/courses/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.8 }));
  // Free, published lessons are publicly viewable, so let search engines find them.
  const lessons = COURSES.flatMap((c) =>
    allLessons(c)
      .filter((l) => isFreeModule(l.moduleIndex) && isAuthored(l))
      .map((l) => ({ url: `${base}/courses/${c.slug}/${l.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  );
  return [...pages, ...courses, ...lessons];
}
