import type { Metadata } from "next";
import { Prose } from "@/components/Prose";
import { SocialCards } from "@/components/SocialLinks";

export const metadata: Metadata = { title: "Contact", description: "Contact The Coding Science for support or school partnerships." };

const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@thecodingscience.com";

export default function ContactPage() {
  return (
    <Prose title="Contact us">
      <p>We usually reply within one working day.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card p-6">
          <p className="text-3xl">💬</p>
          <p className="mt-2 font-black text-ink-900">Parents &amp; learners</p>
          <p className="text-sm">Account help, payments, certificates.</p>
          <a href={`mailto:${EMAIL}?subject=Support`} className="mt-3 inline-block">{EMAIL}</a>
        </div>
        <div className="card p-6">
          <p className="text-3xl">🏫</p>
          <p className="mt-2 font-black text-ink-900">Schools &amp; institutions</p>
          <p className="text-sm">Classroom licences, teacher dashboards and bulk accounts.</p>
          <a href={`mailto:${EMAIL}?subject=School%20partnership`} className="mt-3 inline-block">Email our school team</a>
        </div>
      </div>
      <h2>Follow us</h2>
      <p>Free tutorials, AI tips and news about new courses.</p>
      <SocialCards />
      <p className="text-sm text-ink-500">For data or privacy requests (access, correction, deletion), write to us from the parent account email.</p>
    </Prose>
  );
}
