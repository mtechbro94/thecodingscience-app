import type { BandId, Course, Lesson } from "./types";
import { BANDS } from "./bands";
import { thinkLikeACoder } from "./courses/think-like-a-coder";
import { pythonQuest } from "./courses/python-quest";
import { agenticAiLab } from "./courses/agentic-ai-lab";
import { meetAi } from "./courses/meet-ai";
import { codeYourFirstGame } from "./courses/code-your-first-game";
import { problemSolvingPatterns } from "./courses/problem-solving-patterns";
import { webWizards } from "./courses/web-wizards";
import { dataDetectives } from "./courses/data-detectives";
import { mlMadeSimple } from "./courses/ml-made-simple";
import { algorithmsAndCompetitiveCoding } from "./courses/algorithms-and-competitive-coding";
import { deepLearningStudio } from "./courses/deep-learning-studio";
import { generativeAiBuilder } from "./courses/generative-ai-builder";
import { aiCapstonePortfolio } from "./courses/ai-capstone-portfolio";

const bandOrder = (b: BandId) => BANDS.findIndex((x) => x.id === b);

export const COURSES: Course[] = [thinkLikeACoder, meetAi, codeYourFirstGame, pythonQuest, agenticAiLab, problemSolvingPatterns, webWizards, dataDetectives, mlMadeSimple, algorithmsAndCompetitiveCoding, deepLearningStudio, generativeAiBuilder, aiCapstonePortfolio].sort(
  (a, b) => bandOrder(a.band) - bandOrder(b.band),
);

export function getCourse(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function coursesForBand(band: BandId): Course[] {
  return COURSES.filter((c) => c.band === band);
}

export function allLessons(course: Course): (Lesson & { moduleIndex: number })[] {
  return course.modules.flatMap((m, moduleIndex) => m.lessons.map((l) => ({ ...l, moduleIndex })));
}

export function lessonCount(course: Course): number {
  return allLessons(course).length;
}

export function isAuthored(lesson: Lesson): boolean {
  return !!lesson.steps && lesson.steps.length > 0;
}

/** Freemium rule: the first module of every course is free. */
export function isFreeModule(moduleIndex: number): boolean {
  return moduleIndex === 0;
}

export function findLesson(course: Course, lessonSlug: string) {
  const list = allLessons(course);
  const i = list.findIndex((l) => l.slug === lessonSlug);
  if (i === -1) return undefined;
  return { lesson: list[i], moduleIndex: list[i].moduleIndex, prev: list[i - 1], next: list[i + 1] };
}

/** Points available in a lesson = quizzes + puzzles + code challenges. */
export function maxScore(lesson: Lesson): number {
  return (lesson.steps ?? []).filter((s) => s.kind !== "story" && s.kind !== "explain").length;
}
