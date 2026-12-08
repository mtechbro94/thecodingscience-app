import Link from "next/link";
import type { Course } from "@/content/types";
import { getBand } from "@/content/bands";
import { lessonCount } from "@/content";

export function CourseCard({ course, progress }: { course: Course; progress?: number }) {
  const band = getBand(course.band);
  return (
    <Link href={`/courses/${course.slug}`} className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <span className="text-4xl transition group-hover:scale-110">{course.emoji}</span>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${band.soft}`}>
          Grades {band.grades[0]}–{band.grades[1]}
        </span>
      </div>
      <h3 className="mt-3 text-lg font-black text-slate-900">{course.title}</h3>
      <p className="mt-1 flex-1 text-sm text-slate-600">{course.tagline}</p>
      <div className="mt-4 flex items-center gap-3 text-xs font-bold text-slate-500">
        <span>{course.track}</span>·<span>{lessonCount(course)} lessons</span>·<span>{course.hours}h</span>
      </div>
      {progress !== undefined && (
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
      )}
    </Link>
  );
}
