import type { Course } from "../types";

export const pythonQuest: Course = {
  slug: "python-quest",
  title: "Python Quest",
  tagline: "Learn real Python by building games, quizzes and chatbots.",
  band: "builders",
  track: "Coding",
  emoji: "🐍",
  hours: 12,
  outcomes: [
    "Write Python programs with variables, loops and functions",
    "Work with lists and dictionaries",
    "Debug errors with confidence",
    "Build a text adventure game from scratch",
  ],
  project: "A text-adventure game with inventory and multiple endings",
  modules: [
    {
      title: "Hello, Python",
      lessons: [
        {
          slug: "hello-python",
          title: "Your first program",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Talking to computers",
              scenes: [
                {
                  caption: "Computers speak in 1s and 0s. That's hard for humans!",
                  bg: "bg-gradient-to-b from-slate-300 to-slate-100",
                  actors: [
                    { emoji: "💻", x: 40, size: 5, anim: "pulse", say: "01001000 01101001" },
                    { emoji: "😵", x: 75, size: 4, anim: "wiggle", delay: 0.4 },
                  ],
                },
                {
                  caption: "Python is a language that's easy for humans AND computers understand it.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🐍", x: 35, size: 5, anim: "walk" },
                    { emoji: "🤝", x: 65, size: 4, anim: "pop", delay: 0.6 },
                  ],
                },
                {
                  caption: "Python powers YouTube, Instagram, NASA… and most of AI!",
                  bg: "bg-gradient-to-b from-sky-200 to-sky-50",
                  actors: [
                    { emoji: "🚀", x: 25, size: 4, anim: "float" },
                    { emoji: "🤖", x: 50, size: 4, anim: "bounce", delay: 0.3 },
                    { emoji: "📊", x: 75, size: 4, anim: "pop", delay: 0.6 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "print() shows a message",
              emoji: "🖨️",
              body: [
                "`print()` tells Python to show something on the screen.",
                "Text goes inside quotes. That's called a string.",
              ],
              code: 'print("Hello, world!")\nprint("I am learning Python")',
            },
            {
              kind: "code",
              title: "Say hello",
              instructions: 'Make the program print exactly: Hello, Python!',
              starter: 'print("")',
              expectOutput: "Hello, Python!",
              hint: "Put the text between the quotes.",
              solution: 'print("Hello, Python!")',
            },
            {
              kind: "explain",
              title: "Variables are labelled boxes",
              emoji: "📦",
              body: [
                "A variable stores a value with a name, so you can use it later.",
                "You can join strings with `+`, or print several things separated by commas.",
              ],
              code: 'name = "Aisha"\nage = 13\nprint("Hi", name)\nprint(name, "is", age)',
            },
            {
              kind: "quiz",
              question: "What does this print?",
              code: 'fruit = "mango"\nprint("I love", fruit)',
              options: ["I love fruit", "I love mango", "fruit", "Error"],
              answer: 1,
              explain: "fruit is a variable holding \"mango\", so Python prints its value.",
            },
            {
              kind: "code",
              title: "Your profile card",
              instructions: 'Set the variables so the program prints:\nName: Zara\nGrade: 8',
              starter: 'name = ""\ngrade = 0\nprint("Name:", name)\nprint("Grade:", grade)',
              expectOutput: "Name: Zara\nGrade: 8",
              solution: 'name = "Zara"\ngrade = 8\nprint("Name:", name)\nprint("Grade:", grade)',
            },
          ],
        },
        { slug: "numbers-and-math", title: "Numbers & math", minutes: 10 },
        { slug: "strings", title: "Playing with strings", minutes: 10 },
      ],
    },
    {
      title: "Making Decisions & Repeating",
      lessons: [
        { slug: "if-elif-else", title: "if, elif, else", minutes: 12 },
        { slug: "while-loops", title: "While loops & guessing game", minutes: 12 },
        { slug: "for-loops", title: "For loops & patterns", minutes: 12 },
      ],
    },
    {
      title: "Functions, Lists & Dictionaries",
      lessons: [
        { slug: "functions", title: "Functions: reusable magic", minutes: 12 },
        { slug: "lists", title: "Lists: many things in one", minutes: 12 },
        { slug: "dictionaries", title: "Dictionaries: look-up tables", minutes: 12 },
      ],
    },
    {
      title: "Project: Text Adventure",
      lessons: [
        { slug: "adventure-design", title: "Design your world", minutes: 10 },
        { slug: "adventure-build", title: "Build rooms & inventory", minutes: 20 },
        { slug: "adventure-polish", title: "Endings, testing & sharing", minutes: 15 },
      ],
    },
  ],
};
