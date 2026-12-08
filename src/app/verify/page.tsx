import type { Metadata } from "next";
import { VerifyForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Verify a certificate",
  description: "Check that a The Coding Science certificate is genuine using its certificate ID.",
};

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <div className="text-6xl">🔎</div>
      <h1 className="mt-4 text-3xl font-black text-slate-900">Verify a certificate</h1>
      <p className="mt-2 text-slate-600">
        Enter the certificate ID printed at the bottom of the certificate, for example <span className="font-mono font-bold">TCS-ABCD-EFGH</span>.
      </p>
      <div className="card mt-8 p-6 text-left">
        <VerifyForm initial={code ?? ""} />
      </div>
    </div>
  );
}
