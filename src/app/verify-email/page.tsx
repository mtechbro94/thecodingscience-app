import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/AuthCard";
import { ConfirmConsentForm } from "@/components/forms";

export const metadata: Metadata = { title: "Confirm parental consent", robots: { index: false } };

export default async function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <AuthCard title="Confirm parental consent">
      {token ? (
        <ConfirmConsentForm token={token} />
      ) : (
        <p className="text-ink-600">
          This link is missing its token. <Link href="/dashboard" className="font-bold text-brand-700 underline">Open your dashboard</Link> to get a new one.
        </p>
      )}
    </AuthCard>
  );
}
