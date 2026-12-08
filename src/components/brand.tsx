import Image from "next/image";
import { cn } from "@/lib/utils";

// Official logo assets live in /public/brand (transparent PNGs cut from the
// original artwork). Favicons/app icons are in src/app (icon.png, favicon.ico…).

/** The "CTS" logo mark. */
export function LogoMark({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      width={396}
      height={375}
      priority={priority}
      className={cn("h-10 w-auto object-contain", className)}
    />
  );
}

/** "The Coding Science" wordmark (for light backgrounds). */
export function Wordmark({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/wordmark.png"
      alt="The Coding Science"
      width={572}
      height={74}
      priority={priority}
      className={cn("h-5 w-auto object-contain", className)}
    />
  );
}

/** "Bit", the brand mascot robot. */
export function Mascot({ className, wave = true }: { className?: string; wave?: boolean }) {
  const ink = "#1a1d33";
  return (
    <svg viewBox="0 0 220 240" className={className} role="img" aria-label="Bit, the friendly robot">
      {/* shadow */}
      <ellipse cx="110" cy="228" rx="62" ry="8" fill={ink} opacity="0.12" />
      {/* antenna */}
      <path d="M110 46V22" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <circle cx="110" cy="18" r="11" fill="#ffc83d" stroke={ink} strokeWidth="4" />
      {/* left arm */}
      <path d="M66 150c-24 4-34 18-32 34" fill="none" stroke={ink} strokeWidth="14" strokeLinecap="round" />
      <path d="M66 150c-24 4-34 18-32 34" fill="none" stroke="#16c79a" strokeWidth="7" strokeLinecap="round" />
      {/* right arm (waving) */}
      <g className={wave ? "origin-[154px_150px] anim-wiggle" : undefined}>
        <path d="M154 150c26-6 36-24 34-42" fill="none" stroke={ink} strokeWidth="14" strokeLinecap="round" />
        <path d="M154 150c26-6 36-24 34-42" fill="none" stroke="#16c79a" strokeWidth="7" strokeLinecap="round" />
        <circle cx="188" cy="104" r="11" fill="#fff" stroke={ink} strokeWidth="4" />
      </g>
      {/* body */}
      <rect x="58" y="128" width="104" height="88" rx="26" fill={ink} />
      <rect x="58" y="124" width="104" height="86" rx="26" fill="#ff6b4a" stroke={ink} strokeWidth="4" />
      <rect x="82" y="146" width="56" height="34" rx="10" fill="#fff" stroke={ink} strokeWidth="4" />
      <path d="M92 163h8M106 163h22" stroke="#1946df" strokeWidth="5" strokeLinecap="round" />
      {/* head */}
      <rect x="30" y="50" width="160" height="88" rx="34" fill={ink} />
      <rect x="30" y="44" width="160" height="88" rx="34" fill="#1946df" stroke={ink} strokeWidth="4" />
      <rect x="48" y="60" width="124" height="56" rx="24" fill="#fffaf2" stroke={ink} strokeWidth="4" />
      {/* eyes */}
      <g className="anim-pulse" style={{ transformOrigin: "110px 86px", animationDuration: "3s" }}>
        <circle cx="86" cy="86" r="9" fill={ink} />
        <circle cx="134" cy="86" r="9" fill={ink} />
        <circle cx="89" cy="83" r="3" fill="#fff" />
        <circle cx="137" cy="83" r="3" fill="#fff" />
      </g>
      <path d="M98 101c7 7 17 7 24 0" fill="none" stroke={ink} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="70" cy="101" r="5" fill="#ff6b4a" opacity="0.6" />
      <circle cx="150" cy="101" r="5" fill="#ff6b4a" opacity="0.6" />
      {/* ears */}
      <rect x="18" y="74" width="16" height="30" rx="7" fill="#ffc83d" stroke={ink} strokeWidth="4" />
      <rect x="186" y="74" width="16" height="30" rx="7" fill="#ffc83d" stroke={ink} strokeWidth="4" />
    </svg>
  );
}

/** Hand-drawn squiggle used as an underline/divider accent. */
export function Squiggle({ className, color = "#ff6b4a" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 16" className={className} aria-hidden preserveAspectRatio="none">
      <path d="M2 10c16-8 28-8 44 0s28 8 44 0 28-8 44 0 28 8 44 0 16-6 20-4" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Four-point sparkle doodle. */
export function Sparkle({ className, color = "#ffc83d" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 1c1 6 4 9 11 11-7 2-10 5-11 11-1-6-4-9-11-11 7-2 10-5 11-11Z" fill={color} stroke="#1a1d33" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
