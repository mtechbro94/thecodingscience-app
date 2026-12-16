import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { db } from "@/lib/db";
import { getCourse } from "@/content";
import { getBand } from "@/content/bands";
import { VerifyForm } from "@/components/forms";
import { LogoMark } from "@/components/brand";
import { signatureDataUrls, siteUrl } from "@/lib/certificate";
import { COMPANY, SIGNATORIES } from "@/lib/certificate-config";

// Same typefaces as the PDF certificate (self-hosted by next/font).
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", display: "swap" });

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
  const signatures = await signatureDataUrls();
  const details = [
    ...(course ? [["Track", course.track]] : []),
    ...(band ? [["Level", `${band.name} (Grades ${band.grades[0]}–${band.grades[1]})`]] : []),
    ["Issued on", issued],
  ];
  const signers = SIGNATORIES.map((s, i) => ({ ...s, image: signatures[i] }));

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      {isNew && (
        <p className="mb-6 rounded-xl bg-mint-soft p-4 text-center font-bold text-mint-700">
          🎉 Congratulations! Your certificate has been issued.
        </p>
      )}
      <p className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-4 py-1.5 text-sm font-black text-mint-700">✔ Verified certificate</span>
      </p>

      {/* Mirrors the PDF design in src/lib/certificate.ts */}
      <div className="mt-6 rounded-md bg-[#0d1b4f] p-1.5 shadow-xl ring-1 ring-[#2a52d6] sm:p-2.5">
        <div className="relative overflow-hidden bg-[#fdfbf4] p-2.5 sm:p-4">
          <div className="border-[1.5px] border-[#b8893a] p-1">
            <div className="relative border border-[#b8893a]/70 px-4 py-8 text-center sm:px-12 sm:py-10">
              <LogoMark className="pointer-events-none absolute left-1/2 top-1/2 h-64 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] sm:h-80" />

              <div className="relative">
                <div className="flex items-center justify-center gap-3">
                  <LogoMark className="h-11 sm:h-14" />
                  <span className="h-10 w-px bg-[#b8893a] sm:h-12" />
                  <span className="text-left font-sans font-extrabold leading-none">
                    <span className="block text-[8px] tracking-wider text-[#0d1b4f]">THE</span>
                    <span className="block text-lg text-[#0d1b4f] sm:text-xl">Coding</span>
                    <span className="block text-lg text-[#e0262b] sm:text-xl">Science</span>
                  </span>
                </div>

                <h1 className={`${serif.className} mt-5 text-5xl font-bold leading-none text-[#0d1b4f] sm:text-7xl`}>Certificate</h1>
                <p className="mt-2 text-[11px] font-bold tracking-[0.45em] text-[#8c6420] sm:text-sm">OF COURSE COMPLETION</p>
                <p className={`${serif.className} mt-5 text-lg italic text-[#4a5170]`}>This is to certify that</p>
                <p className={`${script.className} mx-auto mt-1 inline-block border-b border-[#b8893a] px-6 pb-1 text-4xl leading-tight text-[#1d3fd6] sm:px-10 sm:text-6xl`}>
                  {cert.learnerName}
                </p>
                <p className="mt-4 text-ink-700">has successfully completed the course</p>
                <p className={`${serif.className} mt-1 text-2xl font-semibold text-[#0d1b4f] sm:text-3xl`}>{cert.courseTitle}</p>

                <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm">
                  {details.map(([label, value]) => (
                    <span key={label} className="text-[#4a5170]">
                      {label}: <strong className="text-[#0d1b4f]">{value}</strong>
                    </span>
                  ))}
                </div>

                <div className="mt-3 space-y-0.5 text-[11px] text-[#4a5170]">
                  <p className={COMPANY.cin ? "" : "font-bold"}>
                    {COMPANY.legalName}
                    {COMPANY.cin && " · Registered under the Companies Act, 2013, Ministry of Corporate Affairs, Government of India"}
                  </p>
                  {(COMPANY.cin || COMPANY.udyam) && (
                    <p>
                      {COMPANY.cin && <>CIN: <strong>{COMPANY.cin}</strong></>}
                      {COMPANY.cin && COMPANY.udyam && " · "}
                      {COMPANY.udyam && <>Registered MSME (Udyam), Ministry of MSME, Govt. of India · Udyam Reg. No.: <strong>{COMPANY.udyam}</strong></>}
                    </p>
                  )}
                </div>

                <div className="mt-8 grid grid-cols-2 items-end gap-x-6 gap-y-8 sm:grid-cols-4">
                  {signers[0] && <Signer {...signers[0]} />}
                  <Seal year={cert.issuedAt.getFullYear()} />
                  {signers.slice(1).map((s) => <Signer key={s.name} {...s} />)}
                </div>

                <div className="mt-8 flex flex-col items-center justify-between gap-1 text-xs font-bold text-[#4a5170] sm:flex-row">
                  <span>Certificate ID: <span className="font-mono">{cert.code}</span></span>
                  <Link href="/verify" className="hover:underline">Verify at {siteUrl().replace(/^https?:\/\//, "")}/verify</Link>
                </div>
              </div>
            </div>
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

function Signer({ name, title, image }: { name: string; title: string; image: string | null }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-12 items-end justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- data URL from the server */}
        {image && <img src={image} alt={`Signature of ${name}`} className="max-h-12 w-auto" />}
      </div>
      <div className="w-full border-t border-[#1b2340]" />
      <p className="mt-1.5 text-sm font-bold text-[#0d1b4f]">{name}</p>
      <p className="text-[10px] font-bold tracking-wider text-[#8c6420]">{title.toUpperCase()}</p>
    </div>
  );
}

/** Rosette seal matching the PDF: scalloped edge, gold rings, arc text, ribbons. */
function Seal({ year }: { year: number }) {
  const n = 28;
  const star = Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 === 0 ? 47 : 43;
    const a = (Math.PI * i) / n;
    return `${(60 + r * Math.cos(a)).toFixed(2)},${(55 - r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  return (
    <div className="flex justify-center sm:-mb-4">
      <svg viewBox="0 0 120 125" className="h-28 w-auto" role="img" aria-label={`The Coding Science seal, ${year}`}>
        <defs>
          <path id="seal-top" d="M 30 55 A 30 30 0 0 1 90 55" />
          <path id="seal-bottom" d="M 26.5 55 A 33.5 33.5 0 0 0 93.5 55" />
        </defs>
        <polygon points="35,70 57,70 66,122 55,114 44,122" fill="#b8893a" />
        <polygon points="63,70 85,70 76,122 65,114 54,122" fill="#8c6420" />
        <polygon points={star} fill="#2a52d6" />
        <circle cx="60" cy="55" r="41" fill="#0d1b4f" />
        <circle cx="60" cy="55" r="39" fill="none" stroke="#b8893a" strokeWidth="1" />
        <circle cx="60" cy="55" r="26" fill="none" stroke="#b8893a" strokeWidth="0.8" />
        <text fill="#fff" fontSize="6" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif" letterSpacing="0.6">
          <textPath href="#seal-top" startOffset="50%" textAnchor="middle">THE CODING SCIENCE</textPath>
        </text>
        <text fill="#fff" fontSize="5.2" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif" letterSpacing="0.6">
          <textPath href="#seal-bottom" startOffset="50%" textAnchor="middle">CERTIFIED · EXCELLENCE</textPath>
        </text>
        <text x="60" y="54" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif">&lt;/&gt;</text>
        <line x1="48" y1="58" x2="72" y2="58" stroke="#b8893a" strokeWidth="0.6" />
        <text x="60" y="68" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif">{year}</text>
      </svg>
    </div>
  );
}
