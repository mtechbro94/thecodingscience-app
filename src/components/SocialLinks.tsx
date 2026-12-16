import { ArrowUpRight, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

type IconProps = { className?: string };

// Official brand marks (Simple Icons paths), drawn in currentColor.
function LinkedInIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    </svg>
  );
}

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden className={className}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YouTubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export const SOCIALS = [
  {
    name: "YouTube",
    handle: "@aiwithmir",
    blurb: "Free AI and coding tutorials",
    href: "https://www.youtube.com/@aiwithmir",
    Icon: YouTubeIcon,
    tile: "bg-[#ff0000]",
    hover: "hover:bg-[#ff0000] hover:ring-[#ff0000]",
  },
  {
    name: "Instagram",
    handle: "@aiwithaaqib",
    blurb: "Quick AI tips and reels",
    href: "https://instagram.com/aiwithaaqib",
    Icon: InstagramIcon,
    tile: "bg-[linear-gradient(45deg,#f58529_0%,#dd2a7b_45%,#8134af_75%,#515bd4_100%)]",
    hover: "hover:bg-[linear-gradient(45deg,#f58529_0%,#dd2a7b_45%,#8134af_75%,#515bd4_100%)] hover:ring-[#dd2a7b]",
  },
  {
    name: "LinkedIn",
    handle: "Aaqib Rashid Mir",
    blurb: "Updates for parents and schools",
    href: "https://linkedin.com/in/aaqib-rashid-mir",
    Icon: LinkedInIcon,
    tile: "bg-[#0a66c2]",
    hover: "hover:bg-[#0a66c2] hover:ring-[#0a66c2]",
  },
  {
    name: "Facebook",
    handle: "The Coding Science",
    blurb: "News, events and community",
    href: "https://facebook.com/share/1HNErweGNF",
    Icon: FacebookIcon,
    tile: "bg-[#1877f2]",
    hover: "hover:bg-[#1877f2] hover:ring-[#1877f2]",
  },
  {
    name: "Website",
    handle: "thecodingscience.com",
    blurb: "Our official website",
    href: "https://thecodingscience.com",
    Icon: ({ className }: IconProps) => <Globe aria-hidden className={className} strokeWidth={2.2} />,
    tile: "bg-brand-600",
    hover: "hover:bg-brand-600 hover:ring-brand-600",
  },
] as const;

/** Round icon buttons for dark surfaces (footer). Each one fills with its brand colour on hover. */
export function SocialIconRow({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2.5", className)}>
      {SOCIALS.map(({ name, href, Icon, hover }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`The Coding Science on ${name}`}
            title={name}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun-source",
              hover,
            )}
          >
            <Icon className="h-[18px] w-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Card grid for light pages (Contact): brand-coloured tile, name, handle and a short line. */
export function SocialCards({ className }: { className?: string }) {
  return (
    <ul className={cn("grid list-none! gap-3 space-y-0! pl-0! sm:grid-cols-2", className)}>
      {SOCIALS.map(({ name, handle, blurb, href, Icon, tile }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border-2 border-ink-900 bg-white p-4 no-underline! shadow-[3px_3px_0_0_var(--color-ink-900)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--color-ink-900)]"
          >
            <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white shadow-sm", tile)}>
              <Icon className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-black text-ink-900">{name}</span>
              <span className="block truncate text-sm font-semibold text-ink-600">{handle}</span>
              <span className="block text-xs text-ink-500">{blurb}</span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-900" />
          </a>
        </li>
      ))}
    </ul>
  );
}
