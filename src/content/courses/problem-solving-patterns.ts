import type { Course } from "../types";

export const problemSolvingPatterns: Course = {
  slug: "problem-solving-patterns",
  title: "Problem-Solving Patterns",
  tagline: "Puzzles, patterns and the strategies behind Olympiad-style questions.",
  band: "builders",
  track: "Problem Solving",
  emoji: "🧩",
  hours: 8,
  outcomes: ["Break problems down and spot patterns", "Use searching and sorting strategies", "Trace and test algorithms by hand"],
  project: "Solve a set of 20 logic and coding challenges",
  modules: [
    {
      title: "Thinking Tools",
      lessons: [
        {
          slug: "decomposition",
          title: "Decomposition",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Eating an elephant",
              scenes: [
                {
                  caption: "\"Plan the school sports day\" feels impossible all at once.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🏟️", x: 35, size: 5, anim: "pulse" },
                    { emoji: "😰", x: 70, size: 4, anim: "wiggle", delay: 0.3 },
                  ],
                },
                {
                  caption: "Break it into smaller parts: events, teams, timetable, prizes. Each part is easy!",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🏃", x: 20, size: 3, anim: "pop" },
                    { emoji: "👥", x: 40, size: 3, anim: "pop", delay: 0.3 },
                    { emoji: "🗓️", x: 60, size: 3, anim: "pop", delay: 0.6 },
                    { emoji: "🏅", x: 80, size: 3, anim: "pop", delay: 0.9 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Divide and conquer",
              emoji: "✂️",
              body: [
                "Decomposition means breaking a big problem into smaller sub-problems you can solve one at a time.",
                "In code, each sub-problem often becomes its own function.",
                "Solve the small pieces, then combine them into the full answer.",
              ],
              code: "def total_marks(marks):\n    return sum(marks)\n\ndef average(marks):\n    return total_marks(marks) / len(marks)\n\ndef grade(avg):\n    return \"A\" if avg >= 80 else \"B\"\n\nprint(grade(average([82, 91, 76])))",
            },
            {
              kind: "puzzle",
              prompt: "Decompose \"make a report card\" into ordered steps:",
              items: ["Collect each subject's marks", "Add up the total", "Work out the percentage", "Decide the grade", "Print the report card"],
              explain: "Each step uses the result of the step before. That's decomposition in action.",
            },
            {
              kind: "code",
              title: "Build from small functions",
              instructions:
                "Finish percentage(marks, max_each) and grade(pct): A for 80 and above, B for 60 and above, otherwise C.\nExpected output:\n78.0\nB",
              starter:
                "def percentage(marks, max_each):\n    pass\n\ndef grade(pct):\n    pass\n\npct = percentage([70, 85, 79], 100)\nprint(pct)\nprint(grade(pct))",
              expectOutput: "78.0\nB",
              hint: "percentage: sum(marks) / (max_each * len(marks)) * 100",
              solution:
                'def percentage(marks, max_each):\n    return sum(marks) / (max_each * len(marks)) * 100\n\ndef grade(pct):\n    if pct >= 80:\n        return "A"\n    if pct >= 60:\n        return "B"\n    return "C"\n\npct = percentage([70, 85, 79], 100)\nprint(pct)\nprint(grade(pct))',
            },
          ],
        },
        {
          slug: "pattern-recognition",
          title: "Pattern recognition",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Spot the rule",
              scenes: [
                {
                  caption: "2, 4, 6, 8, … what comes next? You spotted it instantly: add 2!",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "🔢", x: 30, size: 5, anim: "pulse", say: "2, 4, 6, 8…" },
                    { emoji: "💡", x: 70, size: 4, anim: "pop", delay: 0.5, say: "10!" },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Patterns save work",
              emoji: "🔍",
              body: [
                "Pattern recognition means noticing what's the same, or what changes in a regular way.",
                "Common number patterns: add the same amount (arithmetic), multiply by the same amount (geometric), squares (1, 4, 9, 16…).",
                "Once you know the rule, a loop or a formula can produce any term, even the 1000th!",
              ],
              code: "# nth term of 3, 7, 11, 15, …  (start 3, add 4)\nn = 100\nprint(3 + (n - 1) * 4)",
            },
            {
              kind: "quiz",
              question: "What comes next: 1, 3, 9, 27, …?",
              options: ["36", "54", "81", "30"],
              answer: 2,
              explain: "Each term is multiplied by 3: 27 × 3 = 81.",
            },
            {
              kind: "quiz",
              question: "What comes next: 1, 4, 9, 16, 25, …?",
              options: ["30", "36", "34", "49"],
              answer: 1,
              explain: "These are square numbers: 1², 2², 3², 4², 5², so next is 6² = 36.",
            },
            {
              kind: "code",
              title: "Generate the pattern",
              instructions: "Print the first 6 terms of the pattern 5, 8, 11, 14, … on one line, separated by spaces.\nExpected output:\n5 8 11 14 17 20",
              starter: "terms = []\nfor i in range(6):\n    pass  # append the i-th term\nprint(*terms)",
              expectOutput: "5 8 11 14 17 20",
              hint: "The i-th term (counting from 0) is 5 + 3 * i.",
              solution: "terms = []\nfor i in range(6):\n    terms.append(5 + 3 * i)\nprint(*terms)",
            },
            {
              kind: "code",
              title: "Triangle numbers",
              instructions: "Triangle numbers are 1, 3, 6, 10, 15… (each adds the next counting number). Print the 10th triangle number.\nExpected output:\n55",
              starter: "",
              expectOutput: "55",
              hint: "Add 1 + 2 + … + 10 with a loop, or use the formula n * (n + 1) // 2.",
              solution: "n = 10\nprint(n * (n + 1) // 2)",
            },
          ],
        },
        {
          slug: "abstraction",
          title: "Abstraction",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "The metro map",
              scenes: [
                {
                  caption: "A metro map doesn't show every road, tree and building…",
                  bg: "bg-gradient-to-b from-slate-200 to-slate-50",
                  actors: [
                    { emoji: "🏙️", x: 30, size: 5, anim: "pulse" },
                    { emoji: "🌳", x: 60, size: 3, anim: "wiggle", delay: 0.3 },
                    { emoji: "🚗", x: 80, size: 3, anim: "walk", delay: 0.5 },
                  ],
                },
                {
                  caption: "…just stations and lines. Leaving out details makes it easier to use!",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [
                    { emoji: "🚇", x: 30, size: 5, anim: "walk" },
                    { emoji: "🗺️", x: 70, size: 4, anim: "pop", delay: 0.4 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Keep what matters",
              emoji: "🎯",
              body: [
                "Abstraction means ignoring details that don't matter for the problem, and keeping the ones that do.",
                "A word problem about \"Riya buying 3 pens at ₹12 each\" is really just 3 × 12. The names are details.",
                "Functions are abstractions too: you can use `len()` without knowing how it counts.",
              ],
            },
            {
              kind: "quiz",
              question: "To find the shortest metro route, which detail matters?",
              options: ["The colour of the trains", "Which stations connect to which", "The station's architecture", "The weather"],
              answer: 1,
              explain: "Only the connections affect the route. Everything else can be abstracted away.",
            },
            {
              kind: "code",
              title: "One function, many problems",
              instructions:
                "Three word problems are all \"items × price\". Write cost(items, price) once and use it for all three.\nExpected output:\n36\n150\n99",
              starter: "def cost(items, price):\n    pass\n\nprint(cost(3, 12))   # 3 pens at ₹12\nprint(cost(5, 30))   # 5 notebooks at ₹30\nprint(cost(9, 11))   # 9 erasers at ₹11",
              expectOutput: "36\n150\n99",
              solution: "def cost(items, price):\n    return items * price\n\nprint(cost(3, 12))\nprint(cost(5, 30))\nprint(cost(9, 11))",
            },
          ],
        },
      ],
    },
    {
      title: "Search & Sort",
      lessons: [
        {
          slug: "linear-vs-binary-search",
          title: "Linear vs. binary search",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Find page 600",
              scenes: [
                {
                  caption: "Slow way: turn every page from 1 until you reach 600.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🐢", x: 30, size: 4, anim: "walk" },
                    { emoji: "📖", x: 65, size: 5, anim: "pulse", delay: 0.3 },
                  ],
                },
                {
                  caption: "Smart way: open the middle, see if you're too far or not far enough, and halve again.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "🐇", x: 30, size: 4, anim: "bounce" },
                    { emoji: "✂️", x: 65, size: 4, anim: "wiggle", delay: 0.3, say: "Halve it!" },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Two ways to search",
              emoji: "🔎",
              body: [
                "Linear search checks items one by one. It works on any list but can be slow.",
                "Binary search only works on a sorted list. It checks the middle, then throws away the half that can't contain the answer.",
                "For 1,000,000 sorted items, binary search needs at most about 20 checks!",
              ],
            },
            {
              kind: "quiz",
              question: "Why can't binary search work on an unsorted list?",
              options: [
                "It's too slow",
                "It can't tell which half to throw away",
                "Lists can't be halved",
                "It only works on words",
              ],
              answer: 1,
              explain: "The trick depends on order: if the middle is too big, everything after it is too big as well.",
            },
            {
              kind: "code",
              title: "Count the steps",
              instructions:
                "Finish binary_search so it counts how many middles it checks before finding the target.\nExpected output:\nfound in 3 steps",
              starter:
                "nums = [3, 8, 15, 21, 30, 42, 57, 64, 77, 90]\ntarget = 77\nlo, hi = 0, len(nums) - 1\nsteps = 0\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    steps += 1\n    if nums[mid] == target:\n        print(f\"found in {steps} steps\")\n        break\n    # if nums[mid] < target, search the right half; otherwise the left half\n",
              expectOutput: "found in 3 steps",
              hint: "if nums[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1",
              solution:
                "nums = [3, 8, 15, 21, 30, 42, 57, 64, 77, 90]\ntarget = 77\nlo, hi = 0, len(nums) - 1\nsteps = 0\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    steps += 1\n    if nums[mid] == target:\n        print(f\"found in {steps} steps\")\n        break\n    if nums[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1",
            },
            {
              kind: "quiz",
              question: "Each binary-search step halves the list. About how many steps for 1,024 items?",
              options: ["1,024", "512", "10", "100"],
              answer: 2,
              explain: "1024 → 512 → 256 → … → 1 takes 10 halvings, because 2¹⁰ = 1024.",
            },
          ],
        },
        {
          slug: "bubble-and-selection-sort",
          title: "Bubble and selection sort",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Line up by height",
              scenes: [
                {
                  caption: "The class must line up from shortest to tallest. How?",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "🧍", x: 20, size: 5, anim: "bounce" },
                    { emoji: "🧒", x: 40, size: 3, anim: "bounce", delay: 0.2 },
                    { emoji: "🧑", x: 60, size: 4, anim: "bounce", delay: 0.4 },
                    { emoji: "👶", x: 80, size: 2, anim: "bounce", delay: 0.6 },
                  ],
                },
                {
                  caption: "Bubble sort: neighbours swap if they're in the wrong order. Repeat until no swaps!",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [{ emoji: "🔄", x: 45, size: 5, anim: "spin", say: "Swap!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Two simple sorts",
              emoji: "📶",
              body: [
                "Bubble sort: compare each pair of neighbours and swap them if they're out of order. Big values 'bubble' to the end.",
                "Selection sort: find the smallest item, put it first; find the next smallest, put it second; and so on.",
                "Both are easy to understand but slow for big lists. Python's built-in `sorted()` uses a much faster method.",
              ],
              code: "a = [5, 2, 4]\n# one pass of bubble sort\nfor i in range(len(a) - 1):\n    if a[i] > a[i + 1]:\n        a[i], a[i + 1] = a[i + 1], a[i]\nprint(a)  # [2, 4, 5]",
            },
            {
              kind: "puzzle",
              prompt: "Selection sort on [4, 1, 3, 2]. Order the list states:",
              items: ["[4, 1, 3, 2]", "[1, 4, 3, 2]", "[1, 2, 3, 4]"],
              explain: "Swap the smallest (1) to the front, then the next smallest (2) into place. The list is then sorted.",
            },
            {
              kind: "code",
              title: "Bubble sort",
              instructions: "Finish bubble sort by repeating passes until a pass makes no swaps.\nExpected output:\n[1, 3, 4, 7, 9]",
              starter:
                "a = [7, 3, 9, 1, 4]\nswapped = True\nwhile swapped:\n    swapped = False\n    for i in range(len(a) - 1):\n        pass  # swap a[i] and a[i+1] if out of order, and set swapped = True\nprint(a)",
              expectOutput: "[1, 3, 4, 7, 9]",
              hint: "if a[i] > a[i + 1]:\n            a[i], a[i + 1] = a[i + 1], a[i]\n            swapped = True",
              solution:
                "a = [7, 3, 9, 1, 4]\nswapped = True\nwhile swapped:\n    swapped = False\n    for i in range(len(a) - 1):\n        if a[i] > a[i + 1]:\n            a[i], a[i + 1] = a[i + 1], a[i]\n            swapped = True\nprint(a)",
            },
            {
              kind: "code",
              title: "Selection sort",
              instructions: "Finish selection sort: for each position i, find the index of the smallest remaining item and swap it into position i.\nExpected output:\n[2, 5, 6, 8]",
              starter:
                "a = [8, 5, 2, 6]\nfor i in range(len(a)):\n    smallest = i\n    for j in range(i + 1, len(a)):\n        pass  # update smallest if a[j] is smaller\n    a[i], a[smallest] = a[smallest], a[i]\nprint(a)",
              expectOutput: "[2, 5, 6, 8]",
              hint: "if a[j] < a[smallest]:\n            smallest = j",
              solution:
                "a = [8, 5, 2, 6]\nfor i in range(len(a)):\n    smallest = i\n    for j in range(i + 1, len(a)):\n        if a[j] < a[smallest]:\n            smallest = j\n    a[i], a[smallest] = a[smallest], a[i]\nprint(a)",
            },
          ],
        },
        {
          slug: "which-is-faster",
          title: "Which is faster?",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Counting steps, not seconds",
              emoji: "⏱️",
              body: [
                "Computers differ in speed, so we compare algorithms by counting their steps as the input grows.",
                "Linear search on n items: up to n checks. Binary search: about log₂(n) checks.",
                "Bubble and selection sort: about n × n comparisons. Double the list and the work goes up four times!",
              ],
            },
            {
              kind: "code",
              title: "Race them",
              instructions: "Count the checks each search needs to find the last item in a sorted list of 1000 numbers.\nExpected output:\nlinear: 1000\nbinary: 10",
              starter:
                "nums = list(range(1000))\ntarget = 999\n\n# linear search\nlinear = 0\nfor x in nums:\n    linear += 1\n    if x == target:\n        break\n\n# binary search\nbinary = 0\nlo, hi = 0, len(nums) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    binary += 1\n    if nums[mid] == target:\n        break\n    if nums[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1\n\nprint(\"linear:\", linear)\nprint(\"binary:\", binary)",
              expectOutput: "linear: 1000\nbinary: 10",
              solution:
                "nums = list(range(1000))\ntarget = 999\n\nlinear = 0\nfor x in nums:\n    linear += 1\n    if x == target:\n        break\n\nbinary = 0\nlo, hi = 0, len(nums) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    binary += 1\n    if nums[mid] == target:\n        break\n    if nums[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1\n\nprint(\"linear:\", linear)\nprint(\"binary:\", binary)",
            },
            {
              kind: "quiz",
              question: "Bubble sort takes about n × n comparisons. Going from 100 to 200 items, the work becomes about…",
              options: ["The same", "2 times more", "4 times more", "100 times more"],
              answer: 2,
              explain: "200 × 200 = 40,000 vs 100 × 100 = 10,000: four times as much work.",
            },
            {
              kind: "puzzle",
              prompt: "Order from fewest to most steps for a big list:",
              items: ["Binary search (log n)", "Linear search (n)", "Bubble sort (n × n)"],
              explain: "log n grows slowest, n grows steadily, and n × n explodes quickly.",
            },
          ],
        },
      ],
    },
    {
      title: "Challenge Arena",
      lessons: [
        {
          slug: "logic-grid-puzzles",
          title: "Logic grid puzzles",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Who owns the parrot?",
              scenes: [
                {
                  caption: "Aman, Bela and Chirag each own one pet: a cat, a dog or a parrot.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🐈", x: 25, size: 4, anim: "walk" },
                    { emoji: "🐕", x: 50, size: 4, anim: "bounce", delay: 0.3 },
                    { emoji: "🦜", x: 75, size: 4, anim: "float", delay: 0.6 },
                  ],
                },
                {
                  caption: "Clue 1: Aman is allergic to fur. Clue 2: Bela's pet doesn't bark.",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [{ emoji: "🕵️", x: 45, size: 5, anim: "wiggle", say: "Let's deduce!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Elimination",
              emoji: "❌",
              body: [
                "Make a grid of people × options. Each clue lets you cross out impossible boxes.",
                "Aman is allergic to fur, so no cat and no dog. Aman has the parrot!",
                "Bela's pet doesn't bark, so not the dog. With the parrot gone, Bela has the cat, and Chirag has the dog.",
              ],
            },
            {
              kind: "quiz",
              question: "Who owns the dog?",
              options: ["Aman", "Bela", "Chirag", "Nobody"],
              answer: 2,
              explain: "Aman has the parrot and Bela has the cat, so the dog belongs to Chirag.",
            },
            {
              kind: "code",
              title: "Let the computer try everything",
              instructions:
                "Computers can solve logic puzzles by brute force: try every arrangement and keep the one that fits all clues. Add both clues to the if statement.\nExpected output:\n{'Aman': 'parrot', 'Bela': 'cat', 'Chirag': 'dog'}",
              starter:
                "from itertools import permutations\npeople = [\"Aman\", \"Bela\", \"Chirag\"]\nfor pets in permutations([\"cat\", \"dog\", \"parrot\"]):\n    owner = dict(zip(people, pets))\n    # clue 1: Aman's pet is not furry (not cat or dog)\n    # clue 2: Bela's pet is not the dog\n    if True:\n        print(owner)",
              expectOutput: "{'Aman': 'parrot', 'Bela': 'cat', 'Chirag': 'dog'}",
              hint: 'if owner["Aman"] == "parrot" and owner["Bela"] != "dog":',
              solution:
                "from itertools import permutations\npeople = [\"Aman\", \"Bela\", \"Chirag\"]\nfor pets in permutations([\"cat\", \"dog\", \"parrot\"]):\n    owner = dict(zip(people, pets))\n    if owner[\"Aman\"] not in (\"cat\", \"dog\") and owner[\"Bela\"] != \"dog\":\n        print(owner)",
            },
          ],
        },
        {
          slug: "number-puzzles-in-python",
          title: "Number puzzles in Python",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Olympiad favourites",
              emoji: "🔢",
              body: [
                "Many puzzles ask about digits, divisibility or special numbers.",
                "Useful tools: `n % 10` gives the last digit, `n // 10` removes it, and `str(n)` lets you loop over digits.",
              ],
              code: "n = 4821\nprint(n % 10)      # 1\nprint(n // 10)     # 482\nprint(sum(int(d) for d in str(n)))  # 15",
            },
            {
              kind: "code",
              title: "Digit sum",
              instructions: "Print the sum of the digits of 98765.\nExpected output:\n35",
              starter: "n = 98765\n",
              expectOutput: "35",
              solution: "n = 98765\nprint(sum(int(d) for d in str(n)))",
            },
            {
              kind: "code",
              title: "Palindrome numbers",
              instructions: "A palindrome reads the same backwards (like 121). Print every palindrome between 100 and 200 on one line.\nExpected output:\n101 111 121 131 141 151 161 171 181 191",
              starter: "found = []\nfor n in range(100, 201):\n    pass\nprint(*found)",
              expectOutput: "101 111 121 131 141 151 161 171 181 191",
              hint: "str(n) == str(n)[::-1] checks if n is a palindrome.",
              solution: "found = []\nfor n in range(100, 201):\n    if str(n) == str(n)[::-1]:\n        found.append(n)\nprint(*found)",
            },
            {
              kind: "code",
              title: "Prime finder",
              instructions: "A prime has exactly two factors: 1 and itself. Print the primes below 30.\nExpected output:\n2 3 5 7 11 13 17 19 23 29",
              starter: "def is_prime(n):\n    pass\n\nprint(*[n for n in range(30) if is_prime(n)])",
              expectOutput: "2 3 5 7 11 13 17 19 23 29",
              hint: "Return False for n < 2. Then check every d from 2 up to n - 1: if n % d == 0, it isn't prime.",
              solution:
                "def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0:\n            return False\n    return True\n\nprint(*[n for n in range(30) if is_prime(n)])",
            },
            {
              kind: "quiz",
              question: "To test if 97 is prime, why is checking divisors up to √97 (about 9.8) enough?",
              options: [
                "Because 97 is odd",
                "Any factor bigger than √97 pairs with one smaller than √97, which we'd already have found",
                "Because 10 is a round number",
                "It isn't enough",
              ],
              answer: 1,
              explain: "Factors come in pairs (a × b = n). If both were bigger than √n, their product would be bigger than n.",
            },
          ],
        },
        {
          slug: "timed-challenge-set",
          title: "Timed challenge set",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Challenge mode",
              emoji: "⏱️",
              body: [
                "Time to use every tool: decompose, spot the pattern, abstract, then choose a fast method.",
                "Try to solve each challenge before peeking at the hint. Aim for 10 minutes in total!",
              ],
            },
            {
              kind: "code",
              title: "Challenge 1: FizzBuzz",
              instructions:
                "For 1 to 15: print Fizz for multiples of 3, Buzz for multiples of 5, FizzBuzz for multiples of both, otherwise the number. Print them on one line.\nExpected output:\n1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz",
              starter: "out = []\nfor n in range(1, 16):\n    pass\nprint(*out)",
              expectOutput: "1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz",
              hint: "Check the 'both' case (n % 15 == 0) first.",
              solution:
                'out = []\nfor n in range(1, 16):\n    if n % 15 == 0:\n        out.append("FizzBuzz")\n    elif n % 3 == 0:\n        out.append("Fizz")\n    elif n % 5 == 0:\n        out.append("Buzz")\n    else:\n        out.append(n)\nprint(*out)',
            },
            {
              kind: "code",
              title: "Challenge 2: second largest",
              instructions: "Print the second-largest different value in the list.\nExpected output:\n42",
              starter: "nums = [17, 42, 8, 63, 42, 5, 63]\n",
              expectOutput: "42",
              hint: "set(nums) removes duplicates. Then sort it.",
              solution: "nums = [17, 42, 8, 63, 42, 5, 63]\nprint(sorted(set(nums))[-2])",
            },
            {
              kind: "code",
              title: "Challenge 3: staircase ways",
              instructions:
                "You climb 1 or 2 steps at a time. Ways to climb n steps follow a pattern: 1, 2, 3, 5, 8… (each is the sum of the two before). How many ways to climb 10 steps?\nExpected output:\n89",
              starter: "",
              expectOutput: "89",
              hint: "Start with a, b = 1, 2 for 1 and 2 steps, then repeat a, b = b, a + b.",
              solution: "a, b = 1, 2\nfor _ in range(10 - 2):\n    a, b = b, a + b\nprint(b)",
            },
            {
              kind: "quiz",
              question: "Which thinking tool did Challenge 3 rely on most?",
              options: ["Sorting", "Pattern recognition", "Binary search", "Brute force"],
              answer: 1,
              explain: "Spotting that each answer is the sum of the previous two turned a hard problem into a short loop.",
            },
            {
              kind: "explain",
              title: "Champion thinker!",
              emoji: "🏅",
              body: [
                "You've practised decomposition, patterns, abstraction, searching, sorting and logic: the toolkit of every Olympiad solver.",
                "Keep a puzzle notebook. Write down which tool cracked each problem, and you'll get faster every week.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
