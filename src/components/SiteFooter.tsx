import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { LogoMark, Squiggle } from "@/components/brand";
import { isAndroidApp } from "@/lib/platform";
import { SocialIconRow } from "@/components/SocialLinks";

const COLUMNS = [
  {
    title: "Learn",
    links: [
      { href: "/courses", label: "All courses" },
      { href: "/pricing", label: "Pricing & schools" },
      { href: "/verify", label: "Verify a certificate" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of use" },
      { href: "/delete-account", label: "Delete your account" },
    ],
  },
];

export async function SiteFooter() {
  const inApp = await isAndroidApp();
  const columns = inApp
    ? COLUMNS.map((c) => ({ ...c, links: c.links.filter((l) => l.href !== "/pricing") }))
    : COLUMNS;
  return (
    <footer className="mt-20 bg-ink-900 text-ink-100">
      <Squiggle className="h-4 w-full -translate-y-2" color="#ffc83d" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-white/20 bg-white p-1.5">
              <LogoMark className="h-full" />
            </span>
            <p className="font-display text-xl font-extrabold text-white">The Coding Science</p>
          </div>
          <p className="mt-4 max-w-sm text-sm text-ink-200">
            Coding, problem solving and AI for students in grades 5–12. Learn by watching, trying and building.
          </p>
          <p className="mt-4 flex max-w-sm items-start gap-2 text-sm text-ink-200">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint-source" />
            Accounts are owned by a parent or guardian. No ads, ever, and we never sell learners&apos; data.
          </p>
          <p className="eyebrow mt-6 text-sun-source">Follow us</p>
          <SocialIconRow className="mt-3" />
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <p className="eyebrow text-sun-source">{c.title}</p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink-100 transition hover:text-white hover:underline hover:decoration-sun-source hover:decoration-2 hover:underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-ink-300">© {new Date().getFullYear()} The Coding Science · Made in India</p>
      </div>
    </footer>
  );
}
