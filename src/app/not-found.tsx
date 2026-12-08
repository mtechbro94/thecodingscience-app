import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="anim-wiggle inline-block text-7xl">🤖</div>
      <h1 className="mt-6 text-3xl font-black text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-600">Robo looked everywhere but couldn&apos;t find this page. It may have moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/courses" className="btn-ghost">Browse courses</Link>
      </div>
    </div>
  );
}
