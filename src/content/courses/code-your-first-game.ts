import type { Course } from "../types";

export const codeYourFirstGame: Course = {
  slug: "code-your-first-game",
  title: "Code Your First Game",
  tagline: "Move characters, keep score and win, using visual blocks and then Python.",
  band: "explorers",
  track: "Coding",
  emoji: "🎮",
  hours: 4,
  outcomes: ["Use events, loops and variables", "Design simple game rules", "Translate blocks into Python"],
  project: "A catch-the-star game",
  modules: [
    {
      title: "Game Basics",
      lessons: [
        {
          slug: "sprites-and-stages",
          title: "Sprites and stages",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Welcome to the game studio",
              scenes: [
                {
                  caption: "Every game has a stage, the background where the action happens.",
                  bg: "bg-gradient-to-b from-sky-200 to-sky-50",
                  actors: [
                    { emoji: "🌳", x: 15, size: 4, anim: "wiggle" },
                    { emoji: "☁️", x: 50, y: 70, size: 4, anim: "float", delay: 0.3 },
                    { emoji: "🏔️", x: 82, size: 5, anim: "pop", delay: 0.6 },
                  ],
                },
                {
                  caption: "The characters and objects that move around are called sprites.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🐱", x: 30, size: 5, anim: "walk", say: "I'm a sprite!" },
                    { emoji: "⭐", x: 70, y: 50, size: 4, anim: "spin", delay: 0.4 },
                  ],
                },
                {
                  caption: "In this course you'll build a game where a cat catches falling stars!",
                  bg: "bg-gradient-to-b from-indigo-300 to-indigo-100",
                  actors: [
                    { emoji: "⭐", x: 35, y: 70, size: 3, anim: "float" },
                    { emoji: "⭐", x: 60, y: 55, size: 3, anim: "float", delay: 0.4 },
                    { emoji: "🐱", x: 50, size: 5, anim: "bounce", delay: 0.6 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Where is my sprite?",
              emoji: "📍",
              body: [
                "The stage is like graph paper. Every spot has an x number (left ↔ right) and a y number (down ↕ up).",
                "Changing x moves a sprite sideways. Changing y moves it up or down.",
                "In our game, the stage is 10 squares wide, from x = 0 to x = 9.",
              ],
              code: "cat_x = 5\nstar_x = 2\nprint(\"Cat is at\", cat_x)\nprint(\"Star is at\", star_x)",
            },
            {
              kind: "quiz",
              question: "Which number changes when a sprite moves left or right?",
              options: ["x", "y", "the score", "the stage colour"],
              answer: 0,
              explain: "x is the left-right position. y is up-down.",
            },
            {
              kind: "code",
              title: "Place your sprites",
              instructions: "Put the cat at x = 4 and the star at x = 8. The program should print:\nCat is at 4\nStar is at 8",
              starter: 'cat_x = 0\nstar_x = 0\nprint("Cat is at", cat_x)\nprint("Star is at", star_x)',
              expectOutput: "Cat is at 4\nStar is at 8",
              solution: 'cat_x = 4\nstar_x = 8\nprint("Cat is at", cat_x)\nprint("Star is at", star_x)',
            },
          ],
        },
        {
          slug: "moving-with-arrow-keys",
          title: "Moving with arrow keys",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Left, right, go!",
              scenes: [
                {
                  caption: "Press → and the cat steps right. Press ← and it steps left.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "⬅️", x: 15, size: 3, anim: "pulse" },
                    { emoji: "🐱", x: 50, size: 5, anim: "walk" },
                    { emoji: "➡️", x: 85, size: 3, anim: "pulse", delay: 0.4 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Change x by 1",
              emoji: "➡️",
              body: [
                "In block coding, you'd use a block like \"change x by 1\".",
                "In Python, it's `cat_x = cat_x + 1` (or the short way, `cat_x += 1`).",
                "To move left, subtract instead: `cat_x -= 1`.",
              ],
              code: 'cat_x = 5\nkey = "right"\nif key == "right":\n    cat_x += 1\nprint(cat_x)',
            },
            {
              kind: "quiz",
              question: "The cat is at x = 5. The player presses ← twice. Where is it now?",
              options: ["7", "3", "5", "4"],
              answer: 1,
              explain: "Each ← subtracts 1: 5 → 4 → 3.",
            },
            {
              kind: "code",
              title: "Follow the key presses",
              instructions: "Finish the program so ← moves left and → moves right. After the keys right, right, left the cat should be at:\n6",
              starter: 'cat_x = 5\nfor key in ["right", "right", "left"]:\n    if key == "right":\n        cat_x += 1\n    # add the left rule here\nprint(cat_x)',
              expectOutput: "6",
              hint: 'elif key == "left":\n        cat_x -= 1',
              solution: 'cat_x = 5\nfor key in ["right", "right", "left"]:\n    if key == "right":\n        cat_x += 1\n    elif key == "left":\n        cat_x -= 1\nprint(cat_x)',
            },
            {
              kind: "code",
              title: "Don't fall off the stage!",
              instructions: "The stage goes from 0 to 9. Stop the cat from going past 9. After pressing right 6 times from x = 7, it should print:\n9",
              starter: 'cat_x = 7\nfor key in ["right"] * 6:\n    if key == "right":\n        cat_x += 1\nprint(cat_x)',
              expectOutput: "9",
              hint: "Only move right if cat_x < 9.",
              solution: 'cat_x = 7\nfor key in ["right"] * 6:\n    if key == "right" and cat_x < 9:\n        cat_x += 1\nprint(cat_x)',
            },
          ],
        },
        {
          slug: "events-when-this-happens",
          title: "Events: when this happens…",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Games listen and react",
              scenes: [
                {
                  caption: "A game is always listening. When a key is pressed… when sprites touch… when the timer ends…",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [
                    { emoji: "👂", x: 30, size: 4, anim: "pulse" },
                    { emoji: "⌨️", x: 60, size: 4, anim: "pop", delay: 0.3 },
                    { emoji: "⏰", x: 82, size: 3, anim: "wiggle", delay: 0.6 },
                  ],
                },
                {
                  caption: "Each of these is an event, and the game runs some code when it happens.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [{ emoji: "⚡", x: 45, size: 5, anim: "bounce", say: "Event!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "When… do…",
              emoji: "⚡",
              body: [
                "Block games use hat blocks like \"when green flag clicked\" or \"when space key pressed\".",
                "In Python, we can write a function for each event and call it when the event happens.",
                "The most important event in our game: when the cat touches a star, catch it!",
              ],
              code: 'def when_star_caught():\n    print("Caught a star! ⭐")\n\ncat_x = 3\nstar_x = 3\nif cat_x == star_x:\n    when_star_caught()',
            },
            {
              kind: "puzzle",
              prompt: "Match the order things happen in one moment of the game:",
              items: ["Player presses a key", "Cat moves", "Game checks if cat touches the star", "Star is caught"],
              explain: "Event → action → check → result. Games repeat this many times every second!",
            },
            {
              kind: "code",
              title: "Touching the star",
              instructions: "Write the check: if the cat and the star are at the same x, call when_star_caught(). Otherwise print \"Missed!\".\nExpected output:\nMissed!\nCaught a star! ⭐",
              starter: 'def when_star_caught():\n    print("Caught a star! ⭐")\n\ndef check(cat_x, star_x):\n    pass\n\ncheck(2, 6)\ncheck(4, 4)',
              expectOutput: "Missed!\nCaught a star! ⭐",
              solution: 'def when_star_caught():\n    print("Caught a star! ⭐")\n\ndef check(cat_x, star_x):\n    if cat_x == star_x:\n        when_star_caught()\n    else:\n        print("Missed!")\n\ncheck(2, 6)\ncheck(4, 4)',
            },
          ],
        },
      ],
    },
    {
      title: "Scores & Rules",
      lessons: [
        {
          slug: "variables-keep-score",
          title: "Variables keep score",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Counting stars",
              scenes: [
                {
                  caption: "Every star you catch adds one point to your score.",
                  bg: "bg-gradient-to-b from-indigo-300 to-indigo-100",
                  actors: [
                    { emoji: "🐱", x: 30, size: 5, anim: "bounce" },
                    { emoji: "⭐", x: 55, y: 60, size: 3, anim: "spin", delay: 0.3 },
                    { emoji: "🔢", x: 80, size: 4, anim: "pop", delay: 0.6, say: "Score: 1" },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "The score variable",
              emoji: "🔢",
              body: [
                "A variable is a box with a name that holds a value. Our box is called `score`.",
                "Start it at 0 when the game begins: `score = 0`.",
                "When a star is caught: `score += 1`.",
              ],
              code: "score = 0\nscore += 1\nscore += 1\nprint(\"Score:\", score)",
            },
            {
              kind: "quiz",
              question: "The score starts at 0. You catch 4 stars. What is the score?",
              options: ["0", "1", "4", "40"],
              answer: 2,
              explain: "Each catch adds 1: 1, 2, 3, 4.",
            },
            {
              kind: "code",
              title: "Score the round",
              instructions: "The star landed at these spots, and the cat was at these spots. Add 1 to the score every time they match.\nExpected output:\nScore: 3",
              starter: 'stars = [2, 5, 5, 8, 1]\ncats  = [2, 4, 5, 8, 3]\nscore = 0\nfor i in range(5):\n    pass  # add 1 if stars[i] == cats[i]\nprint("Score:", score)',
              expectOutput: "Score: 3",
              hint: "if stars[i] == cats[i]:\n        score += 1",
              solution: 'stars = [2, 5, 5, 8, 1]\ncats  = [2, 4, 5, 8, 3]\nscore = 0\nfor i in range(5):\n    if stars[i] == cats[i]:\n        score += 1\nprint("Score:", score)',
            },
          ],
        },
        {
          slug: "winning-and-losing",
          title: "Winning and losing",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Every game needs a goal",
              scenes: [
                {
                  caption: "Catch 5 stars to win! But miss 3 and it's game over.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🏆", x: 30, size: 5, anim: "bounce", say: "5 to win!" },
                    { emoji: "💔", x: 70, size: 4, anim: "wiggle", delay: 0.4, say: "3 misses…" },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Win and lose rules",
              emoji: "🏁",
              body: [
                "Use two variables: `score` for catches and `lives` for how many misses you have left.",
                "After each star: if `score` reaches 5, you win. If `lives` reaches 0, you lose.",
                "`break` stops the game loop as soon as the game ends.",
              ],
            },
            {
              kind: "quiz",
              question: "You have 1 life left and you miss a star. What happens?",
              options: ["You win", "Lives become 0, so it's game over", "Nothing", "You get 3 more lives"],
              answer: 1,
              explain: "Missing takes a life: 1 → 0. When lives hit 0, the game is over.",
            },
            {
              kind: "code",
              title: "Game over or victory?",
              instructions: "True means caught, False means missed. Finish the rules so the game stops when you win or lose.\nExpected output:\nYou win! 🏆",
              starter: 'results = [True, False, True, True, False, True, True, False]\nscore = 0\nlives = 3\nfor caught in results:\n    if caught:\n        score += 1\n    else:\n        lives -= 1\n    # check: score 5 → print "You win! 🏆" and stop\n    #        lives 0 → print "Game over 💔" and stop',
              expectOutput: "You win! 🏆",
              hint: 'if score == 5:\n        print("You win! 🏆")\n        break\n    if lives == 0:\n        print("Game over 💔")\n        break',
              solution: 'results = [True, False, True, True, False, True, True, False]\nscore = 0\nlives = 3\nfor caught in results:\n    if caught:\n        score += 1\n    else:\n        lives -= 1\n    if score == 5:\n        print("You win! 🏆")\n        break\n    if lives == 0:\n        print("Game over 💔")\n        break',
            },
          ],
        },
        {
          slug: "timers-and-levels",
          title: "Timers and levels",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Getting harder",
              scenes: [
                {
                  caption: "Level 1: stars fall slowly. Level 2: faster! Level 3: super fast!",
                  bg: "bg-gradient-to-b from-indigo-300 to-indigo-100",
                  actors: [
                    { emoji: "🐢", x: 20, size: 4, anim: "walk" },
                    { emoji: "🐇", x: 50, size: 4, anim: "bounce", delay: 0.3 },
                    { emoji: "🚀", x: 80, size: 4, anim: "float", delay: 0.6 },
                  ],
                },
                {
                  caption: "A timer counts down. Catch as many stars as you can before it reaches zero!",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [{ emoji: "⏱️", x: 45, size: 5, anim: "pulse", say: "10… 9… 8…" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Levels with variables",
              emoji: "📶",
              body: [
                "A `level` variable remembers how hard the game is.",
                "Every time your score goes up by 5, the level goes up by 1, and the stars' speed grows with the level.",
                "A timer is just a number that goes down by 1 every second until it reaches 0.",
              ],
              code: "score = 12\nlevel = score // 5 + 1\nspeed = level * 2\nprint(\"Level\", level, \"speed\", speed)",
            },
            {
              kind: "quiz",
              question: "With level = score // 5 + 1, what level are you on with a score of 7?",
              options: ["1", "2", "3", "7"],
              answer: 1,
              explain: "7 // 5 is 1, plus 1 makes level 2.",
            },
            {
              kind: "code",
              title: "Countdown timer",
              instructions: "Make the timer count down from 5 to 1, then print \"Time's up!\".\nExpected output:\n5\n4\n3\n2\n1\nTime's up!",
              starter: "timer = 5\n",
              expectOutput: "5\n4\n3\n2\n1\nTime's up!",
              solution: "timer = 5\nwhile timer > 0:\n    print(timer)\n    timer -= 1\nprint(\"Time's up!\")",
            },
          ],
        },
      ],
    },
    {
      title: "From Blocks to Python",
      lessons: [
        {
          slug: "same-game-new-language",
          title: "Same game, new language",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Blocks and text",
              scenes: [
                {
                  caption: "Coding blocks snap together like puzzle pieces. They're great for learning!",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🧩", x: 30, size: 5, anim: "wiggle" },
                    { emoji: "🧩", x: 55, size: 5, anim: "wiggle", delay: 0.3 },
                  ],
                },
                {
                  caption: "Python says the same things with words. Real game makers use text code like this!",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [{ emoji: "🐍", x: 45, size: 5, anim: "bounce", say: "Same ideas, new words!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Block → Python dictionary",
              emoji: "📖",
              body: [
                "\"set score to 0\" → `score = 0`",
                "\"change score by 1\" → `score += 1`",
                "\"repeat 10\" → `for i in range(10):`",
                "\"if touching star then\" → `if cat_x == star_x:`",
                "\"say Hello!\" → `print(\"Hello!\")`",
              ],
            },
            {
              kind: "quiz",
              question: "Which Python line means the block \"repeat 3\"?",
              options: ["repeat(3)", "for i in range(3):", "3 times:", "loop = 3"],
              answer: 1,
              explain: "for i in range(3): runs the indented code 3 times.",
            },
            {
              kind: "code",
              title: "Translate the blocks",
              instructions: "Translate these blocks into Python:\nset stars to 0\nrepeat 4: change stars by 2\nsay stars\nExpected output:\n8",
              starter: "",
              expectOutput: "8",
              solution: "stars = 0\nfor i in range(4):\n    stars += 2\nprint(stars)",
            },
          ],
        },
        {
          slug: "finish-and-share-your-game",
          title: "Finish and share your game",
          minutes: 10,
          steps: [
            {
              kind: "explain",
              title: "Putting it all together",
              emoji: "🧱",
              body: [
                "Your game has sprites (cat, stars), events (key presses, touching), variables (score, lives) and rules (win and lose).",
                "Let's run the whole catch-the-star game. The player's moves come from a list so you can test it.",
              ],
            },
            {
              kind: "code",
              title: "Catch the star!",
              instructions: "Read the whole game, then fill in the one missing line: when the cat catches the star, add 1 to the score.\nExpected output:\nRound 1: caught!\nRound 2: missed\nRound 3: caught!\nFinal score: 2",
              starter:
                'stars = [3, 7, 6]\nmoves = [["right", "right"], ["left"], ["right", "right", "right", "right"]]\ncat_x = 1\nscore = 0\nfor r in range(3):\n    for key in moves[r]:\n        if key == "right" and cat_x < 9:\n            cat_x += 1\n        elif key == "left" and cat_x > 0:\n            cat_x -= 1\n    if cat_x == stars[r]:\n        # add 1 to the score here\n        print(f"Round {r + 1}: caught!")\n    else:\n        print(f"Round {r + 1}: missed")\nprint("Final score:", score)',
              expectOutput: "Round 1: caught!\nRound 2: missed\nRound 3: caught!\nFinal score: 2",
              hint: "score += 1",
              solution:
                'stars = [3, 7, 6]\nmoves = [["right", "right"], ["left"], ["right", "right", "right", "right"]]\ncat_x = 1\nscore = 0\nfor r in range(3):\n    for key in moves[r]:\n        if key == "right" and cat_x < 9:\n            cat_x += 1\n        elif key == "left" and cat_x > 0:\n            cat_x -= 1\n    if cat_x == stars[r]:\n        score += 1\n        print(f"Round {r + 1}: caught!")\n    else:\n        print(f"Round {r + 1}: missed")\nprint("Final score:", score)',
            },
            {
              kind: "puzzle",
              prompt: "Order the steps to share your game with a friend:",
              items: ["Play it yourself and fix bugs", "Ask a friend to try it", "Watch where they get stuck", "Make it better, then share again"],
              explain: "Test → share → watch → improve. That's how real game studios work!",
            },
            {
              kind: "quiz",
              question: "Your friend says the game is too easy. What could you change?",
              options: ["Make stars fall faster", "Delete the score", "Remove the cat", "Turn off the computer"],
              answer: 0,
              explain: "Changing speed, lives or the winning score lets you tune how hard the game is.",
            },
            {
              kind: "explain",
              title: "You're a game maker!",
              emoji: "🎉",
              body: [
                "You used sprites, events, variables, loops and rules, the building blocks of every video game.",
                "Ideas to try next: add a bomb sprite that takes a life, a high score, or a bonus golden star worth 5 points!",
              ],
            },
          ],
        },
      ],
    },
  ],
};
