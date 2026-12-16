import { Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { LogoMark } from "@/components/brand";
import { cn } from "@/lib/utils";

// Same typefaces as the PDF certificate (self-hosted by next/font).
export const certSerif = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], display: "swap" });
export const certScript = Great_Vibes({ subsets: ["latin"], weight: "400", display: "swap" });

/** Rosette seal matching the PDF: scalloped edge, gold rings, arc text, ribbons. */
export function CertificateSeal({ year, className }: { year: number; className?: string }) {
  const n = 28;
  const star = Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 === 0 ? 47 : 43;
    const a = (Math.PI * i) / n;
    return `${(60 + r * Math.cos(a)).toFixed(2)},${(55 - r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  // Unique ids so several seals can share a page.
  const id = `seal-${year}-${className?.length ?? 0}`;
  return (
    <svg viewBox="0 0 120 125" className={cn("h-28 w-auto", className)} role="img" aria-label={`The Coding Science seal, ${year}`}>
      <defs>
        <path id={`${id}-top`} d="M 30 55 A 30 30 0 0 1 90 55" />
        <path id={`${id}-bottom`} d="M 26.5 55 A 33.5 33.5 0 0 0 93.5 55" />
      </defs>
      <polygon points="35,70 57,70 66,122 55,114 44,122" fill="#b8893a" />
      <polygon points="63,70 85,70 76,122 65,114 54,122" fill="#8c6420" />
      <polygon points={star} fill="#2a52d6" />
      <circle cx="60" cy="55" r="41" fill="#0d1b4f" />
      <circle cx="60" cy="55" r="39" fill="none" stroke="#b8893a" strokeWidth="1" />
      <circle cx="60" cy="55" r="26" fill="none" stroke="#b8893a" strokeWidth="0.8" />
      <text fill="#fff" fontSize="6" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif" letterSpacing="0.6">
        <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">THE CODING SCIENCE</textPath>
      </text>
      <text fill="#fff" fontSize="5.2" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif" letterSpacing="0.6">
        <textPath href={`#${id}-bottom`} startOffset="50%" textAnchor="middle">CERTIFIED · EXCELLENCE</textPath>
      </text>
      <text x="60" y="54" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif">&lt;/&gt;</text>
      <line x1="48" y1="58" x2="72" y2="58" stroke="#b8893a" strokeWidth="0.6" />
      <text x="60" y="68" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif">{year}</text>
    </svg>
  );
}

/** Small sample certificate in the official design, for marketing sections (home page). */
export function CertificateMini({
  name = "Aarav Sharma",
  course = "Think Like a Coder",
  code = "TCS-7KQ2-M9XA",
  year = new Date().getFullYear(),
  className,
}: { name?: string; course?: string; code?: string; year?: number; className?: string }) {
  return (
    <div className={cn("rounded-[4px] bg-[#0d1b4f] p-1 shadow-chunk ring-1 ring-[#2a52d6]", className)}>
      <div className="bg-[#fdfbf4] p-1.5">
        <div className="border border-[#b8893a] p-0.5">
          <div className="relative overflow-hidden border border-[#b8893a]/60 px-3 pb-2.5 pt-3 text-center">
            <LogoMark className="pointer-events-none absolute left-1/2 top-1/2 h-32 -translate-x-1/2 -translate-y-1/2 opacity-[0.05]" />
            <div className="relative">
              <div className="flex items-center justify-center gap-1.5">
                <LogoMark className="h-6" />
                <span className="h-5 w-px bg-[#b8893a]" />
                <span className="text-left text-[9px] font-extrabold leading-[1.05]">
                  <span className="block text-[#0d1b4f]">Coding</span>
                  <span className="block text-[#e0262b]">Science</span>
                </span>
              </div>
              <p className={cn(certSerif.className, "mt-1.5 text-[28px] font-bold leading-none text-[#0d1b4f]")}>Certificate</p>
              <p className="mt-1 text-[7px] font-bold tracking-[0.35em] text-[#8c6420]">OF COURSE COMPLETION</p>
              <p className={cn(certSerif.className, "mt-1.5 text-[9px] italic text-[#4a5170]")}>This is to certify that</p>
              <p className={cn(certScript.className, "mx-auto inline-block border-b border-[#b8893a] px-3 text-2xl leading-tight text-[#1d3fd6]")}>{name}</p>
              <p className="mt-1 text-[8px] text-ink-600">has successfully completed the course</p>
              <p className={cn(certSerif.className, "text-sm font-semibold leading-tight text-[#0d1b4f]")}>{course}</p>
              <div className="mt-1.5 flex items-end justify-between gap-1">
                <span className="w-16 border-t border-[#1b2340] pt-0.5 text-[5.5px] font-bold uppercase tracking-wide text-[#8c6420]">Chief Executive</span>
                <CertificateSeal year={year} className="-mb-1 h-11" />
                <span className="w-16 border-t border-[#1b2340] pt-0.5 text-[5.5px] font-bold uppercase tracking-wide text-[#8c6420]">Managing Director</span>
              </div>
              <p className="mt-1 font-mono text-[7px] text-[#4a5170]">ID: {code}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
