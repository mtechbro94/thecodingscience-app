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
        {
          slug: "numbers-and-math",
          title: "Numbers & math",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Python, the super calculator",
              scenes: [
                {
                  caption: "Riya has 3 boxes of 24 crayons. How many crayons in total?",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "👧", x: 25, size: 4, anim: "bounce", say: "Hmm… 3 × 24?" },
                    { emoji: "🖍️", x: 60, size: 3, anim: "pop", delay: 0.3 },
                    { emoji: "🖍️", x: 72, size: 3, anim: "pop", delay: 0.5 },
                    { emoji: "🖍️", x: 84, size: 3, anim: "pop", delay: 0.7 },
                  ],
                },
                {
                  caption: "Python can do the math instantly, even with huge numbers.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🐍", x: 35, size: 5, anim: "wiggle", say: "72!" },
                    { emoji: "⚡", x: 65, size: 4, anim: "pulse", delay: 0.4 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Math symbols in Python",
              emoji: "➗",
              body: [
                "`+` adds, `-` subtracts, `*` multiplies and `/` divides.",
                "`//` divides and drops the remainder. `%` gives only the remainder. `**` means \"to the power of\".",
                "Python follows BODMAS: brackets first, then powers, then × and ÷, then + and −.",
              ],
              code: "print(3 * 24)    # 72\nprint(17 // 5)   # 3\nprint(17 % 5)    # 2\nprint(2 ** 10)   # 1024\nprint((2 + 3) * 4)  # 20",
            },
            {
              kind: "quiz",
              question: "What does this print?",
              code: "print(2 + 3 * 4)",
              options: ["20", "14", "24", "9"],
              answer: 1,
              explain: "Multiplication happens first: 3 * 4 = 12, then 2 + 12 = 14.",
            },
            {
              kind: "explain",
              title: "Whole numbers and decimals",
              emoji: "🔢",
              body: [
                "Whole numbers are called integers (`int`). Numbers with a decimal point are floats (`float`).",
                "Dividing with `/` always gives a float, even when it divides evenly.",
                "`round(x, 2)` rounds a number to 2 decimal places.",
              ],
              code: "print(10 / 2)          # 5.0\nprint(round(3.14159, 2))  # 3.14",
            },
            {
              kind: "code",
              title: "Pizza party",
              instructions:
                "There are 8 slices in each pizza. You order 5 pizzas for 13 friends.\nPrint the slices each friend gets (use //), then the slices left over (use %).\nExpected output:\n3\n1",
              starter: "slices = 8 * 5\nfriends = 13\n# print slices per friend, then leftovers\n",
              expectOutput: "3\n1",
              hint: "slices // friends gives whole slices each; slices % friends gives what's left.",
              solution: "slices = 8 * 5\nfriends = 13\nprint(slices // friends)\nprint(slices % friends)",
            },
            {
              kind: "code",
              title: "Pocket money saver",
              instructions:
                "You save ₹150 every week. Make the program print how much you save in a year (52 weeks).\nExpected output:\n7800",
              starter: "weekly = 150\nweeks = 52\n",
              expectOutput: "7800",
              solution: "weekly = 150\nweeks = 52\nprint(weekly * weeks)",
            },
          ],
        },
        {
          slug: "strings",
          title: "Playing with strings",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Words are data too",
              scenes: [
                {
                  caption: "Your name, a message, a password: all of these are strings of characters.",
                  bg: "bg-gradient-to-b from-violet-100 to-violet-50",
                  actors: [
                    { emoji: "🔤", x: 30, size: 5, anim: "float" },
                    { emoji: "🧵", x: 65, size: 4, anim: "spin", delay: 0.3, say: "A string!" },
                  ],
                },
                {
                  caption: "Python has lots of tools to shout, whisper, count and slice your words.",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "📣", x: 25, size: 4, anim: "wiggle", say: "HELLO" },
                    { emoji: "🤫", x: 55, size: 4, anim: "pop", delay: 0.4, say: "hello" },
                    { emoji: "✂️", x: 82, size: 4, anim: "bounce", delay: 0.8 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "String superpowers",
              emoji: "🦸",
              body: [
                "`.upper()` makes text CAPITAL and `.lower()` makes it small.",
                "`len()` counts how many characters a string has (spaces count too).",
                "`+` joins strings together, and `*` repeats them.",
              ],
              code: 'word = "Python"\nprint(word.upper())   # PYTHON\nprint(len(word))      # 6\nprint("ha" * 3)       # hahaha',
            },
            {
              kind: "explain",
              title: "Indexing and f-strings",
              emoji: "🎯",
              body: [
                "Each character has a position number called an index. Counting starts at 0!",
                "`word[0]` is the first character and `word[-1]` is the last.",
                "An f-string lets you drop variables straight into text: put `f` before the quotes and the variable in `{}`.",
              ],
              code: 'word = "Python"\nprint(word[0])    # P\nprint(word[-1])   # n\nname = "Kabir"\nprint(f"Hi {name}!")  # Hi Kabir!',
            },
            {
              kind: "quiz",
              question: "What does this print?",
              code: 'pet = "parrot"\nprint(pet[1])',
              options: ["p", "a", "r", "Error"],
              answer: 1,
              explain: "Indexes start at 0, so pet[0] is 'p' and pet[1] is 'a'.",
            },
            {
              kind: "code",
              title: "Name badge",
              instructions:
                'Use an f-string to print a badge for the hero. It must print exactly:\nHERO: MEERA (5 letters)',
              starter: 'name = "Meera"\n# use name.upper() and len(name) inside an f-string\n',
              expectOutput: "HERO: MEERA (5 letters)",
              hint: 'print(f"HERO: {name.upper()} ({len(name)} letters)")',
              solution: 'name = "Meera"\nprint(f"HERO: {name.upper()} ({len(name)} letters)")',
            },
            {
              kind: "code",
              title: "Secret initials",
              instructions:
                'Print the first letter of each word joined together, to make the initials.\nExpected output:\nTCS',
              starter: 'a = "The"\nb = "Coding"\nc = "Science"\n',
              expectOutput: "TCS",
              solution: 'a = "The"\nb = "Coding"\nc = "Science"\nprint(a[0] + b[0] + c[0])',
            },
          ],
        },
      ],
    },
    {
      title: "Making Decisions & Repeating",
      lessons: [
        {
          slug: "if-elif-else",
          title: "if, elif, else",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Choose your path",
              scenes: [
                {
                  caption: "Every morning you decide: is it raining? Then take an umbrella!",
                  bg: "bg-gradient-to-b from-slate-300 to-slate-100",
                  actors: [
                    { emoji: "🌧️", x: 30, y: 60, size: 5, anim: "float" },
                    { emoji: "🧒", x: 55, size: 4, anim: "walk", delay: 0.3 },
                    { emoji: "☂️", x: 75, size: 4, anim: "pop", delay: 0.8, say: "Got it!" },
                  ],
                },
                {
                  caption: "Programs make decisions too, using if, elif and else.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🐍", x: 30, size: 5, anim: "bounce", say: "if… else…" },
                    { emoji: "🔀", x: 65, size: 4, anim: "spin", delay: 0.4 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Comparing values",
              emoji: "⚖️",
              body: [
                "`==` checks if two things are equal. (One `=` stores a value; two `==` compare!)",
                "`!=` means not equal. `<`, `>`, `<=` and `>=` compare sizes.",
                "A comparison gives `True` or `False`. These are called booleans.",
              ],
              code: "print(5 > 3)     # True\nprint(4 == 7)    # False\nprint(\"a\" != \"b\") # True",
            },
            {
              kind: "explain",
              title: "if, elif, else",
              emoji: "🚦",
              body: [
                "`if` runs its block only when the condition is True.",
                "`elif` (else if) checks another condition if the first was False.",
                "`else` runs when nothing above matched. The indented lines belong to each branch, so spacing matters!",
              ],
              code: 'marks = 72\nif marks >= 90:\n    print("A")\nelif marks >= 70:\n    print("B")\nelse:\n    print("Keep practising")',
            },
            {
              kind: "quiz",
              question: "What does this print?",
              code: 'temp = 18\nif temp > 30:\n    print("Hot")\nelif temp > 15:\n    print("Nice")\nelse:\n    print("Cold")',
              options: ["Hot", "Nice", "Cold", "Nice and Cold"],
              answer: 1,
              explain: "18 is not > 30, but it is > 15, so the elif runs and Python skips the rest.",
            },
            {
              kind: "code",
              title: "Ticket checker",
              instructions:
                'Children under 12 pay ₹50, everyone else pays ₹100.\nWith age = 10 the program should print:\nTicket: 50',
              starter: "age = 10\n# use if / else to print the right ticket price\n",
              expectOutput: "Ticket: 50",
              hint: 'if age < 12:\n    print("Ticket: 50")\nelse:\n    print("Ticket: 100")',
              solution: 'age = 10\nif age < 12:\n    print("Ticket: 50")\nelse:\n    print("Ticket: 100")',
            },
            {
              kind: "code",
              title: "Even or odd?",
              instructions:
                "A number is even if dividing by 2 leaves no remainder (n % 2 == 0).\nWith n = 7 the program should print:\n7 is odd",
              starter: "n = 7\n",
              expectOutput: "7 is odd",
              solution: 'n = 7\nif n % 2 == 0:\n    print(n, "is even")\nelse:\n    print(n, "is odd")',
            },
          ],
        },
        {
          slug: "while-loops",
          title: "While loops & guessing game",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Again and again",
              scenes: [
                {
                  caption: "A rocket counts down 5, 4, 3, 2, 1 before blast-off.",
                  bg: "bg-gradient-to-b from-indigo-300 to-indigo-100",
                  actors: [
                    { emoji: "🚀", x: 45, size: 6, anim: "pulse", say: "5… 4… 3…" },
                    { emoji: "⭐", x: 15, y: 70, size: 2, anim: "spin" },
                    { emoji: "⭐", x: 85, y: 60, size: 2, anim: "spin", delay: 0.5 },
                  ],
                },
                {
                  caption: "Writing print five times is boring. A loop repeats the work for you!",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🔁", x: 35, size: 5, anim: "spin" },
                    { emoji: "😎", x: 65, size: 4, anim: "bounce", delay: 0.4, say: "Work smarter!" },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "The while loop",
              emoji: "🔁",
              body: [
                "`while condition:` keeps repeating its block as long as the condition is True.",
                "Something inside the loop must change, or it will repeat forever!",
                "`n = n - 1` can be written as `n -= 1`.",
              ],
              code: 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Blast off!")',
            },
            {
              kind: "quiz",
              question: "How many times does this print \"Hi\"?",
              code: 'count = 0\nwhile count < 4:\n    print("Hi")\n    count += 1',
              options: ["3", "4", "5", "Forever"],
              answer: 1,
              explain: "count goes 0, 1, 2, 3 (four times). When it reaches 4, the condition is False and the loop stops.",
            },
            {
              kind: "explain",
              title: "Stopping early with break",
              emoji: "🛑",
              body: [
                "`break` jumps straight out of a loop, even if the condition is still True.",
                "Games use this: keep asking for guesses, but stop as soon as one is right.",
              ],
              code: 'secret = 7\nguesses = [3, 9, 7, 5]\ni = 0\nwhile i < len(guesses):\n    if guesses[i] == secret:\n        print("Got it!")\n        break\n    i += 1',
            },
            {
              kind: "code",
              title: "Countdown",
              instructions: "Use a while loop to print the countdown from 5 to 1, then Lift off!\nExpected output:\n5\n4\n3\n2\n1\nLift off!",
              starter: "n = 5\n",
              expectOutput: "5\n4\n3\n2\n1\nLift off!",
              hint: "while n > 0: print(n), then n -= 1. Print Lift off! after the loop (not indented).",
              solution: 'n = 5\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Lift off!")',
            },
            {
              kind: "code",
              title: "Guessing game",
              instructions:
                'The secret number is 6. Go through the player\'s guesses in order. Print "Too low" or "Too high" for wrong guesses. When a guess is right, print "Correct!" and stop.\nExpected output:\nToo low\nToo high\nCorrect!',
              starter: "secret = 6\nguesses = [2, 9, 6, 4]\ni = 0\n",
              expectOutput: "Too low\nToo high\nCorrect!",
              hint: "Inside while i < len(guesses): compare guesses[i] with secret. Use break after Correct!, and i += 1 at the end of the loop.",
              solution:
                'secret = 6\nguesses = [2, 9, 6, 4]\ni = 0\nwhile i < len(guesses):\n    g = guesses[i]\n    if g == secret:\n        print("Correct!")\n        break\n    elif g < secret:\n        print("Too low")\n    else:\n        print("Too high")\n    i += 1',
            },
          ],
        },
        {
          slug: "for-loops",
          title: "For loops & patterns",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "One for each",
              scenes: [
                {
                  caption: "A teacher hands one star sticker to each student in the line.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "👩‍🏫", x: 15, size: 4, anim: "walk" },
                    { emoji: "🧒", x: 45, size: 3, anim: "bounce", delay: 0.2, say: "⭐" },
                    { emoji: "👧", x: 65, size: 3, anim: "bounce", delay: 0.5, say: "⭐" },
                    { emoji: "👦", x: 85, size: 3, anim: "bounce", delay: 0.8, say: "⭐" },
                  ],
                },
                {
                  caption: "A for loop does something once for each item, then stops by itself.",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [{ emoji: "🐍", x: 45, size: 5, anim: "wiggle", say: "for each…" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "for and range()",
              emoji: "🔢",
              body: [
                "`range(5)` makes the numbers 0, 1, 2, 3, 4 (it stops before 5).",
                "`range(1, 6)` gives 1 to 5. `range(0, 10, 2)` counts in steps of 2.",
                "`for i in range(...)` runs the block once for each number, storing it in `i`.",
              ],
              code: "for i in range(1, 4):\n    print(i, \"x 5 =\", i * 5)",
            },
            {
              kind: "quiz",
              question: "Which numbers does range(2, 8, 2) give?",
              options: ["2, 4, 6, 8", "2, 4, 6", "2, 3, 4, 5, 6, 7", "0, 2, 4, 6"],
              answer: 1,
              explain: "Start at 2, add 2 each time, and stop before reaching 8: 2, 4, 6.",
            },
            {
              kind: "explain",
              title: "Drawing patterns",
              emoji: "🎨",
              body: [
                "Since `\"*\" * 3` gives `***`, a loop can draw growing shapes.",
                "Each time round the loop, print one more star than before.",
              ],
              code: 'for i in range(1, 4):\n    print("*" * i)',
            },
            {
              kind: "code",
              title: "Times table",
              instructions: "Print the 7 times table from 1 to 5 in this exact format:\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35",
              starter: "for i in range(1, 6):\n    pass  # replace with your print\n",
              expectOutput: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35",
              hint: 'print(f"7 x {i} = {7 * i}")',
              solution: 'for i in range(1, 6):\n    print(f"7 x {i} = {7 * i}")',
            },
            {
              kind: "code",
              title: "Star staircase",
              instructions: "Use a for loop to print this staircase of 4 rows:\n*\n**\n***\n****",
              starter: "",
              expectOutput: "*\n**\n***\n****",
              solution: 'for i in range(1, 5):\n    print("*" * i)',
            },
            {
              kind: "code",
              title: "Add them up",
              instructions: "Use a for loop to add all the numbers from 1 to 10, then print the total.\nExpected output:\n55",
              starter: "total = 0\n",
              expectOutput: "55",
              hint: "Inside the loop, do total += i. Print total after the loop.",
              solution: "total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)",
            },
          ],
        },
      ],
    },
    {
      title: "Functions, Lists & Dictionaries",
      lessons: [
        {
          slug: "functions",
          title: "Functions: reusable magic",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "The magic recipe",
              scenes: [
                {
                  caption: "Dadi writes her chai recipe on a card once…",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "👵", x: 30, size: 5, anim: "bounce", say: "Water, tea, milk, sugar!" },
                    { emoji: "📜", x: 65, size: 4, anim: "float", delay: 0.4 },
                  ],
                },
                {
                  caption: "…and the whole family can make chai any time by following the card.",
                  bg: "bg-gradient-to-b from-orange-100 to-orange-50",
                  actors: [
                    { emoji: "☕", x: 25, size: 4, anim: "pop" },
                    { emoji: "☕", x: 50, size: 4, anim: "pop", delay: 0.3 },
                    { emoji: "☕", x: 75, size: 4, anim: "pop", delay: 0.6 },
                  ],
                },
                {
                  caption: "A function is a recipe card for code: write it once, use it again and again.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [{ emoji: "🐍", x: 45, size: 5, anim: "wiggle", say: "def magic():" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Defining a function",
              emoji: "🪄",
              body: [
                "`def` creates a function. Give it a name, brackets and a colon, then indent its code.",
                "Defining a function doesn't run it. You call it by writing its name with brackets.",
              ],
              code: 'def cheer():\n    print("Go team!")\n    print("You can do it!")\n\ncheer()\ncheer()',
            },
            {
              kind: "explain",
              title: "Parameters and return",
              emoji: "📥",
              body: [
                "Parameters are inputs. They go inside the brackets: `def greet(name):`.",
                "`return` sends a result back, so you can store it or print it.",
              ],
              code: 'def area(width, height):\n    return width * height\n\nroom = area(4, 5)\nprint("Room area:", room)',
            },
            {
              kind: "quiz",
              question: "What does this print?",
              code: "def double(n):\n    return n * 2\n\nprint(double(double(3)))",
              options: ["6", "12", "9", "3"],
              answer: 1,
              explain: "double(3) is 6, and double(6) is 12. Functions can use each other's results!",
            },
            {
              kind: "code",
              title: "Greeting machine",
              instructions:
                'Write a function greet(name) that prints "Namaste, <name>!". Then call it for Arjun and Sara.\nExpected output:\nNamaste, Arjun!\nNamaste, Sara!',
              starter: "def greet(name):\n    pass  # your code here\n\ngreet(\"Arjun\")\ngreet(\"Sara\")\n",
              expectOutput: "Namaste, Arjun!\nNamaste, Sara!",
              hint: 'print(f"Namaste, {name}!")',
              solution: 'def greet(name):\n    print(f"Namaste, {name}!")\n\ngreet("Arjun")\ngreet("Sara")',
            },
            {
              kind: "code",
              title: "Temperature converter",
              instructions:
                "Write celsius_to_f(c) that returns c * 9 / 5 + 32. The given code prints the results.\nExpected output:\n212.0\n98.6",
              starter: "def celsius_to_f(c):\n    pass  # return the answer\n\nprint(celsius_to_f(100))\nprint(round(celsius_to_f(37), 1))\n",
              expectOutput: "212.0\n98.6",
              solution: "def celsius_to_f(c):\n    return c * 9 / 5 + 32\n\nprint(celsius_to_f(100))\nprint(round(celsius_to_f(37), 1))",
            },
          ],
        },
        {
          slug: "lists",
          title: "Lists: many things in one",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "The backpack",
              scenes: [
                {
                  caption: "One variable holds one thing. But your school bag holds many things!",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "🎒", x: 30, size: 5, anim: "bounce" },
                    { emoji: "📘", x: 55, size: 3, anim: "pop", delay: 0.3 },
                    { emoji: "✏️", x: 70, size: 3, anim: "pop", delay: 0.5 },
                    { emoji: "🍎", x: 85, size: 3, anim: "pop", delay: 0.7 },
                  ],
                },
                {
                  caption: "A Python list is a backpack: many values, in order, under one name.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [{ emoji: "🐍", x: 45, size: 5, anim: "wiggle", say: "[ 📘, ✏️, 🍎 ]" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Making and reading lists",
              emoji: "📋",
              body: [
                "Square brackets make a list: `bag = [\"book\", \"pencil\", \"apple\"]`.",
                "Indexes start at 0, just like strings: `bag[0]` is \"book\".",
                "`len(bag)` tells you how many items it holds.",
              ],
              code: 'bag = ["book", "pencil", "apple"]\nprint(bag[0])\nprint(bag[-1])\nprint(len(bag))',
            },
            {
              kind: "explain",
              title: "Changing lists",
              emoji: "🛠️",
              body: [
                "`.append(x)` adds an item to the end. `.remove(x)` takes one out.",
                "You can loop over a list with `for item in bag:`.",
                "`sum()`, `max()` and `min()` work on lists of numbers.",
              ],
              code: 'scores = [7, 9, 4]\nscores.append(10)\nfor s in scores:\n    print(s)\nprint("Best:", max(scores))',
            },
            {
              kind: "quiz",
              question: "What does this print?",
              code: 'colours = ["red", "green"]\ncolours.append("blue")\nprint(len(colours), colours[2])',
              options: ["2 green", "3 blue", "3 green", "Error"],
              answer: 1,
              explain: "append adds \"blue\" at the end, so there are 3 items and index 2 is \"blue\".",
            },
            {
              kind: "code",
              title: "Shopping list",
              instructions:
                'Add "milk" and then "eggs" to the list using append, then print each item on its own line.\nExpected output:\nbread\nmilk\neggs',
              starter: 'shopping = ["bread"]\n',
              expectOutput: "bread\nmilk\neggs",
              solution: 'shopping = ["bread"]\nshopping.append("milk")\nshopping.append("eggs")\nfor item in shopping:\n    print(item)',
            },
            {
              kind: "code",
              title: "Class average",
              instructions:
                "Print the total of the marks, then the average (total divided by how many marks there are).\nExpected output:\n340\n85.0",
              starter: "marks = [78, 92, 85, 85]\n",
              expectOutput: "340\n85.0",
              hint: "Use sum(marks) and len(marks).",
              solution: "marks = [78, 92, 85, 85]\nprint(sum(marks))\nprint(sum(marks) / len(marks))",
            },
          ],
        },
        {
          slug: "dictionaries",
          title: "Dictionaries: look-up tables",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Look it up!",
              scenes: [
                {
                  caption: "In a dictionary book you look up a word to find its meaning.",
                  bg: "bg-gradient-to-b from-violet-100 to-violet-50",
                  actors: [
                    { emoji: "📖", x: 35, size: 5, anim: "float" },
                    { emoji: "🔍", x: 65, size: 4, anim: "wiggle", delay: 0.3 },
                  ],
                },
                {
                  caption: "A Python dictionary does the same: look up a key to find its value.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [{ emoji: "🐍", x: 45, size: 5, anim: "bounce", say: "\"cat\" → \"meow\"" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Keys and values",
              emoji: "🗝️",
              body: [
                "Curly brackets make a dictionary of `key: value` pairs.",
                "Read a value with its key in square brackets: `sounds[\"cat\"]`.",
                "Add or change a value the same way: `sounds[\"cow\"] = \"moo\"`.",
              ],
              code: 'sounds = {"cat": "meow", "dog": "woof"}\nprint(sounds["dog"])\nsounds["cow"] = "moo"\nprint(len(sounds))',
            },
            {
              kind: "explain",
              title: "Looping and checking",
              emoji: "🔄",
              body: [
                "`for key, value in d.items():` goes through every pair.",
                "`\"cat\" in sounds` checks if a key exists, so you can avoid errors.",
              ],
              code: 'stock = {"pens": 12, "erasers": 5}\nfor item, count in stock.items():\n    print(item, count)\nprint("rulers" in stock)',
            },
            {
              kind: "quiz",
              question: "What does this print?",
              code: 'ages = {"Ali": 12, "Bea": 13}\nages["Ali"] = 14\nprint(ages["Ali"])',
              options: ["12", "14", "13", "Error"],
              answer: 1,
              explain: "Assigning to an existing key replaces its value, so Ali becomes 14.",
            },
            {
              kind: "code",
              title: "Capital cities",
              instructions:
                'Add Japan with capital Tokyo, then print the capital of India and the capital of Japan.\nExpected output:\nNew Delhi\nTokyo',
              starter: 'capitals = {"India": "New Delhi", "France": "Paris"}\n',
              expectOutput: "New Delhi\nTokyo",
              solution: 'capitals = {"India": "New Delhi", "France": "Paris"}\ncapitals["Japan"] = "Tokyo"\nprint(capitals["India"])\nprint(capitals["Japan"])',
            },
            {
              kind: "code",
              title: "Word counter",
              instructions:
                "Count how many times each fruit appears, using a dictionary. Then print the counts.\nExpected output:\napple 3\nmango 2\nkiwi 1",
              starter:
                'fruits = ["apple", "mango", "apple", "kiwi", "mango", "apple"]\ncounts = {}\nfor f in fruits:\n    pass  # add 1 to counts[f] (start at 0 if it is new)\n\nfor fruit, n in counts.items():\n    print(fruit, n)\n',
              expectOutput: "apple 3\nmango 2\nkiwi 1",
              hint: "if f in counts: counts[f] += 1, else: counts[f] = 1",
              solution:
                'fruits = ["apple", "mango", "apple", "kiwi", "mango", "apple"]\ncounts = {}\nfor f in fruits:\n    if f in counts:\n        counts[f] += 1\n    else:\n        counts[f] = 1\n\nfor fruit, n in counts.items():\n    print(fruit, n)',
            },
          ],
        },
      ],
    },
    {
      title: "Project: Text Adventure",
      lessons: [
        {
          slug: "adventure-design",
          title: "Design your world",
          minutes: 10,
          steps: [
            {
              kind: "story",
              title: "Every game starts on paper",
              scenes: [
                {
                  caption: "Before writing code, game designers sketch a map of the world.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🗺️", x: 35, size: 5, anim: "float" },
                    { emoji: "✏️", x: 65, size: 4, anim: "wiggle", delay: 0.3, say: "Cave here…" },
                  ],
                },
                {
                  caption: "Our adventure: escape a haunted castle by finding the golden key.",
                  bg: "bg-gradient-to-b from-indigo-300 to-indigo-100",
                  actors: [
                    { emoji: "🏰", x: 30, size: 6, anim: "pulse" },
                    { emoji: "👻", x: 60, y: 50, size: 4, anim: "float", delay: 0.4 },
                    { emoji: "🔑", x: 82, size: 3, anim: "spin", delay: 0.8 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Rooms, exits and items",
              emoji: "🚪",
              body: [
                "Each room has a description, exits to other rooms, and maybe an item.",
                "A dictionary of dictionaries stores the whole map neatly. The outer keys are room names.",
              ],
              code:
                'rooms = {\n    "hall":    {"desc": "A dusty hall.", "exits": {"north": "library"}, "item": None},\n    "library": {"desc": "Books everywhere!", "exits": {"south": "hall"}, "item": "key"},\n}\nprint(rooms["library"]["desc"])',
            },
            {
              kind: "puzzle",
              prompt: "Put the game loop in order:",
              items: [
                "Describe the current room",
                "Read the player's command",
                "Move, pick up an item, or show an error",
                "Check if the player has won",
                "Repeat until the game ends",
              ],
              explain: "Almost every adventure game repeats this describe → command → update → check cycle.",
            },
            {
              kind: "quiz",
              question: 'With the rooms dictionary above, what is rooms["hall"]["exits"]["north"]?',
              options: ['"hall"', '"library"', '"north"', "None"],
              answer: 1,
              explain: "The hall's exits dictionary maps \"north\" to the room called \"library\".",
            },
            {
              kind: "code",
              title: "Your first room",
              instructions:
                'Add a "kitchen" room south of the library with the description "It smells of old soup." Then print the kitchen\'s description.\nExpected output:\nIt smells of old soup.',
              starter:
                'rooms = {\n    "hall":    {"desc": "A dusty hall.", "exits": {"north": "library"}, "item": None},\n    "library": {"desc": "Books everywhere!", "exits": {"south": "hall"}, "item": "key"},\n}\n# add the kitchen here\n',
              expectOutput: "It smells of old soup.",
              hint: 'rooms["kitchen"] = {"desc": "It smells of old soup.", "exits": {"north": "library"}, "item": None}',
              solution:
                'rooms = {\n    "hall":    {"desc": "A dusty hall.", "exits": {"north": "library"}, "item": None},\n    "library": {"desc": "Books everywhere!", "exits": {"south": "hall"}, "item": "key"},\n}\nrooms["kitchen"] = {"desc": "It smells of old soup.", "exits": {"north": "library"}, "item": None}\nprint(rooms["kitchen"]["desc"])',
            },
          ],
        },
        {
          slug: "adventure-build",
          title: "Build rooms & inventory",
          minutes: 20,
          steps: [
            {
              kind: "explain",
              title: "Moving between rooms",
              emoji: "🧭",
              body: [
                "Keep the player's position in a variable: `current = \"hall\"`.",
                "To move, look up the direction in the current room's exits. If it isn't there, the way is blocked.",
                "Here the player's commands come from a list, so you can test the game in one go.",
              ],
              code:
                'exits = {"north": "library"}\ncommand = "north"\nif command in exits:\n    print("You go", command)\nelse:\n    print("You can\'t go that way.")',
            },
            {
              kind: "explain",
              title: "The inventory",
              emoji: "🎒",
              body: [
                "The inventory is a list of things the player carries.",
                "When the player types \"take\", move the room's item into the inventory and set the room's item to `None`.",
              ],
              code: 'inventory = []\nroom_item = "key"\nif room_item:\n    inventory.append(room_item)\n    room_item = None\nprint(inventory)',
            },
            {
              kind: "quiz",
              question: 'If current = "hall" and the hall\'s exits are {"north": "library"}, what happens with the command "west"?',
              options: ["The player moves west", "Python crashes", "The game says the way is blocked", "The player goes north"],
              answer: 2,
              explain: "\"west\" is not a key in the exits, so we print a friendly message instead of moving.",
            },
            {
              kind: "code",
              title: "Walk the castle",
              instructions:
                "Finish the loop so the player follows the commands. Print the room name after each move, or \"Blocked!\" if there's no exit that way.\nExpected output:\nlibrary\nBlocked!\nhall",
              starter:
                'rooms = {\n    "hall": {"exits": {"north": "library"}},\n    "library": {"exits": {"south": "hall"}},\n}\ncurrent = "hall"\nfor command in ["north", "east", "south"]:\n    exits = rooms[current]["exits"]\n    # move if possible, then print current; otherwise print Blocked!\n',
              expectOutput: "library\nBlocked!\nhall",
              hint: 'if command in exits:\n        current = exits[command]\n        print(current)\n    else:\n        print("Blocked!")',
              solution:
                'rooms = {\n    "hall": {"exits": {"north": "library"}},\n    "library": {"exits": {"south": "hall"}},\n}\ncurrent = "hall"\nfor command in ["north", "east", "south"]:\n    exits = rooms[current]["exits"]\n    if command in exits:\n        current = exits[command]\n        print(current)\n    else:\n        print("Blocked!")',
            },
            {
              kind: "code",
              title: "Pick it up",
              instructions:
                'Now add the "take" command. When the player takes an item, add it to the inventory and print "Took key". At the end, print the inventory.\nExpected output:\nlibrary\nTook key\n[\'key\']',
              starter:
                'rooms = {\n    "hall": {"exits": {"north": "library"}, "item": None},\n    "library": {"exits": {"south": "hall"}, "item": "key"},\n}\ncurrent = "hall"\ninventory = []\nfor command in ["north", "take"]:\n    room = rooms[current]\n    if command == "take":\n        pass  # pick up the item if there is one\n    elif command in room["exits"]:\n        current = room["exits"][command]\n        print(current)\nprint(inventory)\n',
              expectOutput: "library\nTook key\n['key']",
              hint: 'if room["item"]:\n            inventory.append(room["item"])\n            print("Took", room["item"])\n            room["item"] = None',
              solution:
                'rooms = {\n    "hall": {"exits": {"north": "library"}, "item": None},\n    "library": {"exits": {"south": "hall"}, "item": "key"},\n}\ncurrent = "hall"\ninventory = []\nfor command in ["north", "take"]:\n    room = rooms[current]\n    if command == "take":\n        if room["item"]:\n            inventory.append(room["item"])\n            print("Took", room["item"])\n            room["item"] = None\n    elif command in room["exits"]:\n        current = room["exits"][command]\n        print(current)\nprint(inventory)',
            },
          ],
        },
        {
          slug: "adventure-polish",
          title: "Endings, testing & sharing",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Winning and losing",
              emoji: "🏆",
              body: [
                "An ending is just a condition checked after every command.",
                "Win: the player reaches the door while carrying the key. Lose: they walk into the dragon's den!",
                "Use `break` to end the game loop when an ending happens.",
              ],
              code: 'current = "gate"\ninventory = ["key"]\nif current == "gate" and "key" in inventory:\n    print("You unlock the gate. You escaped!")',
            },
            {
              kind: "explain",
              title: "Testing like a pro",
              emoji: "🧪",
              body: [
                "Testers try every path, including silly commands like \"dance\" or going the wrong way.",
                "A good game never crashes. It replies with a helpful message instead.",
                "Feeding the game a list of commands is a fast way to test the same path again after every change.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Order the steps for testing a change to your game:",
              items: [
                "Make one small change",
                "Run the game with your test commands",
                "Compare what happened with what you expected",
                "Fix anything that went wrong, then test again",
              ],
              explain: "Small change → test → compare → fix. Small steps make bugs easy to find.",
            },
            {
              kind: "code",
              title: "The great escape",
              instructions:
                'Complete the ending check inside the loop. If the player reaches "gate" carrying the key, print "You escaped!" and stop the game.\nExpected output:\nlibrary\nTook key\nhall\ngate\nYou escaped!',
              starter:
                'rooms = {\n    "hall": {"exits": {"north": "library", "east": "gate"}, "item": None},\n    "library": {"exits": {"south": "hall"}, "item": "key"},\n    "gate": {"exits": {"west": "hall"}, "item": None},\n}\ncurrent = "hall"\ninventory = []\nfor command in ["north", "take", "south", "east", "west"]:\n    room = rooms[current]\n    if command == "take" and room["item"]:\n        inventory.append(room["item"])\n        print("Took", room["item"])\n        room["item"] = None\n    elif command in room["exits"]:\n        current = room["exits"][command]\n        print(current)\n    # ending check goes here\n',
              expectOutput: "library\nTook key\nhall\ngate\nYou escaped!",
              hint: 'if current == "gate" and "key" in inventory:\n        print("You escaped!")\n        break',
              solution:
                'rooms = {\n    "hall": {"exits": {"north": "library", "east": "gate"}, "item": None},\n    "library": {"exits": {"south": "hall"}, "item": "key"},\n    "gate": {"exits": {"west": "hall"}, "item": None},\n}\ncurrent = "hall"\ninventory = []\nfor command in ["north", "take", "south", "east", "west"]:\n    room = rooms[current]\n    if command == "take" and room["item"]:\n        inventory.append(room["item"])\n        print("Took", room["item"])\n        room["item"] = None\n    elif command in room["exits"]:\n        current = room["exits"][command]\n        print(current)\n    if current == "gate" and "key" in inventory:\n        print("You escaped!")\n        break',
            },
            {
              kind: "quiz",
              question: "Why does the game loop use break after \"You escaped!\"?",
              options: [
                "To crash the program",
                "So no more commands run after the game is won",
                "To pick up the key",
                "Because every loop needs a break",
              ],
              answer: 1,
              explain: "Once the player wins, the game is over. break stops the loop so the leftover \"west\" command is ignored.",
            },
            {
              kind: "explain",
              title: "Make it yours!",
              emoji: "🌟",
              body: [
                "You've built a real game engine: rooms, movement, inventory and endings.",
                "Try adding a dragon room that ends the game, a second item, or a secret passage.",
                "Show your game to a friend and watch them play. That's what real game designers do!",
              ],
            },
          ],
        },
      ],
    },
  ],
};
