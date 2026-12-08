import type { Metadata } from "next";
import Link from "next/link";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <Prose title="Terms of use" updated="8 December 2026">
      <h2>Accounts</h2>
      <p>
        You must be 18 or older and the parent or legal guardian of every learner you add. You are responsible for keeping your password safe and for
        activity on your account.
      </p>
      <h2>Passes and payments</h2>
      <ul>
        <li>The first module of every course is free.</li>
        <li>Passes are one-time payments that unlock all lessons for the stated number of days. They do not renew automatically.</li>
        <li>Buying another pass while one is active adds the new days on top.</li>
        <li>If something goes wrong with a payment, <Link href="/contact">contact us</Link> within 7 days and we&apos;ll make it right.</li>
      </ul>
      <h2>Acceptable use</h2>
      <p>Don&apos;t share accounts outside your family, copy or resell course content, or try to disrupt the service.</p>
      <h2>Certificates</h2>
      <p>Certificates confirm that a learner completed every lesson of a course on our platform. We may revoke certificates obtained by misuse.</p>
      <h2>Content</h2>
      <p>
        Course content belongs to The Coding Science. Code that learners write is their own. Lessons marked &quot;in production&quot; are not yet available.
      </p>
      <h2>Changes</h2>
      <p>We may update these terms and will email account holders about significant changes.</p>
    </Prose>
  );
}
