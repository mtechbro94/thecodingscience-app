import type { Course } from "../types";

export const meetAi: Course = {
  slug: "meet-ai",
  title: "Meet AI",
  tagline: "What is artificial intelligence? Teach a computer to recognise cats, dogs and doodles.",
  band: "explorers",
  track: "Machine Learning",
  emoji: "🐱",
  hours: 3,
  outcomes: ["Explain AI in simple words", "Understand how computers learn from examples", "Spot AI in everyday life", "Think about fair and safe AI"],
  project: "Train a doodle-recogniser game",
  modules: [
    {
      title: "What is AI?",
      lessons: [
        {
          slug: "smart-machines-around-us",
          title: "Smart machines around us",
          minutes: 8,
          steps: [
            {
              kind: "story",
              title: "A day full of AI",
              scenes: [
                {
                  caption: "Riya says \"Hey, play my favourite song!\" and the speaker plays it.",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "👧", x: 25, size: 4, anim: "bounce", say: "Play my song!" },
                    { emoji: "🔊", x: 65, size: 4, anim: "pulse", delay: 0.4 },
                    { emoji: "🎵", x: 80, y: 50, size: 3, anim: "float", delay: 0.8 },
                  ],
                },
                {
                  caption: "Her dad's phone unlocks when it sees his face.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "👨", x: 30, size: 4, anim: "wiggle" },
                    { emoji: "📱", x: 60, size: 4, anim: "pop", delay: 0.4, say: "Unlocked!" },
                  ],
                },
                {
                  caption: "The maps app finds the fastest way to school, avoiding traffic.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🗺️", x: 30, size: 4, anim: "float" },
                    { emoji: "🚗", x: 55, size: 4, anim: "walk", delay: 0.3 },
                    { emoji: "🏫", x: 82, size: 4, anim: "pop", delay: 0.8 },
                  ],
                },
                {
                  caption: "All of these use AI: artificial intelligence. Machines doing things that seem smart!",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [{ emoji: "🤖", x: 45, size: 6, anim: "bounce", say: "Hello!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "What is AI?",
              emoji: "🤖",
              body: [
                "Artificial means made by people. Intelligence means being able to learn, understand and decide.",
                "So AI means computers that can do things we usually think need a smart brain, like recognising faces, understanding speech or giving advice.",
                "AI isn't magic and it isn't alive. It is a computer program that has learned patterns from lots of examples.",
              ],
            },
            {
              kind: "quiz",
              question: "Which one of these uses AI?",
              options: ["A light switch", "A phone that recognises your face", "A pencil", "A wooden chair"],
              answer: 1,
              explain: "Face unlock has learned what your face looks like. A switch, pencil or chair can't learn anything.",
            },
            {
              kind: "quiz",
              question: "What does the \"A\" in AI stand for?",
              options: ["Amazing", "Artificial (made by people)", "Animal", "Automatic"],
              answer: 1,
              explain: "Artificial Intelligence: intelligence made by people, inside computers.",
            },
            {
              kind: "explain",
              title: "Be an AI spotter",
              emoji: "🔍",
              body: [
                "Look around this week: video suggestions, voice assistants, translation apps and spam filters all use AI.",
                "Ask yourself: what did this machine have to learn to do its job?",
              ],
            },
          ],
        },
        {
          slug: "humans-vs-computers",
          title: "Humans vs. computers",
          minutes: 8,
          steps: [
            {
              kind: "story",
              title: "The great contest",
              scenes: [
                {
                  caption: "Round 1: add up a million numbers. The computer wins in a blink!",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "💻", x: 30, size: 5, anim: "pulse", say: "Done!" },
                    { emoji: "🧒", x: 70, size: 4, anim: "wiggle", delay: 0.4, say: "Still on number 3…" },
                  ],
                },
                {
                  caption: "Round 2: tell if a friend is sad just from their face. The human wins easily!",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🧒", x: 30, size: 4, anim: "bounce", say: "Are you okay?" },
                    { emoji: "😢", x: 65, size: 4, anim: "pop", delay: 0.4 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Different strengths",
              emoji: "⚖️",
              body: [
                "Computers are super fast, never get tired, and remember everything exactly.",
                "Humans understand feelings, use common sense, and can learn something new from just one or two examples.",
                "AI is getting better at human things, but it still has no feelings and can make silly mistakes a child wouldn't.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Put these from \"computers are best\" to \"humans are best\":",
              items: ["Multiplying huge numbers", "Finding a word in a million books", "Recognising a friend's voice", "Cheering up a sad friend"],
              explain: "Computers shine at speed and memory. Humans shine at feelings and understanding.",
            },
            {
              kind: "quiz",
              question: "Which is a human strength that AI still finds hard?",
              options: ["Doing sums fast", "Remembering a phone number", "Understanding how someone feels", "Working all night"],
              answer: 2,
              explain: "Understanding feelings and using common sense are still things humans do much better.",
            },
            {
              kind: "explain",
              title: "Better together",
              emoji: "🤝",
              body: [
                "The best results come from humans and AI working together. A doctor uses AI to spot problems in X-rays, then decides what's best for the patient.",
                "AI is a tool. People decide how to use it.",
              ],
            },
          ],
        },
        {
          slug: "can-a-computer-learn",
          title: "Can a computer learn?",
          minutes: 8,
          steps: [
            {
              kind: "story",
              title: "How did you learn what a dog is?",
              scenes: [
                {
                  caption: "Nobody gave you a rulebook for dogs. You saw lots of dogs and someone said \"dog!\".",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🐕", x: 25, size: 4, anim: "walk" },
                    { emoji: "🐩", x: 50, size: 4, anim: "bounce", delay: 0.3 },
                    { emoji: "🐶", x: 75, size: 4, anim: "wiggle", delay: 0.6 },
                  ],
                },
                {
                  caption: "Computers can learn the same way: from lots of examples with the right names.",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [
                    { emoji: "💻", x: 35, size: 5, anim: "pulse" },
                    { emoji: "🏷️", x: 65, size: 4, anim: "pop", delay: 0.4, say: "dog!" },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Rules vs. learning",
              emoji: "📏",
              body: [
                "Normal programs follow rules a person wrote: \"if the light is red, stop\".",
                "But try writing rules for \"what does a cat look like?\" That's very hard!",
                "Machine learning lets the computer find the patterns by itself, from examples. The examples are called training data.",
              ],
            },
            {
              kind: "quiz",
              question: "How does a computer learn to recognise cats?",
              options: [
                "Someone types in the word \"cat\" once",
                "It studies many pictures labelled \"cat\" and \"not cat\"",
                "It asks a cat",
                "It already knows when it's switched on",
              ],
              answer: 1,
              explain: "Lots of labelled examples is how machine learning works.",
            },
            {
              kind: "puzzle",
              prompt: "Put the learning steps in order:",
              items: ["Collect many examples", "Label each example", "Let the computer find patterns", "Test it on new examples"],
              explain: "Collect → label → learn → test. That's machine learning in four steps!",
            },
            {
              kind: "code",
              title: "A tiny rule program",
              instructions: "Programs with rules are easy for simple things. Change the animal so the program prints:\nIt says woof!",
              starter: 'animal = "cat"\nif animal == "dog":\n    print("It says woof!")\nelse:\n    print("It says meow!")',
              expectOutput: "It says woof!",
              hint: 'Change "cat" to "dog" on the first line.',
              solution: 'animal = "dog"\nif animal == "dog":\n    print("It says woof!")\nelse:\n    print("It says meow!")',
            },
          ],
        },
      ],
    },
    {
      title: "Learning from Examples",
      lessons: [
        {
          slug: "training-with-pictures",
          title: "Training with pictures",
          minutes: 8,
          steps: [
            {
              kind: "story",
              title: "Teaching Robo",
              scenes: [
                {
                  caption: "Robo wants to sort fruit. We show it apples and say \"apple\"…",
                  bg: "bg-gradient-to-b from-rose-100 to-rose-50",
                  actors: [
                    { emoji: "🤖", x: 20, size: 5, anim: "bounce" },
                    { emoji: "🍎", x: 50, size: 3, anim: "pop", delay: 0.3 },
                    { emoji: "🍎", x: 65, size: 3, anim: "pop", delay: 0.5 },
                    { emoji: "🍏", x: 80, size: 3, anim: "pop", delay: 0.7 },
                  ],
                },
                {
                  caption: "…and bananas, saying \"banana\". Robo notices: apples are round, bananas are long and yellow.",
                  bg: "bg-gradient-to-b from-yellow-100 to-yellow-50",
                  actors: [
                    { emoji: "🤖", x: 20, size: 5, anim: "pulse", say: "Long + yellow = banana!" },
                    { emoji: "🍌", x: 60, size: 4, anim: "wiggle", delay: 0.4 },
                  ],
                },
                {
                  caption: "Now Robo sees a fruit it has never seen before, and guesses correctly!",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🤖", x: 30, size: 5, anim: "bounce", say: "Banana!" },
                    { emoji: "🍌", x: 65, size: 4, anim: "spin", delay: 0.4 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Features: clues the computer uses",
              emoji: "🔎",
              body: [
                "The clues an AI uses to decide are called features: colour, shape, size, sound.",
                "During training, the AI learns which features go with which label.",
                "More examples (and more varied ones) help it learn better clues.",
              ],
            },
            {
              kind: "quiz",
              question: "Which feature best helps tell a banana from an apple?",
              options: ["Its shape", "What day it is", "Who bought it", "The shop's name"],
              answer: 0,
              explain: "Shape (long vs. round) is a useful clue. The day or the shop tells you nothing about the fruit.",
            },
            {
              kind: "code",
              title: "Robo's fruit rule",
              instructions: "Robo learned: long fruit are bananas, round fruit are apples. Set shape so the program prints:\nbanana",
              starter: 'shape = "round"\nif shape == "long":\n    print("banana")\nelse:\n    print("apple")',
              expectOutput: "banana",
              solution: 'shape = "long"\nif shape == "long":\n    print("banana")\nelse:\n    print("apple")',
            },
          ],
        },
        {
          slug: "good-data-bad-data",
          title: "Good data, bad data",
          minutes: 8,
          steps: [
            {
              kind: "story",
              title: "The confused robot",
              scenes: [
                {
                  caption: "We trained Robo with cat photos, but every cat photo was taken on grass.",
                  bg: "bg-gradient-to-b from-green-200 to-green-50",
                  actors: [
                    { emoji: "🐈", x: 30, size: 4, anim: "walk" },
                    { emoji: "🌿", x: 55, size: 3, anim: "wiggle", delay: 0.2 },
                    { emoji: "🌿", x: 75, size: 3, anim: "wiggle", delay: 0.4 },
                  ],
                },
                {
                  caption: "Now Robo calls a green sofa a \"cat\"! It learned the wrong clue: green means cat.",
                  bg: "bg-gradient-to-b from-rose-100 to-rose-50",
                  actors: [
                    { emoji: "🛋️", x: 35, size: 5, anim: "pop" },
                    { emoji: "🤖", x: 70, size: 4, anim: "wiggle", delay: 0.4, say: "Cat?!" },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Garbage in, garbage out",
              emoji: "🗑️",
              body: [
                "An AI is only as good as the examples it learns from.",
                "Good data is correct (labels are right), varied (many kinds of examples) and fair (includes everyone).",
                "If the data only shows one kind of thing, the AI may learn the wrong lesson.",
              ],
            },
            {
              kind: "quiz",
              question: "We want an AI to recognise all kinds of dogs. Which training set is best?",
              options: [
                "100 photos of the same puppy",
                "Photos of many breeds, sizes and colours, in different places",
                "Only cartoon dogs",
                "Photos of cats labelled \"dog\"",
              ],
              answer: 1,
              explain: "Varied, correctly labelled examples teach the AI what really makes a dog a dog.",
            },
            {
              kind: "quiz",
              question: "Someone labelled some apple photos as \"banana\" by mistake. What will happen?",
              options: ["Nothing", "The AI may learn wrong and make more mistakes", "The AI fixes the labels itself", "Bananas turn into apples"],
              answer: 1,
              explain: "Wrong labels teach wrong lessons. Checking your data carefully matters!",
            },
          ],
        },
        {
          slug: "build-a-doodle-classifier",
          title: "Build a doodle classifier",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Guess my doodle!",
              scenes: [
                {
                  caption: "Doodle games use AI to guess what you're drawing as you draw it.",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "✏️", x: 25, size: 4, anim: "wiggle" },
                    { emoji: "☀️", x: 55, size: 4, anim: "spin", delay: 0.4 },
                    { emoji: "🤖", x: 82, size: 4, anim: "bounce", delay: 0.8, say: "A sun!" },
                  ],
                },
                {
                  caption: "We'll build a mini version that guesses shapes from simple features.",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [
                    { emoji: "🔺", x: 30, size: 4, anim: "pop" },
                    { emoji: "🟦", x: 50, size: 4, anim: "pop", delay: 0.3 },
                    { emoji: "⚪", x: 70, size: 4, anim: "pop", delay: 0.6 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Counting corners",
              emoji: "📐",
              body: [
                "Our feature is the number of corners in a doodle.",
                "From examples, the classifier learned: 3 corners → triangle, 4 corners → square, 0 corners → circle.",
                "Anything else, it says \"I'm not sure\". Good AI admits when it doesn't know!",
              ],
            },
            {
              kind: "code",
              title: "Your classifier",
              instructions: "Fill in the missing rule for squares (4 corners). With corners = 4 it should print:\nsquare",
              starter:
                'corners = 4\nif corners == 3:\n    print("triangle")\n# add a rule for 4 corners here\nelif corners == 0:\n    print("circle")\nelse:\n    print("I\'m not sure")',
              expectOutput: "square",
              hint: 'elif corners == 4:\n    print("square")',
              solution:
                'corners = 4\nif corners == 3:\n    print("triangle")\nelif corners == 4:\n    print("square")\nelif corners == 0:\n    print("circle")\nelse:\n    print("I\'m not sure")',
            },
            {
              kind: "code",
              title: "Test it on many doodles",
              instructions: "Let's test the classifier on a whole list of doodles. Run it and check the output:\ntriangle\ncircle\nI'm not sure",
              starter:
                'def classify(corners):\n    if corners == 3:\n        return "triangle"\n    elif corners == 4:\n        return "square"\n    elif corners == 0:\n        return "circle"\n    return "I\'m not sure"\n\nfor c in [3, 0, 7]:\n    print(classify(c))',
              expectOutput: "triangle\ncircle\nI'm not sure",
              solution:
                'def classify(corners):\n    if corners == 3:\n        return "triangle"\n    elif corners == 4:\n        return "square"\n    elif corners == 0:\n        return "circle"\n    return "I\'m not sure"\n\nfor c in [3, 0, 7]:\n    print(classify(c))',
            },
            {
              kind: "quiz",
              question: "A doodle of a star has 10 corners. What does our classifier say?",
              options: ["triangle", "square", "I'm not sure", "star"],
              answer: 2,
              explain: "It never learned about stars, so it says it isn't sure. To fix that, we'd add star examples to the training data!",
            },
          ],
        },
      ],
    },
    {
      title: "AI & Us",
      lessons: [
        {
          slug: "when-ai-makes-mistakes",
          title: "When AI makes mistakes",
          minutes: 8,
          steps: [
            {
              kind: "story",
              title: "Oops, AI!",
              scenes: [
                {
                  caption: "A photo app labelled a fluffy dog as a mop!",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🐕", x: 30, size: 5, anim: "wiggle" },
                    { emoji: "🧹", x: 65, size: 4, anim: "pop", delay: 0.4, say: "Mop?" },
                  ],
                },
                {
                  caption: "AI makes guesses based on patterns. Sometimes the guess is wrong, and it can sound very sure!",
                  bg: "bg-gradient-to-b from-rose-100 to-rose-50",
                  actors: [{ emoji: "🤖", x: 45, size: 5, anim: "bounce", say: "I'm 99% sure!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Why AI gets things wrong",
              emoji: "🤔",
              body: [
                "It may have learned from too few or poor examples.",
                "It sees something new that wasn't in its training data.",
                "Chatbots can make up facts that sound real. Always check important answers with a trusted source like a teacher or a book.",
              ],
            },
            {
              kind: "quiz",
              question: "A chatbot tells you a surprising \"fact\" for your homework. What should you do?",
              options: [
                "Copy it straight away",
                "Check it in your textbook or with a teacher",
                "Ask the chatbot to shout it",
                "Never use any information again",
              ],
              answer: 1,
              explain: "AI can be wrong. Checking with trusted sources is what smart learners do.",
            },
            {
              kind: "puzzle",
              prompt: "Order what to do when AI gives you an answer:",
              items: ["Read the answer carefully", "Ask: does this make sense?", "Check it with a trusted source", "Use it only if it's correct"],
              explain: "Think, check, then use. You're the boss of the AI, not the other way round!",
            },
          ],
        },
        {
          slug: "being-kind-and-safe-online-with-ai",
          title: "Being kind and safe online with AI",
          minutes: 8,
          steps: [
            {
              kind: "story",
              title: "Super-powers, used well",
              scenes: [
                {
                  caption: "AI can draw pictures, write stories and answer questions. That's a lot of power!",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [
                    { emoji: "🎨", x: 25, size: 4, anim: "float" },
                    { emoji: "📖", x: 50, size: 4, anim: "float", delay: 0.3 },
                    { emoji: "🦸", x: 75, size: 4, anim: "bounce", delay: 0.6 },
                  ],
                },
                {
                  caption: "Good digital citizens use AI kindly, honestly and safely.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🧒", x: 35, size: 4, anim: "bounce", say: "I'll use it well!" },
                    { emoji: "💚", x: 65, size: 4, anim: "pulse", delay: 0.4 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Golden rules",
              emoji: "🌟",
              body: [
                "Keep private things private: never type your address, phone number, school or passwords into an AI chat.",
                "Be honest: if AI helped with your work, say so. Use it to learn, not to copy.",
                "Be kind: never use AI to make fake or mean pictures or messages about real people.",
                "Ask an adult if something online makes you feel worried or uncomfortable.",
              ],
            },
            {
              kind: "quiz",
              question: "An AI chat asks for your home address. What should you do?",
              options: ["Type it in", "Don't share it, and tell a trusted adult", "Share only your street", "Share your friend's address instead"],
              answer: 1,
              explain: "Personal details stay private. A trusted adult can help if something feels wrong.",
            },
            {
              kind: "quiz",
              question: "Which is a kind and honest way to use AI?",
              options: [
                "Making a fake funny photo of a classmate",
                "Asking AI to explain fractions, then doing the homework yourself",
                "Copying an AI essay and saying you wrote it",
                "Sharing your password so AI can log in for you",
              ],
              answer: 1,
              explain: "Using AI as a tutor helps you learn and keeps you honest.",
            },
            {
              kind: "explain",
              title: "You met AI!",
              emoji: "🎉",
              body: [
                "You now know what AI is, how it learns from examples, why data matters, and how to use it safely.",
                "Keep being an AI spotter and a smart, kind user. You're ready for your next adventure!",
              ],
            },
          ],
        },
      ],
    },
  ],
};
