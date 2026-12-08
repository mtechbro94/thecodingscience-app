import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm text-slate-500 sm:grid-cols-4">
        <div>
          <p className="font-black text-slate-800">The Coding Science</p>
          <p className="mt-2">Coding, problem solving and AI for students in grades 5–12. Learn by watching, trying and building.</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/courses" className="hover:text-slate-800">All courses</Link>
          <Link href="/pricing" className="hover:text-slate-800">Pricing &amp; schools</Link>
          <Link href="/verify" className="hover:text-slate-800">Verify a certificate</Link>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/about" className="hover:text-slate-800">About us</Link>
          <Link href="/contact" className="hover:text-slate-800">Contact</Link>
          <Link href="/privacy" className="hover:text-slate-800">Privacy policy</Link>
          <Link href="/terms" className="hover:text-slate-800">Terms of use</Link>
        </div>
        <div>
          <p>Accounts are owned by a parent or guardian. We never show ads to learners or sell their data.</p>
          <p className="mt-2">© {new Date().getFullYear()} The Coding Science</p>
        </div>
      </div>
    </footer>
  );
}
