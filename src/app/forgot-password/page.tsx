import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/AuthCard";
import { ForgotPasswordForm } from "@/components/forms";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Forgot your password?"
      subtitle="Enter the parent account email and we'll send a reset link."
      footer={<Link href="/login" className="font-bold text-brand-700 hover:underline">← Back to log in</Link>}
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
