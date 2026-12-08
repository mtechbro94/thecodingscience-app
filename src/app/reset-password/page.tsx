import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/AuthCard";
import { ResetPasswordForm } from "@/components/forms";

export const metadata: Metadata = { title: "Set a new password", robots: { index: false } };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <AuthCard title="Set a new password">
      {token ? (
        <ResetPasswordForm token={token} />
      ) : (
        <p className="text-slate-600">
          This link is missing its token. <Link href="/forgot-password" className="font-bold text-brand-700 underline">Request a new reset link</Link>.
        </p>
      )}
    </AuthCard>
  );
}
