import type { Metadata } from "next";
import Link from "next/link";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "About us", description: "Why we built The Coding Science." };

export default function AboutPage() {
  return (
    <Prose title="About The Coding Science">
      <p className="text-lg">
        We believe every student in India should be able to understand and build with code and AI, not just use it.
      </p>
      <h2>How we teach</h2>
      <p>
        Every lesson is a sequence of short steps: an animated story to spark the idea, a clear explanation, quick quizzes and puzzles,
        and real Python that runs right in the browser. Learners watch, try and check, so they never sit through a long video.
      </p>
      <h2>Built for grades 5–12</h2>
      <p>
        Our four bands (Explorers, Builders, Creators and Innovators) grow with the learner, from algorithms with robots and recipes all the way
        to machine learning, deep learning and AI agents.
      </p>
      <h2>Safe by design</h2>
      <ul>
        <li>A parent or guardian owns every account and gives consent.</li>
        <li>No ads, no tracking for advertising, and we never sell data.</li>
        <li>We store only what&apos;s needed: a first name, grade and learning progress.</li>
      </ul>
      <p>
        <Link href="/courses">Explore the courses</Link> or <Link href="/contact">get in touch</Link>.
      </p>
    </Prose>
  );
}
