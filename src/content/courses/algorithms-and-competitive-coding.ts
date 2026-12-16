import type { Course } from "../types";

export const algorithmsAndCompetitiveCoding: Course = {
  slug: "algorithms-and-competitive-coding",
  title: "Algorithms & Competitive Coding",
  tagline: "Data structures and algorithms for Olympiads, contests and future interviews.",
  band: "creators",
  track: "Problem Solving",
  emoji: "🏆",
  hours: 16,
  outcomes: ["Use stacks, queues, maps and trees", "Analyse time complexity (Big-O)", "Apply recursion and greedy strategies", "Solve contest problems"],
  project: "Complete a 30-problem contest ladder",
  modules: [
    {
      title: "Foundations",
      lessons: [
        {
          slug: "big-o-made-visual",
          title: "Big-O made visual",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "The growing queue",
              scenes: [
                {
                  caption: "Greeting each guest takes 1 second. 10 guests → 10 s. 1,000 guests → 1,000 s. That's O(n).",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "🧍", x: 20, size: 3, anim: "walk" },
                    { emoji: "🧍", x: 35, size: 3, anim: "walk", delay: 0.2 },
                    { emoji: "🧍", x: 50, size: 3, anim: "walk", delay: 0.4 },
                    { emoji: "👋", x: 80, size: 4, anim: "wiggle" },
                  ],
                },
                {
                  caption: "Every guest shaking hands with every other guest? 1,000 guests → about 500,000 handshakes. That's O(n²)!",
                  bg: "bg-gradient-to-b from-rose-100 to-rose-50",
                  actors: [{ emoji: "🤝", x: 45, size: 6, anim: "pulse", say: "So many!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "How work grows",
              emoji: "📈",
              body: [
                "Big-O describes how the number of steps grows as the input size n grows, ignoring constant factors.",
                "O(1): constant (look up a list item by index). O(log n): halving (binary search). O(n): one pass. O(n log n): good sorting. O(n²): nested loops.",
                "Contest rule of thumb: about 10⁸ simple operations per second. With n = 10⁵, O(n²) = 10¹⁰ is too slow, but O(n log n) is fine.",
              ],
            },
            {
              kind: "quiz",
              question: "What is the Big-O of two nested loops that each run n times?",
              options: ["O(n)", "O(2n)", "O(n²)", "O(log n)"],
              answer: 2,
              explain: "The inner loop runs n times for each of the n outer iterations: n × n.",
            },
            {
              kind: "code",
              title: "Count the operations",
              instructions: "Count the steps of a single loop and of a nested loop for n = 100.\nExpected output:\n100\n10000",
              starter: "n = 100\nsingle = 0\nnested = 0\n",
              expectOutput: "100\n10000",
              solution: "n = 100\nsingle = 0\nnested = 0\nfor i in range(n):\n    single += 1\nfor i in range(n):\n    for j in range(n):\n        nested += 1\nprint(single)\nprint(nested)",
            },
          ],
        },
        {
          slug: "arrays-and-strings",
          title: "Arrays and strings",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Two-pointer and prefix-sum tricks",
              emoji: "👉",
              body: [
                "Two pointers: start one index at each end and move them inward. Great for palindromes and pair sums in sorted arrays: O(n) instead of O(n²).",
                "Prefix sums: pre[i] = sum of the first i items. Then any range sum is pre[r] − pre[l], in O(1).",
              ],
              code: "a = [3, 1, 4, 1, 5]\npre = [0]\nfor x in a:\n    pre.append(pre[-1] + x)\nprint(pre[4] - pre[1])  # 1 + 4 + 1 = 6",
            },
            {
              kind: "code",
              title: "Pair sum with two pointers",
              instructions: "The list is sorted. Find a pair adding to 17 using two pointers, and print it.\nExpected output:\n3 14",
              starter: "a = [1, 3, 4, 6, 9, 11, 14]\ntarget = 17\ni, j = 0, len(a) - 1\n",
              expectOutput: "3 14",
              hint: "If a[i] + a[j] is too small, move i right; if too big, move j left.",
              solution: "a = [1, 3, 4, 6, 9, 11, 14]\ntarget = 17\ni, j = 0, len(a) - 1\nwhile i < j:\n    s = a[i] + a[j]\n    if s == target:\n        print(a[i], a[j])\n        break\n    if s < target:\n        i += 1\n    else:\n        j -= 1",
            },
            {
              kind: "code",
              title: "Range sums",
              instructions: "Build prefix sums, then answer each (l, r) query: the sum of a[l..r] inclusive.\nExpected output:\n10\n11\n2",
              starter: "a = [2, 7, 1, 8, 2, 8]\nqueries = [(0, 2), (2, 4), (4, 4)]\n",
              expectOutput: "10\n11\n2",
              solution: "a = [2, 7, 1, 8, 2, 8]\nqueries = [(0, 2), (2, 4), (4, 4)]\npre = [0]\nfor x in a:\n    pre.append(pre[-1] + x)\nfor l, r in queries:\n    print(pre[r + 1] - pre[l])",
            },
          ],
        },
        {
          slug: "hash-maps",
          title: "Hash maps",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Instant look-ups",
              emoji: "🗝️",
              body: [
                "A hash map (Python dict or set) finds a key in O(1) on average, without scanning a list.",
                "Classic pattern: \"have I seen this before?\" Store what you've seen in a set as you go.",
                "Two-sum in O(n): for each x, check if target − x is already in the set.",
              ],
            },
            {
              kind: "code",
              title: "Two-sum in one pass",
              instructions: "The list is NOT sorted. Print the first pair (earlier number first) that sums to 10, using a set.\nExpected output:\n3 7",
              starter: "a = [5, 3, 8, 1, 7, 2]\ntarget = 10\nseen = set()\n",
              expectOutput: "3 7",
              solution: "a = [5, 3, 8, 1, 7, 2]\ntarget = 10\nseen = set()\nfor x in a:\n    if target - x in seen:\n        print(target - x, x)\n        break\n    seen.add(x)",
            },
            {
              kind: "code",
              title: "First repeated character",
              instructions: "Print the first character that appears for the second time.\nExpected output:\nr",
              starter: 's = "programming"\n',
              expectOutput: "r",
              solution: 's = "programming"\nseen = set()\nfor ch in s:\n    if ch in seen:\n        print(ch)\n        break\n    seen.add(ch)',
            },
            {
              kind: "quiz",
              question: "Checking `x in my_list` vs `x in my_set` for a million items: which is faster, and why?",
              options: ["The list, because it's ordered", "The set: hashing finds x directly instead of scanning", "Same speed", "Neither works"],
              answer: 1,
              explain: "List membership is O(n); set membership is O(1) on average.",
            },
          ],
        },
      ],
    },
    {
      title: "Structures",
      lessons: [
        {
          slug: "stacks-and-queues",
          title: "Stacks and queues",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "LIFO and FIFO",
              emoji: "🥞",
              body: [
                "Stack: last in, first out, like a pile of plates. Python: `append()` and `pop()`.",
                "Queue: first in, first out, like a ticket line. Python: `collections.deque` with `append()` and `popleft()`.",
                "Stacks power undo buttons and bracket matching; queues power breadth-first search and task scheduling.",
              ],
            },
            {
              kind: "code",
              title: "Balanced brackets",
              instructions: "Use a stack to check if each string's brackets are balanced.\nExpected output:\nTrue\nFalse\nFalse",
              starter: 'def balanced(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    pass\n\nprint(balanced("{[()()]}"))\nprint(balanced("([)]"))\nprint(balanced("(("))',
              expectOutput: "True\nFalse\nFalse",
              hint: "Push opening brackets. For a closing one, the stack top must be its partner. At the end, the stack must be empty.",
              solution: 'def balanced(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack\n\nprint(balanced("{[()()]}"))\nprint(balanced("([)]"))\nprint(balanced("(("))',
            },
            {
              kind: "code",
              title: "Ticket queue",
              instructions: "Serve people in order: print each name as it leaves the queue.\nExpected output:\nAsha\nDev\nLia",
              starter: 'from collections import deque\nq = deque()\nfor name in ["Asha", "Dev", "Lia"]:\n    q.append(name)\n',
              expectOutput: "Asha\nDev\nLia",
              solution: 'from collections import deque\nq = deque()\nfor name in ["Asha", "Dev", "Lia"]:\n    q.append(name)\nwhile q:\n    print(q.popleft())',
            },
          ],
        },
        {
          slug: "recursion",
          title: "Recursion",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "A function that calls itself",
              emoji: "🪆",
              body: [
                "Recursion solves a problem by solving a smaller version of the same problem.",
                "Every recursive function needs a base case (when to stop) and a recursive case (a smaller call).",
                "Without a base case, it calls itself forever and crashes.",
              ],
              code: "def factorial(n):\n    if n == 0:        # base case\n        return 1\n    return n * factorial(n - 1)  # recursive case\n\nprint(factorial(5))  # 120",
            },
            {
              kind: "code",
              title: "Sum of digits, recursively",
              instructions: "Write digit_sum(n) recursively: the last digit + digit_sum of the rest.\nExpected output:\n15\n0",
              starter: "def digit_sum(n):\n    pass\n\nprint(digit_sum(12345))\nprint(digit_sum(0))",
              expectOutput: "15\n0",
              solution: "def digit_sum(n):\n    if n == 0:\n        return 0\n    return n % 10 + digit_sum(n // 10)\n\nprint(digit_sum(12345))\nprint(digit_sum(0))",
            },
            {
              kind: "code",
              title: "All subsets",
              instructions: "Generate every subset of [1, 2, 3] recursively (each item is either taken or skipped).\nExpected output:\n[[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]]",
              starter: "def subsets(items):\n    pass\n\nprint(subsets([1, 2, 3]))",
              expectOutput: "[[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]]",
              hint: "Base: [] → [[]]. Otherwise: rest = subsets(items[1:]); return rest + [[items[0]] + s for s in rest].",
              solution: "def subsets(items):\n    if not items:\n        return [[]]\n    rest = subsets(items[1:])\n    return rest + [[items[0]] + s for s in rest]\n\nprint(subsets([1, 2, 3]))",
            },
          ],
        },
        {
          slug: "trees-and-graphs",
          title: "Trees and graphs",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Nodes and edges",
              emoji: "🕸️",
              body: [
                "A graph is nodes (places, people) connected by edges (roads, friendships). A tree is a connected graph with no cycles.",
                "Store a graph as an adjacency list: a dict mapping each node to its neighbours.",
                "BFS (a queue) explores level by level and finds shortest paths in unweighted graphs. DFS (a stack or recursion) goes deep first.",
              ],
              code: 'graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}',
            },
            {
              kind: "code",
              title: "Shortest path with BFS",
              instructions: "Find the fewest metro stops from Home to School.\nExpected output:\n3",
              starter:
                'from collections import deque\ngraph = {\n    "Home": ["Market", "Park"],\n    "Market": ["Home", "Library"],\n    "Park": ["Home", "Stadium"],\n    "Library": ["Market", "School"],\n    "Stadium": ["Park"],\n    "School": ["Library"],\n}\ndist = {"Home": 0}\nq = deque(["Home"])\n',
              expectOutput: "3",
              hint: "Pop a node; for each neighbour not in dist, set dist[nb] = dist[node] + 1 and append it.",
              solution:
                'from collections import deque\ngraph = {\n    "Home": ["Market", "Park"],\n    "Market": ["Home", "Library"],\n    "Park": ["Home", "Stadium"],\n    "Library": ["Market", "School"],\n    "Stadium": ["Park"],\n    "School": ["Library"],\n}\ndist = {"Home": 0}\nq = deque(["Home"])\nwhile q:\n    node = q.popleft()\n    for nb in graph[node]:\n        if nb not in dist:\n            dist[nb] = dist[node] + 1\n            q.append(nb)\nprint(dist["School"])',
            },
            {
              kind: "quiz",
              question: "Which search guarantees the fewest edges to a target in an unweighted graph?",
              options: ["DFS", "BFS", "Random walk", "Binary search"],
              answer: 1,
              explain: "BFS visits all nodes at distance 1, then 2, and so on, so the first time it reaches the target is the shortest.",
            },
          ],
        },
      ],
    },
    {
      title: "Strategies",
      lessons: [
        {
          slug: "greedy",
          title: "Greedy",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Take the best choice now",
              emoji: "🍰",
              body: [
                "A greedy algorithm makes the locally best choice at each step and never looks back.",
                "It's fast and simple, but only correct for some problems. You must be able to argue why the greedy choice is safe.",
                "Classic: to fit the most activities into a day, always pick the one that finishes earliest.",
              ],
            },
            {
              kind: "code",
              title: "Activity selection",
              instructions: "Sort activities by end time; take each one that starts after the last chosen one ends. Print how many fit.\nExpected output:\n3",
              starter: "acts = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11)]\n",
              expectOutput: "3",
              solution: "acts = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11)]\ncount, end = 0, -1\nfor s, e in sorted(acts, key=lambda a: a[1]):\n    if s >= end:\n        count += 1\n        end = e\nprint(count)",
            },
            {
              kind: "quiz",
              question: "Coins {1, 3, 4}, make 6 with the fewest coins. Greedy (biggest first) picks 4+1+1. Is that optimal?",
              options: ["Yes", "No: 3+3 uses only 2 coins", "There's no way to make 6", "Greedy is always optimal"],
              answer: 1,
              explain: "Greedy fails here. Problems like this need dynamic programming.",
            },
          ],
        },
        {
          slug: "binary-search-on-answers",
          title: "Binary search on answers",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Search the answer, not the array",
              emoji: "🎯",
              body: [
                "If you can check \"is X good enough?\" and the answer flips only once (no, no, …, yes, yes), you can binary search for the smallest good X.",
                "Example: the smallest reading speed that finishes all chapters in H hours.",
                "This turns many optimisation problems into O(n log(range)) solutions.",
              ],
            },
            {
              kind: "code",
              title: "Minimum reading speed",
              instructions: "Chapters have these pages. At speed k pages/hour, a chapter takes ceil(pages/k) hours. Find the smallest k that finishes within 8 hours.\nExpected output:\n4",
              starter:
                "pages = [3, 6, 7, 11]\nH = 8\n\ndef hours(k):\n    return sum((p + k - 1) // k for p in pages)\n\nlo, hi = 1, max(pages)\n",
              expectOutput: "4",
              hint: "while lo < hi: mid = (lo + hi) // 2; if hours(mid) <= H: hi = mid, else lo = mid + 1",
              solution: "pages = [3, 6, 7, 11]\nH = 8\n\ndef hours(k):\n    return sum((p + k - 1) // k for p in pages)\n\nlo, hi = 1, max(pages)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if hours(mid) <= H:\n        hi = mid\n    else:\n        lo = mid + 1\nprint(lo)",
            },
          ],
        },
        {
          slug: "intro-to-dynamic-programming",
          title: "Intro to dynamic programming",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Remember, don't recompute",
              emoji: "🧠",
              body: [
                "Dynamic programming (DP) solves a problem by combining answers to smaller overlapping sub-problems, storing each answer so it's computed once.",
                "Steps: define the state (dp[i] means…), the transition (how dp[i] uses smaller states), and the base cases.",
                "Coin change: dp[x] = fewest coins to make x = 1 + min(dp[x − c]) over coins c.",
              ],
            },
            {
              kind: "code",
              title: "Coin change",
              instructions: "Find the fewest coins from {1, 3, 4} to make 6.\nExpected output:\n2",
              starter: "coins = [1, 3, 4]\ntarget = 6\nINF = float('inf')\ndp = [0] + [INF] * target\n",
              expectOutput: "2",
              solution: "coins = [1, 3, 4]\ntarget = 6\nINF = float('inf')\ndp = [0] + [INF] * target\nfor x in range(1, target + 1):\n    for c in coins:\n        if c <= x:\n            dp[x] = min(dp[x], dp[x - c] + 1)\nprint(dp[target])",
            },
            {
              kind: "code",
              title: "Grid paths",
              instructions: "Moving only right or down, count the paths from the top-left to the bottom-right of a 4 × 4 grid.\nExpected output:\n20",
              starter: "n = 4\ndp = [[1] * n for _ in range(n)]\n",
              expectOutput: "20",
              hint: "For cells not in the first row or column: dp[r][c] = dp[r-1][c] + dp[r][c-1].",
              solution: "n = 4\ndp = [[1] * n for _ in range(n)]\nfor r in range(1, n):\n    for c in range(1, n):\n        dp[r][c] = dp[r - 1][c] + dp[r][c - 1]\nprint(dp[n - 1][n - 1])",
            },
            {
              kind: "explain",
              title: "Contest ready!",
              emoji: "🏆",
              body: [
                "You've met Big-O, hashing, stacks, queues, recursion, graphs, greedy, binary search on answers and DP: the core contest toolkit.",
                "Next: practise on judge sites (for example, the Indian Computing Olympiad's practice problems), starting easy and climbing a ladder of 30 problems.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
