import type { Metadata } from "next";

export const metadata: Metadata = { title: "You're offline", robots: { index: false } };

// Pre-cached by the service worker and shown when there is no connection.
export const dynamic = "force-static";

export default function OfflinePage() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <p className="text-6xl">📡</p>
      <h1 className="mt-4 text-3xl font-extrabold text-ink-900">You&apos;re offline</h1>
      <p className="mt-3 text-lg text-ink-600">Lessons need an internet connection. Check your Wi-Fi or mobile data, then try again.</p>
      {/* A full reload (not client-side navigation) is what retries the network. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className="btn-primary mt-8">Try again</a>
    </div>
  );
}
