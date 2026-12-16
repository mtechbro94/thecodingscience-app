import type { Course } from "../types";

// Note: case-file datasets are small SAMPLE data made up for practice, not real records.
export const dataDetectives: Course = {
  slug: "data-detectives",
  title: "Data Detectives",
  tagline: "Solve mysteries with data: clean it, chart it and tell its story with Python.",
  band: "creators",
  track: "Data Science",
  emoji: "🕵️",
  hours: 12,
  outcomes: ["Load and clean data with pandas", "Visualise with charts", "Answer questions with statistics", "Present findings clearly"],
  project: "Analyse cricket, weather or exam data and present a report",
  modules: [
    {
      title: "Data Basics",
      lessons: [
        {
          slug: "what-is-data",
          title: "What is data?",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "The case of the missing lunchboxes",
              scenes: [
                {
                  caption: "Lunchboxes keep vanishing from Class 9B. The detective starts collecting clues.",
                  bg: "bg-gradient-to-b from-slate-300 to-slate-100",
                  actors: [
                    { emoji: "🕵️", x: 30, size: 5, anim: "walk" },
                    { emoji: "🍱", x: 70, size: 4, anim: "wiggle", delay: 0.4, say: "Gone!" },
                  ],
                },
                {
                  caption: "Day, time, which box, who was nearby… Every clue is a piece of data.",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "📅", x: 20, size: 3, anim: "pop" },
                    { emoji: "⏰", x: 40, size: 3, anim: "pop", delay: 0.3 },
                    { emoji: "📋", x: 60, size: 3, anim: "pop", delay: 0.6 },
                    { emoji: "🔍", x: 80, size: 3, anim: "pop", delay: 0.9 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Rows, columns and types",
              emoji: "📊",
              body: [
                "Data is recorded facts. Most data lives in tables: each row is one record, each column is one property.",
                "Numerical data can be measured (height, runs, temperature). Categorical data is labels (city, colour, team).",
                "A good question decides which data you need: \"Which day do most lunchboxes vanish?\" needs the day of each incident.",
              ],
            },
            {
              kind: "quiz",
              question: "Which of these is categorical data?",
              options: ["Temperature in °C", "Number of runs", "Favourite sport", "Height in cm"],
              answer: 2,
              explain: "Favourite sport is a label, not a measurement.",
            },
            {
              kind: "code",
              title: "Count the clues",
              instructions: "Each item is the day a lunchbox vanished. Count incidents per day and print the busiest day.\nExpected output:\nFri",
              starter: 'days = ["Mon", "Fri", "Wed", "Fri", "Tue", "Fri", "Mon"]\ncounts = {}\n',
              expectOutput: "Fri",
              hint: "Build counts with counts[d] = counts.get(d, 0) + 1, then max(counts, key=counts.get).",
              solution: 'days = ["Mon", "Fri", "Wed", "Fri", "Tue", "Fri", "Mon"]\ncounts = {}\nfor d in days:\n    counts[d] = counts.get(d, 0) + 1\nprint(max(counts, key=counts.get))',
            },
          ],
        },
        {
          slug: "tables-with-pandas",
          title: "Tables with pandas",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Meet pandas",
              emoji: "🐼",
              body: [
                "pandas is the most popular Python library for tables. A table is called a DataFrame.",
                "`pd.read_csv(\"file.csv\")` loads a spreadsheet file. `df.head()` shows the first rows.",
                "`df[\"runs\"]` selects one column. `df[df[\"runs\"] > 50]` keeps only rows that match a condition.",
              ],
              code: 'import pandas as pd\ndf = pd.read_csv("scores.csv")\nprint(df.head())\nprint(df["runs"].mean())\nprint(df[df["runs"] > 50])',
            },
            {
              kind: "explain",
              title: "Tables without pandas",
              emoji: "📋",
              body: [
                "Our in-browser Python doesn't include pandas, so we'll practise the same ideas with a list of dictionaries: one dictionary per row.",
                "Selecting a column = a list comprehension. Filtering rows = an if inside it.",
              ],
              code: 'rows = [\n    {"name": "Asha", "runs": 64},\n    {"name": "Dev", "runs": 12},\n]\nprint([r["runs"] for r in rows])\nprint([r["name"] for r in rows if r["runs"] > 50])',
            },
            {
              kind: "quiz",
              question: 'In pandas, what does df[df["age"] > 14] return?',
              options: ["Only the age column", "Only the rows where age is over 14", "The number 14", "The first 14 rows"],
              answer: 1,
              explain: "A condition inside the brackets filters rows.",
            },
            {
              kind: "code",
              title: "Filter and select",
              instructions: "Print the names of students who scored at least 80, then the class average.\nExpected output:\n['Asha', 'Imran']\n74.0",
              starter:
                'rows = [\n    {"name": "Asha", "score": 91},\n    {"name": "Dev", "score": 58},\n    {"name": "Imran", "score": 80},\n    {"name": "Lia", "score": 67},\n]\n',
              expectOutput: "['Asha', 'Imran']\n74.0",
              solution:
                'rows = [\n    {"name": "Asha", "score": 91},\n    {"name": "Dev", "score": 58},\n    {"name": "Imran", "score": 80},\n    {"name": "Lia", "score": 67},\n]\nprint([r["name"] for r in rows if r["score"] >= 80])\nscores = [r["score"] for r in rows]\nprint(sum(scores) / len(scores))',
            },
          ],
        },
        {
          slug: "cleaning-messy-data",
          title: "Cleaning messy data",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Real data is messy",
              emoji: "🧹",
              body: [
                "Missing values, typos (\"Dehli\"), extra spaces, mixed capitals and impossible numbers (age 250) are all common.",
                "Cleaning means fixing or removing these before analysing. Analysts often spend most of their time here!",
                "In pandas: `df.dropna()` removes missing rows, `df[\"city\"].str.strip().str.title()` tidies text, `df.drop_duplicates()` removes repeats.",
              ],
            },
            {
              kind: "quiz",
              question: "A survey says a student is 250 years old. What should you do?",
              options: ["Keep it, it's data", "Treat it as an error: fix it if possible, otherwise remove it", "Change everyone's age to 250", "Delete the whole dataset"],
              answer: 1,
              explain: "Impossible values would distort averages. Fix or remove them, and note what you did.",
            },
            {
              kind: "code",
              title: "Tidy the cities",
              instructions: "Clean each city: strip spaces and use title case. Skip empty entries. Print the unique cities, sorted.\nExpected output:\n['Jammu', 'Pune', 'Srinagar']",
              starter: 'cities = ["  srinagar", "JAMMU ", "", "Pune", "srinagar ", None]\n',
              expectOutput: "['Jammu', 'Pune', 'Srinagar']",
              hint: "Skip c if not c or not c.strip(). Use a set for unique values.",
              solution: 'cities = ["  srinagar", "JAMMU ", "", "Pune", "srinagar ", None]\nclean = set()\nfor c in cities:\n    if c and c.strip():\n        clean.add(c.strip().title())\nprint(sorted(clean))',
            },
            {
              kind: "code",
              title: "Remove impossible values",
              instructions: "Keep only ages between 10 and 19 (inclusive), then print the cleaned list and its average.\nExpected output:\n[14, 15, 13, 16]\n14.5",
              starter: "ages = [14, 15, 250, 13, -1, 16]\n",
              expectOutput: "[14, 15, 13, 16]\n14.5",
              solution: "ages = [14, 15, 250, 13, -1, 16]\nclean = [a for a in ages if 10 <= a <= 19]\nprint(clean)\nprint(sum(clean) / len(clean))",
            },
          ],
        },
      ],
    },
    {
      title: "Seeing Patterns",
      lessons: [
        {
          slug: "bar-line-and-scatter-charts",
          title: "Bar, line and scatter charts",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Pick the right chart",
              emoji: "📈",
              body: [
                "Bar chart: compare categories (runs by player, votes by party).",
                "Line chart: show change over time (temperature each month).",
                "Scatter plot: look for a relationship between two numbers (study hours vs. marks).",
                "In Python, matplotlib draws them: `plt.bar(x, y)`, `plt.plot(x, y)`, `plt.scatter(x, y)`.",
              ],
              code: 'import matplotlib.pyplot as plt\nplt.bar(["Asha", "Dev", "Lia"], [64, 12, 45])\nplt.title("Runs per player")\nplt.show()',
            },
            {
              kind: "quiz",
              question: "Which chart best shows how Srinagar's temperature changes across 12 months?",
              options: ["Bar chart", "Line chart", "Scatter plot", "Pie chart"],
              answer: 1,
              explain: "Line charts show trends over time.",
            },
            {
              kind: "quiz",
              question: "You want to see whether more practice hours go with higher scores. Which chart?",
              options: ["Scatter plot", "Pie chart", "Bar chart of names", "No chart"],
              answer: 0,
              explain: "A scatter plot shows each student as a dot, so a relationship between two numbers stands out.",
            },
            {
              kind: "code",
              title: "A text bar chart",
              instructions: "Draw a bar chart in text: one # for every 10 runs (use //).\nExpected output:\nAsha   ######\nDev    #\nLia    ####",
              starter: 'runs = {"Asha": 64, "Dev": 12, "Lia": 45}\nfor name, r in runs.items():\n    pass',
              expectOutput: "Asha   ######\nDev    #\nLia    ####",
              hint: 'print(f"{name:<6} {\'#\' * (r // 10)}")',
              solution: 'runs = {"Asha": 64, "Dev": 12, "Lia": 45}\nfor name, r in runs.items():\n    print(f"{name:<6} {\'#\' * (r // 10)}")',
            },
          ],
        },
        {
          slug: "averages-and-spread",
          title: "Averages and spread",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Three kinds of average",
              emoji: "⚖️",
              body: [
                "Mean: add everything and divide by the count. Easily pulled by extreme values.",
                "Median: the middle value when sorted. Not affected much by extremes.",
                "Mode: the most common value.",
                "Range (max − min) tells you how spread out the data is.",
              ],
            },
            {
              kind: "quiz",
              question: "Pocket money in a group: ₹100, ₹120, ₹110, ₹5000. Which average best describes a typical student?",
              options: ["Mean", "Median", "Range", "Maximum"],
              answer: 1,
              explain: "The ₹5000 outlier drags the mean up to ₹1332. The median (₹115) is far more typical.",
            },
            {
              kind: "code",
              title: "Mean, median, range",
              instructions: "Print the mean, median and range of the scores.\nExpected output:\n52.0\n45\n80",
              starter: "scores = [30, 45, 20, 100, 65]\n",
              expectOutput: "52.0\n45\n80",
              hint: "s = sorted(scores); the median is s[len(s) // 2] for an odd count.",
              solution: "scores = [30, 45, 20, 100, 65]\ns = sorted(scores)\nprint(sum(s) / len(s))\nprint(s[len(s) // 2])\nprint(max(s) - min(s))",
            },
          ],
        },
        {
          slug: "correlation-isn-t-causation",
          title: "Correlation isn't causation",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Ice cream and sunburn",
              scenes: [
                {
                  caption: "On days when more ice cream is sold, more people get sunburnt. Does ice cream cause sunburn?",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🍦", x: 30, size: 5, anim: "bounce" },
                    { emoji: "🥵", x: 65, size: 4, anim: "wiggle", delay: 0.4 },
                  ],
                },
                {
                  caption: "No! A hidden third factor, hot sunny weather, causes both.",
                  bg: "bg-gradient-to-b from-yellow-200 to-yellow-50",
                  actors: [{ emoji: "☀️", x: 45, size: 6, anim: "spin", say: "It was me!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Be a careful detective",
              emoji: "🧠",
              body: [
                "Correlation: two things rise and fall together. It can be positive, negative or none.",
                "Causation: one thing actually makes the other happen.",
                "Correlation can come from a hidden factor (confounder), from coincidence, or from cause running the other way.",
                "Experiments that change one thing at a time are the best way to test causation.",
              ],
            },
            {
              kind: "quiz",
              question: "Students who own more books score higher in exams. What's the safest conclusion?",
              options: [
                "Buying books will raise anyone's marks",
                "The two are correlated. Other factors (like family support) may explain both",
                "Exams cause people to buy books",
                "Books and marks are unrelated",
              ],
              answer: 1,
              explain: "It's a correlation. Without an experiment we can't claim books cause the higher marks.",
            },
            {
              kind: "code",
              title: "Same direction?",
              instructions: "Count how many times both lists go up together from one day to the next.\nExpected output:\n3 out of 4",
              starter: "ice_cream = [20, 35, 50, 45, 70]\nsunburn   = [2, 4, 7, 8, 9]\ntogether = 0\n",
              expectOutput: "3 out of 4",
              hint: "for i in range(1, 5): check ice_cream[i] > ice_cream[i-1] and sunburn[i] > sunburn[i-1].",
              solution:
                'ice_cream = [20, 35, 50, 45, 70]\nsunburn   = [2, 4, 7, 8, 9]\ntogether = 0\nfor i in range(1, 5):\n    if ice_cream[i] > ice_cream[i - 1] and sunburn[i] > sunburn[i - 1]:\n        together += 1\nprint(together, "out of 4")',
            },
          ],
        },
      ],
    },
    {
      title: "Case Files",
      lessons: [
        {
          slug: "cricket-stats",
          title: "Cricket stats",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Case file: the best batter",
              emoji: "🏏",
              body: [
                "Who is the best batter in this (made-up) school tournament? It depends on how you measure!",
                "Batting average = runs ÷ times out. Strike rate = runs ÷ balls × 100 (how fast they score).",
                "Good analysts compare more than one measure before deciding.",
              ],
            },
            {
              kind: "code",
              title: "Averages and strike rates",
              instructions: "For each player print: name, average (runs/outs) and strike rate (runs/balls*100), both rounded to 1 decimal place.\nExpected output:\nAsha 45.0 75.0\nDev 60.0 120.0\nLia 37.5 125.0",
              starter: 'players = [\n    ("Asha", 180, 4, 240),\n    ("Dev", 120, 2, 100),\n    ("Lia", 150, 4, 120),\n]  # name, runs, outs, balls (sample data)\n',
              expectOutput: "Asha 45.0 75.0\nDev 60.0 120.0\nLia 37.5 125.0",
              solution: 'players = [\n    ("Asha", 180, 4, 240),\n    ("Dev", 120, 2, 100),\n    ("Lia", 150, 4, 120),\n]\nfor name, runs, outs, balls in players:\n    print(name, round(runs / outs, 1), round(runs / balls * 100, 1))',
            },
            {
              kind: "quiz",
              question: "Asha scored the most runs, but Dev has the best average and Lia the best strike rate. Who's \"best\"?",
              options: ["Asha, always", "It depends on what the team needs. Explain the measure you used", "Nobody", "Whoever is tallest"],
              answer: 1,
              explain: "Data stories should state the measure. Different questions have different answers!",
            },
          ],
        },
        {
          slug: "weather-in-jandk",
          title: "Weather in J&K",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Case file: the coldest month",
              emoji: "❄️",
              body: [
                "Jammu & Kashmir has some of India's coldest winters. Let's analyse sample monthly temperatures for Srinagar and Jammu.",
                "These numbers are rounded practice data. For a real project, download records from the India Meteorological Department.",
              ],
            },
            {
              kind: "code",
              title: "Coldest and warmest",
              instructions: "Print Srinagar's coldest month, warmest month, and the yearly temperature range.\nExpected output:\nJan\nJul\n24",
              starter:
                'months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]\nsrinagar = [2, 4, 9, 14, 18, 22, 26, 25, 21, 14, 8, 4]  # sample avg °C\n',
              expectOutput: "Jan\nJul\n24",
              hint: "months[srinagar.index(min(srinagar))]",
              solution:
                'months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]\nsrinagar = [2, 4, 9, 14, 18, 22, 26, 25, 21, 14, 8, 4]\nprint(months[srinagar.index(min(srinagar))])\nprint(months[srinagar.index(max(srinagar))])\nprint(max(srinagar) - min(srinagar))',
            },
            {
              kind: "code",
              title: "Compare two cities",
              instructions: "Count the months where Jammu is at least 10°C warmer than Srinagar.\nExpected output:\n9",
              starter:
                "srinagar = [2, 4, 9, 14, 18, 22, 26, 25, 21, 14, 8, 4]\njammu    = [13, 16, 21, 26, 31, 33, 30, 29, 28, 24, 19, 15]  # sample avg °C\n",
              expectOutput: "9",
              solution: "srinagar = [2, 4, 9, 14, 18, 22, 26, 25, 21, 14, 8, 4]\njammu    = [13, 16, 21, 26, 31, 33, 30, 29, 28, 24, 19, 15]\nprint(sum(1 for s, j in zip(srinagar, jammu) if j - s >= 10))",
            },
            {
              kind: "quiz",
              question: "Which chart would best show both cities' temperatures across the year?",
              options: ["Two lines on one line chart", "A pie chart", "A single bar", "A scatter plot of month names"],
              answer: 0,
              explain: "Two lines over the same months make the gap between the cities easy to see.",
            },
          ],
        },
        {
          slug: "your-data-story",
          title: "Your data story",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "From numbers to a story",
              emoji: "📖",
              body: [
                "A data story answers one clear question with evidence.",
                "Structure: question → data source → what you cleaned → key chart → finding → limits → what's next.",
                "Be honest about limits: small samples, missing data, correlation vs. causation.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Order your data report:",
              items: ["State your question", "Describe the data and its source", "Explain how you cleaned it", "Show the key chart and finding", "Discuss limits and next steps"],
              explain: "This order lets readers trust your conclusion because they can see how you reached it.",
            },
            {
              kind: "code",
              title: "Write the headline",
              instructions: "Turn the result into a one-line finding using an f-string.\nExpected output:\nFinding: Fri had the most incidents (3 of 7, 43%).",
              starter: 'day = "Fri"\nincidents = 3\ntotal = 7\n',
              expectOutput: "Finding: Fri had the most incidents (3 of 7, 43%).",
              hint: "round(incidents / total * 100)",
              solution: 'day = "Fri"\nincidents = 3\ntotal = 7\nprint(f"Finding: {day} had the most incidents ({incidents} of {total}, {round(incidents / total * 100)}%).")',
            },
            {
              kind: "explain",
              title: "Case closed!",
              emoji: "🎉",
              body: [
                "You can collect, clean, chart and summarise data, and you know the traps to avoid.",
                "Project idea: pick your own question (exam marks, local weather or your school's sports results) and present a data story.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
