import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

export async function SiteHeader() {
  const user = await getCurrentUser();
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-black text-brand-700">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">{"</>"}</span>
          <span className="hidden sm:inline">The Coding Science</span>
        </Link>
        <nav className="ml-2 flex items-center gap-1 text-sm font-bold text-slate-600">
          <Link href="/courses" className="rounded-lg px-3 py-2 hover:bg-slate-100">Courses</Link>
          <Link href="/pricing" className="rounded-lg px-3 py-2 hover:bg-slate-100">Pricing</Link>
          <Link href="/verify" className="hidden rounded-lg px-3 py-2 hover:bg-slate-100 sm:block">Verify</Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <>
              <Link href="/dashboard" className="btn-ghost !px-3 !py-2 text-sm">
                <span>{user.learner?.avatar ?? "👤"}</span>
                <span className="max-w-24 truncate">{user.learner?.name ?? user.parent.name}</span>
              </Link>
              <form action="/api/auth/logout" method="post">
                <button className="rounded-lg px-3 py-2 text-sm font-bold text-slate-500 hover:bg-slate-100">Log out</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100">Log in</Link>
              <Link href="/signup" className="btn-primary !px-4 !py-2 text-sm">Start free</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
