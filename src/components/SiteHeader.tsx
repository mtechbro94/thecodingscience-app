import Link from "next/link";
import { LogOut } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { isAndroidApp } from "@/lib/platform";
import { LogoMark, Wordmark } from "@/components/brand";

const NAV = [
  { href: "/courses", label: "Courses" },
  { href: "/pricing", label: "Pricing" },
  { href: "/verify", label: "Verify", hideOnMobile: true },
];

export async function SiteHeader() {
  const [user, inApp] = await Promise.all([getCurrentUser(), isAndroidApp()]);
  const nav = inApp ? NAV.filter((n) => n.href !== "/pricing") : NAV;
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink-900 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="The Coding Science home">
          <LogoMark priority className="h-11 transition group-hover:-rotate-6" />
          <Wordmark priority className="hidden h-[22px] sm:block" />
        </Link>
        <nav className="ml-2 flex items-center gap-1 text-sm font-extrabold text-ink-700">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-xl px-3 py-2 transition hover:bg-sun-soft hover:text-ink-900 ${n.hideOnMobile ? "hidden sm:block" : ""}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <>
              <Link href="/dashboard" className="btn-ghost !rounded-full !py-1.5 !pl-1.5 !pr-4 text-sm">
                <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink-900 bg-sun-soft text-lg">
                  {user.learner?.avatar ?? "👤"}
                </span>
                <span className="max-w-24 truncate">{user.learner?.name ?? user.parent.name}</span>
              </Link>
              <form action="/api/auth/logout" method="post">
                <button className="grid h-10 w-10 place-items-center rounded-xl text-ink-500 transition hover:bg-ink-50 hover:text-ink-900" aria-label="Log out" title="Log out">
                  <LogOut className="h-5 w-5" />
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden rounded-xl px-3 py-2 text-sm font-extrabold text-ink-700 hover:bg-ink-50 sm:block">Log in</Link>
              <Link href="/signup" className="btn-primary !px-4 !py-2 text-sm">Start free</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
