export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <span className="anim-bounce text-5xl">🤖</span>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
