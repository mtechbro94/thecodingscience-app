import type { Course, Module } from "../types";

// Course outlines: structure, outcomes and lesson titles are final; lesson
// steps get authored over time (see docs/CONTENT_GUIDE.md). Lessons without
// steps show as "in production" in the app.

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function outline(modules: [string, string[]][], minutes = 12): Module[] {
  return modules.map(([title, lessons]) => ({
    title,
    lessons: lessons.map((t) => ({ slug: slugify(t), title: t, minutes })),
  }));
}

export const outlineCourses: Course[] = [
  // ---------------- Explorers (5-6) ----------------
  {
    slug: "meet-ai",
    title: "Meet AI",
    tagline: "What is artificial intelligence? Teach a computer to recognise cats, dogs and doodles.",
    band: "explorers",
    track: "Machine Learning",
    emoji: "🐱",
    hours: 3,
    outcomes: ["Explain AI in simple words", "Understand how computers learn from examples", "Spot AI in everyday life", "Think about fair and safe AI"],
    project: "Train a doodle-recogniser game",
    modules: outline([
      ["What is AI?", ["Smart machines around us", "Humans vs. computers", "Can a computer learn?"]],
      ["Learning from Examples", ["Training with pictures", "Good data, bad data", "Build a doodle classifier"]],
      ["AI & Us", ["When AI makes mistakes", "Being kind and safe online with AI"]],
    ], 8),
  },
  {
    slug: "code-your-first-game",
    title: "Code Your First Game",
    tagline: "Move characters, keep score and win, using visual blocks and then Python.",
    band: "explorers",
    track: "Coding",
    emoji: "🎮",
    hours: 4,
    outcomes: ["Use events, loops and variables", "Design simple game rules", "Translate blocks into Python"],
    project: "A catch-the-star game",
    modules: outline([
      ["Game Basics", ["Sprites and stages", "Moving with arrow keys", "Events: when this happens…"]],
      ["Scores & Rules", ["Variables keep score", "Winning and losing", "Timers and levels"]],
      ["From Blocks to Python", ["Same game, new language", "Finish and share your game"]],
    ], 10),
  },
  // ---------------- Builders (7-8) ----------------
  {
    slug: "problem-solving-patterns",
    title: "Problem-Solving Patterns",
    tagline: "Puzzles, patterns and the strategies behind Olympiad-style questions.",
    band: "builders",
    track: "Problem Solving",
    emoji: "🧩",
    hours: 8,
    outcomes: ["Break problems down and spot patterns", "Use searching and sorting strategies", "Trace and test algorithms by hand"],
    project: "Solve a set of 20 logic and coding challenges",
    modules: outline([
      ["Thinking Tools", ["Decomposition", "Pattern recognition", "Abstraction"]],
      ["Search & Sort", ["Linear vs. binary search", "Bubble and selection sort", "Which is faster?"]],
      ["Challenge Arena", ["Logic grid puzzles", "Number puzzles in Python", "Timed challenge set"]],
    ]),
  },
  {
    slug: "web-wizards",
    title: "Web Wizards",
    tagline: "Build and publish your own website with HTML, CSS and JavaScript.",
    band: "builders",
    track: "Web",
    emoji: "🌐",
    hours: 10,
    outcomes: ["Structure pages with HTML", "Style with CSS and layouts", "Add interactivity with JavaScript", "Publish a site online"],
    project: "A personal portfolio website",
    modules: outline([
      ["HTML", ["How websites work", "Tags, headings and images", "Links and lists"]],
      ["CSS", ["Colours and fonts", "Boxes and flexbox", "Making it mobile-friendly"]],
      ["JavaScript", ["Buttons that do things", "A quiz on your website", "Publish your site"]],
    ]),
  },
  // ---------------- Creators (9-10) ----------------
  {
    slug: "data-detectives",
    title: "Data Detectives",
    tagline: "Solve mysteries with data: clean it, chart it and tell its story with Python.",
    band: "creators",
    track: "Data Science",
    emoji: "🕵️",
    hours: 12,
    outcomes: ["Load and clean data with pandas", "Visualise with charts", "Answer questions with statistics", "Present findings clearly"],
    project: "Analyse cricket, weather or exam data and present a report",
    modules: outline([
      ["Data Basics", ["What is data?", "Tables with pandas", "Cleaning messy data"]],
      ["Seeing Patterns", ["Bar, line and scatter charts", "Averages and spread", "Correlation isn't causation"]],
      ["Case Files", ["Cricket stats", "Weather in J&K", "Your data story"]],
    ]),
  },
  {
    slug: "ml-made-simple",
    title: "Machine Learning Made Simple",
    tagline: "Train models that predict, classify and recommend, step by animated step.",
    band: "creators",
    track: "Machine Learning",
    emoji: "📈",
    hours: 14,
    outcomes: ["Explain supervised vs. unsupervised learning", "Train and evaluate models with scikit-learn", "Avoid overfitting", "Build a real classifier"],
    project: "A spam detector or house-price predictor",
    modules: outline([
      ["How Machines Learn", ["Features and labels", "Training vs. testing", "Your first model"]],
      ["Core Algorithms", ["Linear regression", "Decision trees", "k-Nearest neighbours", "Clustering"]],
      ["Making Models Good", ["Accuracy and confusion matrix", "Overfitting", "Project: build a classifier"]],
    ]),
  },
  {
    slug: "algorithms-and-competitive-coding",
    title: "Algorithms & Competitive Coding",
    tagline: "Data structures and algorithms for Olympiads, contests and future interviews.",
    band: "creators",
    track: "Problem Solving",
    emoji: "🏆",
    hours: 16,
    outcomes: ["Use stacks, queues, maps and trees", "Analyse time complexity (Big-O)", "Apply recursion and greedy strategies", "Solve contest problems"],
    project: "Complete a 30-problem contest ladder",
    modules: outline([
      ["Foundations", ["Big-O made visual", "Arrays and strings", "Hash maps"]],
      ["Structures", ["Stacks and queues", "Recursion", "Trees and graphs"]],
      ["Strategies", ["Greedy", "Binary search on answers", "Intro to dynamic programming"]],
    ]),
  },
  // ---------------- Innovators (11-12) ----------------
  {
    slug: "deep-learning-studio",
    title: "Deep Learning Studio",
    tagline: "Neural networks from a single neuron to image and language models.",
    band: "innovators",
    track: "Deep Learning",
    emoji: "🧠",
    hours: 16,
    outcomes: ["Explain neurons, layers and backpropagation", "Train networks with PyTorch", "Build CNNs for images", "Understand transformers"],
    project: "An image classifier for local crops or handwriting",
    modules: outline([
      ["Neural Network Basics", ["A single neuron", "Layers and activations", "How networks learn (gradient descent)"]],
      ["Vision", ["Convolutions visualised", "Train a CNN", "Transfer learning"]],
      ["Language", ["Embeddings", "Attention, animated", "Transformers in practice"]],
    ], 15),
  },
  {
    slug: "generative-ai-builder",
    title: "Generative AI Builder",
    tagline: "Prompt engineering, LLM APIs and RAG. Build apps powered by AI.",
    band: "innovators",
    track: "Generative AI",
    emoji: "✨",
    hours: 12,
    outcomes: ["Write effective prompts", "Call LLM APIs from Python", "Build retrieval-augmented generation (RAG)", "Use AI responsibly"],
    project: "A chatbot that answers questions from your school textbook",
    modules: outline([
      ["Prompting", ["How LLMs generate text", "Prompt patterns", "Structured outputs"]],
      ["Building with APIs", ["Your first API call", "Chat history and memory", "Images and multimodal"]],
      ["RAG & Responsibility", ["Embeddings and search", "Build a RAG chatbot", "Bias, hallucination and safety"]],
    ], 15),
  },
  {
    slug: "ai-capstone-portfolio",
    title: "AI Capstone & Portfolio",
    tagline: "Ship a real AI project, write it up, and get college- and career-ready.",
    band: "innovators",
    track: "Generative AI",
    emoji: "🎓",
    hours: 10,
    outcomes: ["Scope and plan a project", "Ship and deploy it", "Write a strong portfolio case study", "Present to a panel"],
    project: "A deployed AI project with a public portfolio page",
    modules: outline([
      ["Plan", ["Find a real problem", "Scope and milestones"]],
      ["Build", ["Build sprint 1", "Build sprint 2", "Testing and feedback"]],
      ["Show", ["Portfolio case study", "Demo day presentation"]],
    ], 20),
  },
];
