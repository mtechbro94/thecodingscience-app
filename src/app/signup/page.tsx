import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AuthCard } from "@/components/AuthCard";
import { SignupForm } from "@/components/forms";

export const metadata: Metadata = { title: "Create a free account" };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  if (await getSession()) redirect(next?.startsWith("/") && !next.startsWith("//") ? next : "/dashboard");
  return (
    <AuthCard
      title="Create a free account"
      subtitle="Parents sign up and add their children. Free lessons start right away."
      footer={<>Already have an account? <Link href={`/login${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-bold text-brand-700 hover:underline">Log in</Link></>}
    >
      <SignupForm next={next} />
    </AuthCard>
  );
}
