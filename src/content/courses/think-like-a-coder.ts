import type { Course } from "../types";

// Fully authored flagship course for grades 5-6. Every lesson has content, so
// a learner can finish it and earn a certificate end to end.
export const thinkLikeACoder: Course = {
  slug: "think-like-a-coder",
  title: "Think Like a Coder",
  tagline: "Algorithms, loops and bugs explained with robots, recipes and dance moves.",
  band: "explorers",
  track: "Problem Solving",
  emoji: "🤖",
  hours: 3,
  outcomes: [
    "Explain what an algorithm is using everyday examples",
    "Write precise step-by-step instructions",
    "Find and fix bugs in a sequence",
    "Use loops and if/else to make decisions",
    "Break big problems into small ones (decomposition)",
  ],
  project: "Plan a robot's morning routine and code it in Python",
  modules: [
    {
      title: "Algorithms Are Everywhere",
      lessons: [
        {
          slug: "what-is-an-algorithm",
          title: "What is an algorithm?",
          minutes: 8,
          steps: [
            {
              kind: "story",
              title: "Robo wants a sandwich",
              scenes: [
                {
                  caption: "Meet Robo! Robo is hungry, but Robo has never made a sandwich before.",
                  bg: "bg-gradient-to-b from-sky-200 to-sky-50",
                  actors: [
                    { emoji: "🤖", x: 30, size: 5, anim: "bounce", say: "I'm hungry!" },
                    { emoji: "🥪", x: 70, size: 3, anim: "float", delay: 0.6 },
                  ],
                },
                {
                  caption: "Robo only does EXACTLY what it's told, one step at a time.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🤖", x: 25, size: 5, anim: "wiggle" },
                    { emoji: "📜", x: 60, size: 4, anim: "pop", delay: 0.3, say: "Step 1…" },
                  ],
                },
                {
                  caption: "A list of steps that solves a problem is called an ALGORITHM.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🍞", x: 20, size: 3, anim: "slide-left" },
                    { emoji: "🧈", x: 40, size: 3, anim: "slide-left", delay: 0.3 },
                    { emoji: "🧀", x: 60, size: 3, anim: "slide-left", delay: 0.6 },
                    { emoji: "🥪", x: 80, size: 4, anim: "pop", delay: 1.1 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Algorithms in your day",
              emoji: "🧠",
              body: [
                "An algorithm is a set of clear steps, done in order, to get something done.",
                "You use algorithms all the time: brushing your teeth, following a recipe, even getting dressed!",
                "Computers can't guess what you mean. Coders write algorithms so computers know exactly what to do.",
              ],
              tip: "Order matters! Shoes before socks doesn't work very well. 🧦👟",
            },
            {
              kind: "puzzle",
              prompt: "Put the steps for brushing your teeth in the right order.",
              items: [
                "Pick up the toothbrush",
                "Put toothpaste on the brush",
                "Brush all your teeth",
                "Rinse your mouth",
                "Wash the toothbrush",
              ],
              explain: "You made an algorithm! Each step depends on the one before it.",
            },
            {
              kind: "quiz",
              question: "Which of these is an algorithm?",
              options: ["A photo of a cake", "A recipe for baking a cake", "The word 'cake'", "A cake shop"],
              answer: 1,
              explain: "A recipe is a list of steps in order. That's exactly what an algorithm is!",
            },
          ],
        },
        {
          slug: "precise-instructions",
          title: "Be precise!",
          minutes: 8,
          steps: [
            {
              kind: "story",
              title: "Robo takes things literally",
              scenes: [
                {
                  caption: "You tell Robo: \"Put the bread on the plate.\"",
                  bg: "bg-gradient-to-b from-sky-200 to-sky-50",
                  actors: [
                    { emoji: "🧒", x: 20, size: 4, say: "Bread on the plate!" },
                    { emoji: "🤖", x: 60, size: 5, anim: "pulse" },
                  ],
                },
                {
                  caption: "Robo puts the WHOLE loaf, still in the bag, on the plate. Oops!",
                  bg: "bg-gradient-to-b from-rose-100 to-rose-50",
                  actors: [
                    { emoji: "🤖", x: 35, size: 5, anim: "wiggle", say: "Done!" },
                    { emoji: "🛍️", x: 65, size: 4, anim: "bounce", delay: 0.4 },
                  ],
                },
                {
                  caption: "Better: \"Open the bag. Take out ONE slice. Put that slice on the plate.\"",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🤖", x: 30, size: 5, anim: "bounce", say: "Got it!" },
                    { emoji: "🍞", x: 65, size: 3, anim: "pop", delay: 0.5 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Computers need precise instructions",
              emoji: "🎯",
              body: [
                "People can guess what you mean. Computers can't.",
                "Good instructions say exactly WHAT to do, HOW MUCH, and in WHAT ORDER.",
                "When an instruction is unclear, the computer might do something silly, or nothing at all.",
              ],
            },
            {
              kind: "quiz",
              question: "Which instruction is the most precise for Robo?",
              options: ["Make it nice", "Walk somewhere", "Take 3 steps forward, then turn left", "Go do the thing"],
              answer: 2,
              explain: "It says exactly what to do and how much: 3 steps, then a left turn.",
            },
            {
              kind: "puzzle",
              prompt: "Order these steps so Robo can pour a glass of water.",
              items: ["Pick up an empty glass", "Hold it under the tap", "Turn the tap on", "Wait until the glass is full", "Turn the tap off"],
              explain: "Turning the tap off last keeps the kitchen dry. Precise and in order!",
            },
          ],
        },
        {
          slug: "sequences-and-bugs",
          title: "Bugs and debugging",
          minutes: 9,
          steps: [
            {
              kind: "story",
              title: "The first computer bug",
              scenes: [
                {
                  caption: "In 1947, a computer stopped working. Engineers searched for the problem…",
                  bg: "bg-gradient-to-b from-slate-300 to-slate-100",
                  actors: [
                    { emoji: "🖥️", x: 35, size: 5, anim: "pulse" },
                    { emoji: "👩‍🔬", x: 70, size: 4, anim: "walk" },
                  ],
                },
                {
                  caption: "…and found a real moth stuck inside! 🦋 They called it a \"bug\".",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🦋", x: 45, size: 4, anim: "float" },
                    { emoji: "🔍", x: 65, size: 3, anim: "wiggle", delay: 0.4 },
                  ],
                },
                {
                  caption: "Today, a bug is any mistake in a program. Fixing it is called DEBUGGING.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🐛", x: 30, size: 3, anim: "walk" },
                    { emoji: "🛠️", x: 60, size: 4, anim: "spin", delay: 0.3 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "How coders debug",
              emoji: "🔍",
              body: [
                "1. Notice something is wrong (the result isn't what you expected).",
                "2. Go through the steps one by one to find where it goes wrong.",
                "3. Fix that step and test again.",
                "Every coder makes bugs, even experts. Being good at debugging is a superpower!",
              ],
            },
            {
              kind: "quiz",
              question: "Robo's steps to plant a seed: 1) Water the soil  2) Dig a hole  3) Put the seed in  4) Cover it. What's the bug?",
              options: ["Nothing, it's perfect", "Watering should happen after planting", "Robo should dig two holes", "Step 3 is missing"],
              answer: 1,
              explain: "Watering first works poorly because the seed isn't in yet. Moving step 1 to the end fixes the bug!",
            },
            {
              kind: "puzzle",
              prompt: "Debug this! Fix the order for getting ready for school.",
              items: ["Wake up", "Brush teeth", "Put on uniform", "Pack your bag", "Walk to school"],
              explain: "Bug fixed! You stepped through the sequence and put each step in the right place.",
            },
          ],
        },
      ],
    },
    {
      title: "Loops, Choices & Patterns",
      lessons: [
        {
          slug: "loops",
          title: "Loops: do it again!",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Robo's dance party",
              scenes: [
                {
                  caption: "Robo learns a dance: clap, jump, clap, jump, clap, jump…",
                  bg: "bg-gradient-to-b from-fuchsia-200 to-fuchsia-50",
                  actors: [
                    { emoji: "🤖", x: 50, size: 5, anim: "bounce" },
                    { emoji: "👏", x: 25, size: 3, anim: "pulse", delay: 0.2 },
                    { emoji: "🎵", x: 75, size: 3, anim: "float", delay: 0.4 },
                  ],
                },
                {
                  caption: "Writing \"clap, jump\" 100 times is boring. Instead: REPEAT 100 times: clap, jump.",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [
                    { emoji: "🔁", x: 35, size: 5, anim: "spin" },
                    { emoji: "🤖", x: 65, size: 5, anim: "bounce", delay: 0.3, say: "×100!" },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Loops in Python",
              emoji: "🔁",
              body: [
                "A loop repeats steps for you. In Python, we can write a loop with `for`.",
                "`range(3)` means \"do it 3 times\". The indented lines are what gets repeated.",
              ],
              code: 'for i in range(3):\n    print("clap")\n    print("jump")',
              tip: "The spaces at the start of a line (indentation) tell Python which lines are inside the loop.",
            },
            {
              kind: "code",
              title: "Make Robo cheer",
              instructions: 'Change the code so Robo prints "Go team!" exactly 4 times. Press Run to test it.',
              starter: 'for i in range(2):\n    print("Go team!")',
              expectOutput: "Go team!\nGo team!\nGo team!\nGo team!",
              hint: "Change the number inside range( ).",
              solution: 'for i in range(4):\n    print("Go team!")',
            },
            {
              kind: "quiz",
              question: "How many times will this print \"hi\"?",
              code: 'for i in range(5):\n    print("hi")',
              options: ["1", "4", "5", "6"],
              answer: 2,
              explain: "range(5) repeats 5 times.",
            },
          ],
        },
        {
          slug: "conditions",
          title: "If this, then that",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Should Robo take an umbrella?",
              scenes: [
                {
                  caption: "Robo looks outside. IF it is raining…",
                  bg: "bg-gradient-to-b from-slate-400 to-slate-200",
                  actors: [
                    { emoji: "🌧️", x: 50, y: 55, size: 5, anim: "float" },
                    { emoji: "🤖", x: 50, size: 4, anim: "wiggle" },
                  ],
                },
                {
                  caption: "…THEN take an umbrella. ELSE wear sunglasses! 😎",
                  bg: "bg-gradient-to-b from-yellow-200 to-yellow-50",
                  actors: [
                    { emoji: "☂️", x: 30, size: 4, anim: "pop" },
                    { emoji: "🕶️", x: 70, size: 4, anim: "pop", delay: 0.5 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Decisions with if / else",
              emoji: "🔀",
              body: [
                "Programs make choices using `if` and `else`.",
                "If the condition is True, the first block runs. Otherwise, the `else` block runs.",
              ],
              code: 'raining = True\nif raining:\n    print("Take an umbrella")\nelse:\n    print("Wear sunglasses")',
            },
            {
              kind: "quiz",
              question: "What does this print?",
              code: 'score = 8\nif score > 5:\n    print("You win!")\nelse:\n    print("Try again")',
              options: ["You win!", "Try again", "Both", "Nothing"],
              answer: 0,
              explain: "8 is greater than 5, so the if-block runs.",
            },
            {
              kind: "code",
              title: "Sunny day",
              instructions: 'Change ONE word so the program prints "Wear sunglasses".',
              starter: 'raining = True\nif raining:\n    print("Take an umbrella")\nelse:\n    print("Wear sunglasses")',
              expectOutput: "Wear sunglasses",
              hint: "What's the opposite of True?",
              solution: 'raining = False\nif raining:\n    print("Take an umbrella")\nelse:\n    print("Wear sunglasses")',
            },
          ],
        },
        {
          slug: "decomposition-capstone",
          title: "Capstone: Robo's morning",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Break it down",
              emoji: "🧩",
              body: [
                "Big problems are easier when you split them into small parts. Coders call this DECOMPOSITION.",
                "\"Get ready for school\" becomes: wake up → wash → dress → eat → pack bag.",
                "Now let's use everything you learned (sequences, loops and if/else) to code Robo's morning!",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Decompose Robo's morning. Put the parts in order.",
              items: ["Wake up", "Stretch 3 times", "Check the weather", "Eat breakfast", "Leave for school"],
              explain: "Each small part is easy to code on its own. That's decomposition!",
            },
            {
              kind: "quiz",
              question: "Which tool is best for \"Stretch 3 times\"?",
              options: ["An if/else", "A loop", "A bug", "A puzzle"],
              answer: 1,
              explain: "Repeating something a set number of times is exactly what loops are for.",
            },
            {
              kind: "code",
              title: "Code Robo's morning",
              instructions:
                'Finish the program. It should print:\nWake up\nStretch\nStretch\nStretch\nTake umbrella\nLeave for school',
              starter:
                'raining = True\nprint("Wake up")\n# 1) add a loop that prints "Stretch" 3 times\n\n# 2) if raining, print "Take umbrella"\n\nprint("Leave for school")',
              expectOutput: "Wake up\nStretch\nStretch\nStretch\nTake umbrella\nLeave for school",
              hint: 'Use: for i in range(3):  and  if raining:  (remember to indent!)',
              solution:
                'raining = True\nprint("Wake up")\nfor i in range(3):\n    print("Stretch")\nif raining:\n    print("Take umbrella")\nprint("Leave for school")',
            },
          ],
        },
      ],
    },
  ],
};
