// ---- Curriculum content model -------------------------------------------
// Courses are authored as typed data. Every lesson is a sequence of short,
// interactive "steps" so kids learn by watching, trying and checking.

export type BandId = "explorers" | "builders" | "creators" | "innovators";

export type Anim =
  | "bounce"
  | "float"
  | "pop"
  | "slide-left"
  | "slide-right"
  | "spin"
  | "walk"
  | "wiggle"
  | "pulse";

/** A character or prop placed on an animated story stage. */
export type Actor = {
  emoji: string;
  /** Horizontal position on the stage, 0-100 (%). */
  x?: number;
  /** Vertical position from the bottom, 0-100 (%). */
  y?: number;
  /** Size in rem. */
  size?: number;
  anim?: Anim;
  /** Animation delay in seconds (for choreography). */
  delay?: number;
  /** Optional speech bubble. */
  say?: string;
};

export type Scene = {
  caption: string;
  actors: Actor[];
  /** Tailwind background classes for the stage. */
  bg?: string;
};

export type Step =
  | { kind: "story"; title: string; scenes: Scene[] }
  | { kind: "explain"; title: string; emoji?: string; body: string[]; code?: string; tip?: string }
  | { kind: "quiz"; question: string; code?: string; options: string[]; answer: number; explain: string }
  | { kind: "puzzle"; prompt: string; items: string[]; explain: string }
  | {
      kind: "code";
      title: string;
      instructions: string;
      starter: string;
      /** If set, the learner's printed output must match this (trimmed). */
      expectOutput?: string;
      hint?: string;
      solution?: string;
    };

export type Lesson = {
  slug: string;
  title: string;
  minutes: number;
  /** Lessons without steps are listed in the outline as "in production". */
  steps?: Step[];
};

export type Module = { title: string; lessons: Lesson[] };

export type Course = {
  slug: string;
  title: string;
  tagline: string;
  band: BandId;
  track: Track;
  emoji: string;
  hours: number;
  outcomes: string[];
  project: string;
  modules: Module[];
};

export type Track =
  | "Problem Solving"
  | "Coding"
  | "Web"
  | "Data Science"
  | "Machine Learning"
  | "Deep Learning"
  | "Generative AI"
  | "Agentic AI";
