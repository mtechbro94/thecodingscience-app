import type { BandId } from "./types";

export type Band = {
  id: BandId;
  name: string;
  grades: [number, number];
  emoji: string;
  pitch: string;
  /** Tailwind classes for the band's accent. */
  accent: string;
  soft: string;
};

export const BANDS: Band[] = [
  {
    id: "explorers",
    name: "Explorers",
    grades: [5, 6],
    emoji: "🧭",
    pitch: "Animated stories, puzzles and first lines of code. Thinking like a coder before typing like one.",
    accent: "bg-amber-500 text-white",
    soft: "bg-amber-50 text-amber-900 border-amber-200",
  },
  {
    id: "builders",
    name: "Builders",
    grades: [7, 8],
    emoji: "🧱",
    pitch: "Real Python, problem-solving patterns and first websites, all built project by project.",
    accent: "bg-emerald-600 text-white",
    soft: "bg-emerald-50 text-emerald-900 border-emerald-200",
  },
  {
    id: "creators",
    name: "Creators",
    grades: [9, 10],
    emoji: "🎨",
    pitch: "Data science, machine learning and algorithms, using real datasets to make real predictions.",
    accent: "bg-sky-600 text-white",
    soft: "bg-sky-50 text-sky-900 border-sky-200",
  },
  {
    id: "innovators",
    name: "Innovators",
    grades: [11, 12],
    emoji: "🚀",
    pitch: "Deep learning, generative AI and AI agents, plus a portfolio capstone for college and careers.",
    accent: "bg-violet-600 text-white",
    soft: "bg-violet-50 text-violet-900 border-violet-200",
  },
];

export function getBand(id: BandId): Band {
  return BANDS.find((b) => b.id === id)!;
}

export function bandForGrade(grade: number): Band {
  return BANDS.find((b) => grade >= b.grades[0] && grade <= b.grades[1]) ?? BANDS[0];
}
