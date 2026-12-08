import type { BandId } from "./types";

export type Band = {
  id: BandId;
  name: string;
  grades: [number, number];
  emoji: string;
  pitch: string;
  /** Solid band colour (badges, icon tiles). */
  accent: string;
  /** Soft surface tint with ink outline. */
  soft: string;
};

export const BANDS: Band[] = [
  {
    id: "explorers",
    name: "Explorers",
    grades: [5, 6],
    emoji: "🧭",
    pitch: "Animated stories, puzzles and first lines of code. Thinking like a coder before typing like one.",
    accent: "bg-sun-source text-ink-900",
    soft: "bg-sun-soft text-ink-900 border-ink-900",
  },
  {
    id: "builders",
    name: "Builders",
    grades: [7, 8],
    emoji: "🧱",
    pitch: "Real Python, problem-solving patterns and first websites, all built project by project.",
    accent: "bg-mint-source text-ink-900",
    soft: "bg-mint-soft text-ink-900 border-ink-900",
  },
  {
    id: "creators",
    name: "Creators",
    grades: [9, 10],
    emoji: "🎨",
    pitch: "Data science, machine learning and algorithms, using real datasets to make real predictions.",
    accent: "bg-coral-source text-ink-900",
    soft: "bg-coral-soft text-ink-900 border-ink-900",
  },
  {
    id: "innovators",
    name: "Innovators",
    grades: [11, 12],
    emoji: "🚀",
    pitch: "Deep learning, generative AI and AI agents, plus a portfolio capstone for college and careers.",
    accent: "bg-grape-500 text-white",
    soft: "bg-grape-soft text-ink-900 border-ink-900",
  },
];

export function getBand(id: BandId): Band {
  return BANDS.find((b) => b.id === id)!;
}

export function bandForGrade(grade: number): Band {
  return BANDS.find((b) => grade >= b.grades[0] && grade <= b.grades[1]) ?? BANDS[0];
}
