import type { Metadata } from "next";
import Link from "next/link";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <Prose title="Privacy policy" updated="15 December 2026">
      <p>
        The Coding Science serves students in grades 5 to 12, most of whom are under 18. This policy explains what we collect and why. It is written to
        meet India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act) and the US Children&apos;s Online Privacy Protection Act (COPPA).
      </p>
      <h2>Who owns the account</h2>
      <p>
        Accounts are created and owned by a parent or legal guardian, who gives consent at sign-up and then confirms it from a link we email to
        them. Until the parent confirms, we save no lesson progress or certificates, and accounts that are never confirmed are deleted automatically
        after 7 days. Children cannot create accounts on their own.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li><strong>Parent:</strong> name, email address, a securely hashed password, and the date consent was given.</li>
        <li><strong>Learner:</strong> first name, grade and an emoji avatar. We do not ask for a child&apos;s email, phone, photo or school.</li>
        <li><strong>Learning data:</strong> lessons completed, scores and certificates earned.</li>
        <li><strong>Payments:</strong> plan, amount and status. Card and UPI details are handled by Razorpay and never reach our servers.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To run the courses, save progress and issue certificates.</li>
        <li>To send account emails such as password resets and receipts.</li>
      </ul>
      <p>
        We do <strong>not</strong> show advertising, profile children for marketing, track them across other sites, or sell or rent any personal data.
      </p>
      <h2>Certificates</h2>
      <p>
        Certificates show the learner&apos;s name, course and date, and can be viewed by anyone who has the certificate ID. This lets schools and colleges
        verify them. Certificate pages are hidden from search engines.
      </p>
      <h2>Service providers</h2>
      <p>We use trusted processors only to run the service: hosting, database, email delivery and Razorpay for payments.</p>
      <h2>Your rights</h2>
      <p>
        A parent can access, correct or delete their own and their children&apos;s data, or withdraw consent, at any time by{" "}
        <Link href="/contact">contacting us</Link> from the account email. A parent can also delete the account instantly from the{" "}
        <Link href="/delete-account">Delete your account</Link> page, on the website or in the Android app. Deleting an account removes the parent
        account and all learner profiles, progress and certificates.
      </p>
      <h2>Security and retention</h2>
      <p>
        Passwords are hashed with bcrypt, sessions use signed, HTTP-only cookies, and all traffic is encrypted. We keep data while the account is active.
        Self-service deletion is immediate; emailed deletion requests are completed within 30 days. When an account is deleted we keep its payment records
        (plan, amount, date and payment reference) only for tax and accounting law, with the link to the person removed. Razorpay may also keep its
        own transaction records as required by law.
      </p>
    </Prose>
  );
}
