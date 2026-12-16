import type { Course } from "../types";

export const aiCapstonePortfolio: Course = {
  slug: "ai-capstone-portfolio",
  title: "AI Capstone & Portfolio",
  tagline: "Ship a real AI project, write it up, and get college- and career-ready.",
  band: "innovators",
  track: "Generative AI",
  emoji: "🎓",
  hours: 10,
  outcomes: ["Scope and plan a project", "Ship and deploy it", "Write a strong portfolio case study", "Present to a panel"],
  project: "A deployed AI project with a public portfolio page",
  modules: [
    {
      title: "Plan",
      lessons: [
        {
          slug: "find-a-real-problem",
          title: "Find a real problem",
          minutes: 20,
          steps: [
            {
              kind: "story",
              title: "Problems are everywhere",
              scenes: [
                {
                  caption: "Your aunt's shop loses track of stock. Your school's notice board is always out of date. Farmers nearby can't spot leaf disease early.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🏪", x: 20, size: 4, anim: "pop" },
                    { emoji: "📌", x: 50, size: 4, anim: "pop", delay: 0.3 },
                    { emoji: "🌾", x: 80, size: 4, anim: "pop", delay: 0.6 },
                  ],
                },
                {
                  caption: "The best capstones solve a real problem for real people you can talk to.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [{ emoji: "💡", x: 45, size: 6, anim: "bounce" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Choosing well",
              emoji: "🎯",
              body: [
                "Start from people, not technology: who has the problem, how often, and what do they do today?",
                "Talk to 3–5 potential users before building. Ask about their last experience of the problem.",
                "Ask: does AI actually help here, or would a simple spreadsheet do? Good engineers pick the simplest tool that works.",
                "Check you can get the data you need, legally and with permission.",
              ],
            },
            {
              kind: "quiz",
              question: "Which is the strongest capstone idea?",
              options: [
                "\"An AI that does everything\"",
                "\"A chatbot that answers questions from our school's Class 10 science textbook, tested with real classmates\"",
                "\"Something with AI because it's cool\"",
                "\"A copy of a famous app\"",
              ],
              answer: 1,
              explain: "It's specific, has real users, uses data you can access, and can be tested.",
            },
            {
              kind: "code",
              title: "Score your ideas",
              instructions: "Score each idea (impact + feasibility + data access, each 1–5) and print the best.\nExpected output:\nTextbook Q&A bot (13)",
              starter: 'ideas = {\n    "Textbook Q&A bot": (4, 5, 4),\n    "Crop disease detector": (5, 3, 2),\n    "Shop stock predictor": (3, 4, 3),\n}\n',
              expectOutput: "Textbook Q&A bot (13)",
              solution: 'ideas = {\n    "Textbook Q&A bot": (4, 5, 4),\n    "Crop disease detector": (5, 3, 2),\n    "Shop stock predictor": (3, 4, 3),\n}\nbest = max(ideas, key=lambda k: sum(ideas[k]))\nprint(f"{best} ({sum(ideas[best])})")',
            },
          ],
        },
        {
          slug: "scope-and-milestones",
          title: "Scope and milestones",
          minutes: 20,
          steps: [
            {
              kind: "explain",
              title: "Start small: the MVP",
              emoji: "📦",
              body: [
                "An MVP (minimum viable product) is the smallest version that solves the core problem for one user.",
                "Write: one sentence on what it does, must-have features (3 max), nice-to-haves (later), and what's out of scope.",
                "Set milestones with dates: plan → sprint 1 → sprint 2 → testing → write-up → demo.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Order the capstone milestones:",
              items: ["Problem interviews and plan", "Sprint 1: working core feature", "Sprint 2: improve and deploy", "User testing and fixes", "Case study and demo day"],
              explain: "Each milestone produces something you can show. That keeps the project on track.",
            },
            {
              kind: "code",
              title: "Plan the weeks",
              instructions: "Print a week-by-week plan from the milestone list.\nExpected output:\nWeek 1: Plan\nWeek 2: Sprint 1\nWeek 3: Sprint 2\nWeek 4: Testing\nWeek 5: Demo",
              starter: 'milestones = ["Plan", "Sprint 1", "Sprint 2", "Testing", "Demo"]\n',
              expectOutput: "Week 1: Plan\nWeek 2: Sprint 1\nWeek 3: Sprint 2\nWeek 4: Testing\nWeek 5: Demo",
              solution: 'milestones = ["Plan", "Sprint 1", "Sprint 2", "Testing", "Demo"]\nfor week, m in enumerate(milestones, 1):\n    print(f"Week {week}: {m}")',
            },
            {
              kind: "quiz",
              question: "Halfway through, you have an exciting new feature idea. What should you do?",
              options: ["Build it immediately", "Add it to the nice-to-have list and finish the MVP first", "Restart the project", "Drop the MVP"],
              answer: 1,
              explain: "Scope creep is the top reason projects don't ship. Finish, then extend.",
            },
          ],
        },
      ],
    },
    {
      title: "Build",
      lessons: [
        {
          slug: "build-sprint-1",
          title: "Build sprint 1",
          minutes: 20,
          steps: [
            {
              kind: "explain",
              title: "Make the core work",
              emoji: "🛠️",
              body: [
                "Goal of sprint 1: the core feature works end to end, even if it's ugly.",
                "Build in thin slices: input → processing (AI) → output, then improve each part.",
                "Use version control (git) and commit small, working steps with clear messages.",
                "Keep a dev log: what you did, what broke, what you learned. It becomes your case study later.",
              ],
            },
            {
              kind: "code",
              title: "Thin slice",
              instructions: "Wire up a minimal pipeline: clean the input, answer it with the stub, then format the output.\nExpected output:\nQ: what is ph\nA: (stub) I will answer: what is ph",
              starter: 'def clean(q):\n    return q.strip().lower().rstrip("?")\n\ndef answer(q):\n    return f"(stub) I will answer: {q}"\n\nraw = "  What is pH?  "\n',
              expectOutput: "Q: what is ph\nA: (stub) I will answer: what is ph",
              solution: 'def clean(q):\n    return q.strip().lower().rstrip("?")\n\ndef answer(q):\n    return f"(stub) I will answer: {q}"\n\nraw = "  What is pH?  "\nq = clean(raw)\nprint("Q:", q)\nprint("A:", answer(q))',
            },
            {
              kind: "quiz",
              question: "Why build a 'stub' answer before connecting the real AI?",
              options: ["Stubs are smarter", "You can test the whole pipeline early and swap in the real model later", "AI is never needed", "It looks nicer"],
              answer: 1,
              explain: "Working end to end early reveals integration problems while they're cheap to fix.",
            },
          ],
        },
        {
          slug: "build-sprint-2",
          title: "Build sprint 2",
          minutes: 20,
          steps: [
            {
              kind: "explain",
              title: "Improve and deploy",
              emoji: "🚀",
              body: [
                "Replace stubs with the real model or data. Handle errors kindly (no crashes, helpful messages).",
                "Deploy so others can use it: a free host for web apps, or a shareable notebook for data projects. Keep keys in environment variables.",
                "Add basic logging and a feedback button so you learn from real use.",
              ],
            },
            {
              kind: "code",
              title: "Graceful errors",
              instructions: "Wrap the model call so failures return a friendly message instead of crashing.\nExpected output:\nAcids have pH below 7.\nSorry, I couldn't answer that right now. Please try again.",
              starter:
                'def model(q):\n    if q == "":\n        raise ValueError("empty question")\n    return "Acids have pH below 7."\n\ndef safe_answer(q):\n    pass\n\nprint(safe_answer("is lemon acidic"))\nprint(safe_answer(""))',
              expectOutput: "Acids have pH below 7.\nSorry, I couldn't answer that right now. Please try again.",
              solution:
                'def model(q):\n    if q == "":\n        raise ValueError("empty question")\n    return "Acids have pH below 7."\n\ndef safe_answer(q):\n    try:\n        return model(q)\n    except Exception:\n        return "Sorry, I couldn\'t answer that right now. Please try again."\n\nprint(safe_answer("is lemon acidic"))\nprint(safe_answer(""))',
            },
            {
              kind: "quiz",
              question: "Before sharing your deployed app link publicly, what must you check?",
              options: ["That the API key isn't exposed in the code or browser", "That it has a dark mode", "That it uses the newest model", "Nothing"],
              answer: 0,
              explain: "An exposed key can be abused and cost real money. Security first.",
            },
          ],
        },
        {
          slug: "testing-and-feedback",
          title: "Testing and feedback",
          minutes: 20,
          steps: [
            {
              kind: "explain",
              title: "Test with real people",
              emoji: "🧪",
              body: [
                "Write an eval set: 20+ real questions or inputs with expected results. Track your score after each change.",
                "Run user tests: watch 3–5 people use it without helping. Note where they get stuck.",
                "Ask open questions: \"What did you expect to happen?\" beats \"Did you like it?\"",
              ],
            },
            {
              kind: "code",
              title: "Measure improvement",
              instructions: "Compare eval scores before and after your fixes, and print the change in percentage points.\nExpected output:\nBefore: 60%\nAfter: 85%\nChange: +25 points",
              starter: "before = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0]\nafter  = [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1]\n",
              expectOutput: "Before: 60%\nAfter: 85%\nChange: +25 points",
              solution: 'before = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0]\nafter  = [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1]\nb = round(sum(before) / len(before) * 100)\na = round(sum(after) / len(after) * 100)\nprint(f"Before: {b}%")\nprint(f"After: {a}%")\nprint(f"Change: +{a - b} points")',
            },
            {
              kind: "puzzle",
              prompt: "Order a user test session:",
              items: ["Explain the goal, not how to use the app", "Give the user a realistic task", "Watch silently and take notes", "Ask what they expected and what confused them", "Turn notes into fixes"],
              explain: "Observing beats asking. Users often can't explain problems they quietly work around.",
            },
          ],
        },
      ],
    },
    {
      title: "Show",
      lessons: [
        {
          slug: "portfolio-case-study",
          title: "Portfolio case study",
          minutes: 20,
          steps: [
            {
              kind: "explain",
              title: "Tell the story of your project",
              emoji: "📝",
              body: [
                "A case study shows how you think, not just what you built.",
                "Sections: Problem → Users → Approach → Key decisions and trade-offs → Results (with numbers) → What I'd do next.",
                "Include visuals: screenshots, a diagram of your pipeline, a chart of your eval scores. Be honest about limits.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Order the case-study sections:",
              items: ["The problem and who has it", "Your approach and why", "Key trade-offs you made", "Results with evidence", "Limitations and next steps"],
              explain: "Colleges and employers look for clear reasoning and honest evaluation.",
            },
            {
              kind: "code",
              title: "Results line",
              instructions: "Write the results sentence with an f-string.\nExpected output:\nTested with 12 classmates; answer accuracy rose from 60% to 85% after adding citations.",
              starter: "users = 12\nbefore = 60\nafter = 85\n",
              expectOutput: "Tested with 12 classmates; answer accuracy rose from 60% to 85% after adding citations.",
              solution: 'users = 12\nbefore = 60\nafter = 85\nprint(f"Tested with {users} classmates; answer accuracy rose from {before}% to {after}% after adding citations.")',
            },
            {
              kind: "quiz",
              question: "Which results statement is strongest?",
              options: ["\"It works great!\"", "\"Accuracy rose from 60% to 85% on a 20-question eval; 4 of 5 testers finished the task unaided.\"", "\"Everyone loved it.\"", "\"It uses AI.\""],
              answer: 1,
              explain: "Specific, measured evidence is far more convincing than adjectives.",
            },
          ],
        },
        {
          slug: "demo-day-presentation",
          title: "Demo day presentation",
          minutes: 20,
          steps: [
            {
              kind: "explain",
              title: "A 5-minute demo",
              emoji: "🎤",
              body: [
                "Hook (30 s): the problem, told through one real user's story.",
                "Live demo (2 min): show the main flow working. Have a recorded backup in case the internet fails!",
                "Evidence (1 min): your eval and user-test results.",
                "Reflection (1 min): what you learned and what's next. Then questions.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Order your demo:",
              items: ["Hook with a real user's problem", "Show the live demo", "Share your evidence", "Reflect and say what's next", "Take questions"],
              explain: "Story → proof → reflection keeps a panel engaged.",
            },
            {
              kind: "quiz",
              question: "A judge asks a question you can't answer. Best response?",
              options: ["Make something up", "\"Good question. I haven't tested that yet; here's how I'd find out.\"", "Ignore it", "Change the subject"],
              answer: 1,
              explain: "Honesty plus a plan shows maturity, which is exactly what panels look for.",
            },
            {
              kind: "explain",
              title: "Capstone complete!",
              emoji: "🎓",
              body: [
                "You found a real problem, scoped it, built and deployed it, tested it with users, and told its story.",
                "Put your case study, code and demo video on your portfolio page. It's ready for college applications, competitions and internships.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
