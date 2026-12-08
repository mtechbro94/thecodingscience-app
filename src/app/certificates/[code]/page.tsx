import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { db } from "@/lib/db";
import { getCourse } from "@/content";
import { getBand } from "@/content/bands";
import { VerifyForm } from "@/components/forms";
import { LogoMark } from "@/components/brand";

type Params = { code: string };

const findCert = cache((code: string) => db.certificate.findUnique({ where: { code: decodeURIComponent(code).toUpperCase() } }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const cert = await findCert((await params).code);
  if (!cert) return { title: "Certificate not found", robots: { index: false } };
  const title = `${cert.learnerName} completed ${cert.courseTitle}`;
  return {
    title,
    description: `Verified certificate ${cert.code} from The Coding Science.`,
    openGraph: { title, description: `Certificate ID ${cert.code}`, type: "website" },
    robots: { index: false },
  };
}

export default async function CertificatePage({ params, searchParams }: { params: Promise<Params>; searchParams: Promise<{ new?: string }> }) {
  const { code } = await params;
  const { new: isNew } = await searchParams;
  const cert = await findCert(code);

  if (!cert) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="text-6xl">❌</div>
        <h1 className="mt-4 text-3xl font-black text-ink-900">Certificate not found</h1>
        <p className="mt-2 text-ink-600">
          No certificate matches <span className="font-mono font-bold">{decodeURIComponent(code).toUpperCase()}</span>. Check the ID and try again.
        </p>
        <div className="card mt-8 p-6 text-left"><VerifyForm /></div>
      </div>
    );
  }

  const course = getCourse(cert.courseSlug);
  const band = course ? getBand(course.band) : null;
  const issued = cert.issuedAt.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const pdf = `/api/certificates/${cert.code}/pdf`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {isNew && (
        <p className="mb-6 rounded-xl bg-mint-soft p-4 text-center font-bold text-mint-700">
          🎉 Congratulations! Your certificate has been issued.
        </p>
      )}
      <p className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-4 py-1.5 text-sm font-black text-mint-700">✔ Verified certificate</span>
      </p>

      <div className="mt-6 rounded-3xl border-4 border-brand-600 bg-[#fdfbf3] p-2 shadow-xl">
        <div className="rounded-2xl border border-sun-300 px-6 py-12 text-center sm:px-12">
          <LogoMark className="mx-auto h-16" />
          <p className="mt-3 text-sm font-black tracking-[0.3em] text-brand-700">THE CODING SCIENCE</p>
          <h1 className="mt-6 font-serif text-3xl font-bold text-ink-900 sm:text-5xl">Certificate of Completion</h1>
          <p className="mt-8 text-ink-500">This certifies that</p>
          <p className="mt-2 font-serif text-3xl font-bold text-brand-700 sm:text-5xl">{cert.learnerName}</p>
          <p className="mt-6 text-ink-500">has successfully completed the course</p>
          <p className="mt-2 font-serif text-2xl font-bold text-ink-900 sm:text-3xl">{course?.emoji} {cert.courseTitle}</p>
          {band && <p className="mt-2 text-sm text-ink-500">{band.name} band · Grades {band.grades[0]}–{band.grades[1]}</p>}
          <div className="mt-10 flex flex-col items-center justify-between gap-2 text-sm text-ink-500 sm:flex-row">
            <span>Issued {issued}</span>
            <span className="font-mono font-bold text-ink-700">ID: {cert.code}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={pdf} className="btn-primary" target="_blank" rel="noopener">⬇ Download PDF</a>
        {course && <Link href={`/courses/${course.slug}`} className="btn-ghost">About this course</Link>}
      </div>

      {course && (
        <div className="card mt-10 p-6">
          <h2 className="font-black text-ink-900">Skills demonstrated</h2>
          <ul className="mt-3 grid gap-2 text-sm text-ink-600 sm:grid-cols-2">
            {course.outcomes.map((o) => <li key={o} className="flex gap-2"><span className="text-mint-300">✔</span>{o}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
