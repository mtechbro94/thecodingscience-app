import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { Prose } from "@/components/Prose";
import { DeleteAccountForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "How to permanently delete a The Coding Science account and all learner data.",
};

const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@thecodingscience.com";

// Public page: Google Play requires a web link where users can request account deletion.
export default async function DeleteAccountPage() {
  const user = await getCurrentUser();
  return (
    <Prose title="Delete your account">
      <p>
        A parent or guardian can permanently delete their The Coding Science account at any time, from the website or the Android app.
      </p>
      <h2>What gets deleted</h2>
      <ul>
        <li>The parent account (name, email and password)</li>
        <li>Every learner profile on the account (names, grades, avatars)</li>
        <li>All lesson progress and quiz scores</li>
        <li>All certificates. Their verification links stop working.</li>
        </ul>
      <h2>What we keep</h2>
      <p>
        If you bought a pass, we keep the payment record (plan, amount, date and payment reference) because tax and accounting law requires it.
        It is anonymised: your name, email and learners are removed from it. Razorpay may also keep its own transaction records.
      </p>
      <p>Deletion happens immediately and cannot be undone. Any remaining pass time is lost.</p>

      <h2>Delete now</h2>
      {user ? (
        <div className="not-prose card space-y-3 p-6">
          <p className="text-sm text-ink-600">
            Signed in as <strong>{user.parent.email}</strong>.
          </p>
          <DeleteAccountForm />
        </div>
      ) : (
        <p>
          <Link href="/login?next=/delete-account">Log in</Link> with the parent account, then return to this page to delete it.
        </p>
      )}

      <h2>Can&apos;t log in?</h2>
      <p>
        Email <a href={`mailto:${contact}?subject=Delete%20my%20account`}>{contact}</a> from the address on the account with the subject
        &quot;Delete my account&quot;. We delete the account and all its data within 30 days.
      </p>
    </Prose>
  );
}
