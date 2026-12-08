import "server-only";
import { db } from "./db";
import { allLessons, isAuthored } from "@/content";
import type { Course } from "@/content/types";

export type CourseProgress = {
  done: Set<string>;
  completed: number;
  total: number;
  /** 0..1 */
  ratio: number;
  /** First authored lesson the learner hasn't finished yet. */
  nextLessonSlug: string | null;
  /** True when every lesson is authored and completed. */
  finished: boolean;
};

/** Completed lesson slugs for a learner, grouped by course slug. */
export async function progressByCourse(learnerId: string): Promise<Map<string, Set<string>>> {
  const rows = await db.lessonProgress.findMany({
    where: { learnerId },
    select: { courseSlug: true, lessonSlug: true },
  });
  const map = new Map<string, Set<string>>();
  for (const r of rows) {
    if (!map.has(r.courseSlug)) map.set(r.courseSlug, new Set());
    map.get(r.courseSlug)!.add(r.lessonSlug);
  }
  return map;
}

export function summarise(course: Course, done: Set<string> = new Set()): CourseProgress {
  const lessons = allLessons(course);
  const completed = lessons.filter((l) => done.has(l.slug)).length;
  const next = lessons.find((l) => isAuthored(l) && !done.has(l.slug));
  return {
    done,
    completed,
    total: lessons.length,
    ratio: lessons.length ? completed / lessons.length : 0,
    nextLessonSlug: next?.slug ?? null,
    finished: lessons.length > 0 && lessons.every((l) => isAuthored(l) && done.has(l.slug)),
  };
}

export async function courseProgress(learnerId: string | undefined | null, course: Course): Promise<CourseProgress> {
  if (!learnerId) return summarise(course);
  const rows = await db.lessonProgress.findMany({
    where: { learnerId, courseSlug: course.slug },
    select: { lessonSlug: true },
  });
  return summarise(course, new Set(rows.map((r) => r.lessonSlug)));
}
