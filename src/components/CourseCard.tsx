import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import type { Course } from "@/content/types";
import { getBand } from "@/content/bands";
import { allLessons, isAuthored, lessonCount } from "@/content";

export function CourseCard({ course, progress }: { course: Course; progress?: number }) {
  const band = getBand(course.band);
  const live = allLessons(course).some(isAuthored);
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="card group relative flex flex-col overflow-hidden transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-chunk-lg"
    >
      <div className={`relative flex items-start justify-between border-b-2 border-ink-900 px-5 pb-4 pt-5 ${band.soft}`}>
        <span className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink-900 bg-white text-3xl shadow-chunk-sm transition group-hover:-rotate-6">
          {course.emoji}
        </span>
        <div className="flex flex-col items-end gap-1.5">
          <span className={`chip ${band.accent}`}>Grades {band.grades[0]}–{band.grades[1]}</span>
          {!live && <span className="chip bg-white text-ink-600">Coming soon</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow text-ink-500">{course.track}</p>
        <h3 className="mt-1 text-xl font-extrabold leading-tight text-ink-900">{course.title}</h3>
        <p className="mt-2 flex-1 text-sm text-ink-600">{course.tagline}</p>
        <div className="mt-5 flex items-center gap-4 text-xs font-bold text-ink-500">
          <span className="flex items-center gap-1.5 whitespace-nowrap"><BookOpen className="h-4 w-4" />{lessonCount(course)} lessons</span>
          <span className="flex items-center gap-1.5 whitespace-nowrap"><Clock className="h-4 w-4" />{course.hours}h</span>
          <ArrowUpRight className="ml-auto h-5 w-5 text-ink-900 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
        {progress !== undefined && (
          <div className="mt-4">
            <div className="h-3 overflow-hidden rounded-full border-2 border-ink-900 bg-white">
              <div className="h-full bg-mint-source" style={{ width: `${Math.round(progress * 100)}%` }} />
            </div>
            <p className="mt-1 text-xs font-bold text-ink-500">{Math.round(progress * 100)}% complete</p>
          </div>
        )}
      </div>
    </Link>
  );
}
