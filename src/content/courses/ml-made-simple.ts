import type { Course } from "../types";

export const mlMadeSimple: Course = {
  slug: "ml-made-simple",
  title: "Machine Learning Made Simple",
  tagline: "Train models that predict, classify and recommend, step by animated step.",
  band: "creators",
  track: "Machine Learning",
  emoji: "📈",
  hours: 14,
  outcomes: ["Explain supervised vs. unsupervised learning", "Train and evaluate models with scikit-learn", "Avoid overfitting", "Build a real classifier"],
  project: "A spam detector or house-price predictor",
  modules: [
    {
      title: "How Machines Learn",
      lessons: [
        {
          slug: "features-and-labels",
          title: "Features and labels",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Spam or not?",
              scenes: [
                {
                  caption: "Your inbox gets hundreds of messages. Some are spam: \"YOU WON ₹1 CRORE!!!\"",
                  bg: "bg-gradient-to-b from-rose-100 to-rose-50",
                  actors: [
                    { emoji: "📧", x: 25, size: 4, anim: "pop" },
                    { emoji: "🚨", x: 55, size: 4, anim: "pulse", delay: 0.3, say: "WON!!!" },
                    { emoji: "🗑️", x: 82, size: 4, anim: "wiggle", delay: 0.6 },
                  ],
                },
                {
                  caption: "A machine learning model learns from thousands of labelled emails to spot spam by itself.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [{ emoji: "🤖", x: 45, size: 5, anim: "bounce", say: "Spam detected!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Inputs and answers",
              emoji: "🏷️",
              body: [
                "Features are the inputs the model looks at: number of exclamation marks, whether it contains \"free\", the sender.",
                "The label is the answer we want it to learn: spam or not spam.",
                "Supervised learning: learn from examples that have labels. Unsupervised learning: find groups in data with no labels.",
                "Classification predicts a category (spam / not spam). Regression predicts a number (house price).",
              ],
            },
            {
              kind: "quiz",
              question: "Predicting tomorrow's temperature in °C is…",
              options: ["Classification", "Regression", "Clustering", "Not machine learning"],
              answer: 1,
              explain: "Temperature is a number, so it's regression.",
            },
            {
              kind: "code",
              title: "Extract features",
              instructions: "Turn each message into features: number of '!' and whether it contains \"free\" (lowercase). Print them.\nExpected output:\n(4, True)\n(0, False)",
              starter: 'def features(msg):\n    pass\n\nprint(features("FREE prize!!! Click now!"))\nprint(features("See you at practice"))',
              expectOutput: "(4, True)\n(0, False)",
              solution: 'def features(msg):\n    return (msg.count("!"), "free" in msg.lower())\n\nprint(features("FREE prize!!! Click now!"))\nprint(features("See you at practice"))',
            },
          ],
        },
        {
          slug: "training-vs-testing",
          title: "Training vs. testing",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "No peeking at the exam",
              emoji: "📝",
              body: [
                "If you memorise the answers to last year's paper, you might still fail a new one.",
                "So we split data: the training set (often 80%) teaches the model, and the test set (20%) is kept hidden to check it on new examples.",
                "In scikit-learn: `train_test_split(X, y, test_size=0.2)`.",
              ],
              code: "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)",
            },
            {
              kind: "quiz",
              question: "Why must the test set be kept separate from training?",
              options: ["To save memory", "To measure how well the model handles examples it has never seen", "Because the test set is wrong", "It doesn't matter"],
              answer: 1,
              explain: "Testing on training data only shows how well the model memorised, not how well it generalises.",
            },
            {
              kind: "code",
              title: "Split the data",
              instructions: "Use the first 80% of rows for training and the rest for testing. Print the sizes.\nExpected output:\ntrain 8\ntest 2",
              starter: "data = list(range(10))\n",
              expectOutput: "train 8\ntest 2",
              solution: 'data = list(range(10))\ncut = int(len(data) * 0.8)\ntrain, test = data[:cut], data[cut:]\nprint("train", len(train))\nprint("test", len(test))',
            },
          ],
        },
        {
          slug: "your-first-model",
          title: "Your first model",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Fit, then predict",
              emoji: "🧪",
              body: [
                "Every scikit-learn model follows the same pattern: create it, `fit(X_train, y_train)` to learn, then `predict(X_test)`.",
                "Our first model learns a threshold: the best number of '!' that separates spam from normal messages.",
              ],
              code: "from sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier()\nmodel.fit(X_train, y_train)\nprint(model.predict(X_test))",
            },
            {
              kind: "code",
              title: "Learn a threshold",
              instructions: "Try thresholds 0 to 5. A message is predicted spam if its '!' count is at least the threshold. Print the threshold that gets the most training examples right.\nExpected output:\n2",
              starter:
                "# (exclamation marks, is_spam)\ntrain = [(0, False), (1, False), (4, True), (3, True), (0, False), (2, True), (1, False)]\nbest, best_correct = None, -1\nfor t in range(6):\n    correct = 0\n    # count how many examples (n >= t) == is_spam gets right\n    if correct > best_correct:\n        best, best_correct = t, correct\nprint(best)",
              expectOutput: "2",
              hint: "correct = sum(1 for n, spam in train if (n >= t) == spam)",
              solution:
                "train = [(0, False), (1, False), (4, True), (3, True), (0, False), (2, True), (1, False)]\nbest, best_correct = None, -1\nfor t in range(6):\n    correct = sum(1 for n, spam in train if (n >= t) == spam)\n    if correct > best_correct:\n        best, best_correct = t, correct\nprint(best)",
            },
            {
              kind: "quiz",
              question: "What does model.fit() do?",
              options: ["Makes predictions", "Learns patterns from the training data", "Deletes the data", "Draws a chart"],
              answer: 1,
              explain: "fit = learn. predict = use what was learned.",
            },
          ],
        },
      ],
    },
    {
      title: "Core Algorithms",
      lessons: [
        {
          slug: "linear-regression",
          title: "Linear regression",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "The line of best fit",
              emoji: "📉",
              body: [
                "Linear regression draws the straight line that best fits the data: y = m × x + c.",
                "m (slope) says how much y changes when x goes up by 1. c (intercept) is y when x is 0.",
                "\"Best\" means the line with the smallest total squared error between predictions and real values.",
              ],
              code: "from sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit(X, y)\nprint(model.coef_, model.intercept_)",
            },
            {
              kind: "code",
              title: "Fit the line",
              instructions: "Use the least-squares formulas to find m and c for study hours vs. marks, then predict marks for 6 hours.\nExpected output:\nm = 8.0, c = 30.0\n78.0",
              starter:
                "hours = [1, 2, 3, 4, 5]\nmarks = [38, 46, 54, 62, 70]\nn = len(hours)\nmx = sum(hours) / n\nmy = sum(marks) / n\n# m = sum((x-mx)*(y-my)) / sum((x-mx)**2);  c = my - m*mx\n",
              expectOutput: "m = 8.0, c = 30.0\n78.0",
              solution:
                'hours = [1, 2, 3, 4, 5]\nmarks = [38, 46, 54, 62, 70]\nn = len(hours)\nmx = sum(hours) / n\nmy = sum(marks) / n\nm = sum((x - mx) * (y - my) for x, y in zip(hours, marks)) / sum((x - mx) ** 2 for x in hours)\nc = my - m * mx\nprint(f"m = {m}, c = {c}")\nprint(m * 6 + c)',
            },
            {
              kind: "quiz",
              question: "With m = 8, what does the model say about one extra hour of study?",
              options: ["Marks go up by about 8", "Marks double", "Marks go down by 8", "Nothing"],
              answer: 0,
              explain: "The slope is the change in y for each extra unit of x.",
            },
          ],
        },
        {
          slug: "decision-trees",
          title: "Decision trees",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Twenty questions",
              emoji: "🌳",
              body: [
                "A decision tree asks yes/no questions about features, splitting the data until each group is mostly one label.",
                "It picks the question that best separates the labels at each step.",
                "Trees are easy to explain: you can follow the path to see exactly why it decided.",
              ],
              code: "# Should we play cricket?\n# outlook == rainy?  → No\n# else humidity > 80? → No\n# else                → Yes",
            },
            {
              kind: "code",
              title: "Hand-written tree",
              instructions: "Turn the tree above into a function and test it.\nExpected output:\nNo\nNo\nYes",
              starter: 'def play(outlook, humidity):\n    pass\n\nprint(play("rainy", 50))\nprint(play("sunny", 90))\nprint(play("sunny", 60))',
              expectOutput: "No\nNo\nYes",
              solution: 'def play(outlook, humidity):\n    if outlook == "rainy":\n        return "No"\n    if humidity > 80:\n        return "No"\n    return "Yes"\n\nprint(play("rainy", 50))\nprint(play("sunny", 90))\nprint(play("sunny", 60))',
            },
            {
              kind: "quiz",
              question: "What's a big advantage of decision trees?",
              options: ["They never make mistakes", "You can see the exact questions behind each decision", "They need no data", "They only work on pictures"],
              answer: 1,
              explain: "Trees are interpretable, which matters when people need to trust or check a decision.",
            },
          ],
        },
        {
          slug: "k-nearest-neighbours",
          title: "k-Nearest neighbours",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "You are like your neighbours",
              emoji: "🏘️",
              body: [
                "k-NN classifies a new point by looking at the k closest training points and taking a vote.",
                "Distance is usually straight-line distance: √((x₁−x₂)² + (y₁−y₂)²).",
                "Small k follows the data closely. Larger k is smoother but can miss detail.",
              ],
            },
            {
              kind: "code",
              title: "Fruit by size and colour",
              instructions: "Classify the new fruit using k = 3 nearest neighbours.\nExpected output:\norange",
              starter:
                '# (weight in grams, colour score 0=green..10=orange), label\ntrain = [((150, 2), "apple"), ((160, 3), "apple"), ((170, 8), "orange"),\n         ((180, 9), "orange"), ((140, 1), "apple"), ((175, 7), "orange")]\nnew = (172, 6)\n\ndef dist(a, b):\n    return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5\n\n# sort train by distance to new, take 3, and vote\n',
              expectOutput: "orange",
              hint: "nearest = sorted(train, key=lambda t: dist(t[0], new))[:3]; labels = [l for _, l in nearest]; print(max(set(labels), key=labels.count))",
              solution:
                'train = [((150, 2), "apple"), ((160, 3), "apple"), ((170, 8), "orange"),\n         ((180, 9), "orange"), ((140, 1), "apple"), ((175, 7), "orange")]\nnew = (172, 6)\n\ndef dist(a, b):\n    return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5\n\nnearest = sorted(train, key=lambda t: dist(t[0], new))[:3]\nlabels = [l for _, l in nearest]\nprint(max(set(labels), key=labels.count))',
            },
            {
              kind: "quiz",
              question: "Weight is in hundreds of grams but colour is 0–10. Why can this be a problem for k-NN?",
              options: ["It isn't", "Weight differences dominate the distance, so colour barely counts unless we scale features", "Colours can't be numbers", "k-NN only uses one feature"],
              answer: 1,
              explain: "That's why we usually scale features to similar ranges before using distance-based models.",
            },
          ],
        },
        {
          slug: "clustering",
          title: "Clustering",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Finding groups without labels",
              emoji: "🫧",
              body: [
                "Clustering is unsupervised: no labels, just find natural groups.",
                "k-means: pick k centres, assign each point to its nearest centre, move each centre to the mean of its points, and repeat.",
                "Uses: grouping customers, organising photos, finding topics in news.",
              ],
              code: "from sklearn.cluster import KMeans\nKMeans(n_clusters=2).fit(X).labels_",
            },
            {
              kind: "code",
              title: "One round of k-means",
              instructions: "Assign each score to the nearer of two centres (20 and 80), then print each new centre (the mean of its group).\nExpected output:\n15.0\n85.0",
              starter: "points = [10, 15, 20, 80, 85, 90]\nc1, c2 = 20, 80\n",
              expectOutput: "15.0\n85.0",
              solution: "points = [10, 15, 20, 80, 85, 90]\nc1, c2 = 20, 80\ng1 = [p for p in points if abs(p - c1) <= abs(p - c2)]\ng2 = [p for p in points if abs(p - c1) > abs(p - c2)]\nprint(sum(g1) / len(g1))\nprint(sum(g2) / len(g2))",
            },
            {
              kind: "puzzle",
              prompt: "Order the k-means loop:",
              items: ["Choose k starting centres", "Assign each point to its nearest centre", "Move each centre to the mean of its points", "Repeat until centres stop moving"],
              explain: "Assign, update, repeat. Simple, but powerful.",
            },
          ],
        },
      ],
    },
    {
      title: "Making Models Good",
      lessons: [
        {
          slug: "accuracy-and-confusion-matrix",
          title: "Accuracy and confusion matrix",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Counting right and wrong",
              emoji: "🧮",
              body: [
                "Accuracy = correct predictions ÷ all predictions. But it can fool you!",
                "If only 1 in 100 emails is spam, a model that always says \"not spam\" is 99% accurate and completely useless.",
                "A confusion matrix counts four outcomes: true positives, false positives, true negatives and false negatives.",
                "Precision: of the emails flagged spam, how many really were? Recall: of all real spam, how much did we catch?",
              ],
            },
            {
              kind: "code",
              title: "Build the matrix",
              instructions: "Count TP, FP, TN and FN, then print accuracy.\nExpected output:\nTP 2 FP 1 TN 4 FN 1\naccuracy 0.75",
              starter: "actual    = [1, 0, 1, 1, 0, 0, 0, 0]\npredicted = [1, 0, 0, 1, 1, 0, 0, 0]\n",
              expectOutput: "TP 2 FP 1 TN 4 FN 1\naccuracy 0.75",
              solution:
                'actual    = [1, 0, 1, 1, 0, 0, 0, 0]\npredicted = [1, 0, 0, 1, 1, 0, 0, 0]\npairs = list(zip(actual, predicted))\ntp = pairs.count((1, 1))\nfp = pairs.count((0, 1))\ntn = pairs.count((0, 0))\nfn = pairs.count((1, 0))\nprint("TP", tp, "FP", fp, "TN", tn, "FN", fn)\nprint("accuracy", (tp + tn) / len(pairs))',
            },
            {
              kind: "quiz",
              question: "For a disease test, which mistake is usually more dangerous?",
              options: ["False negative: saying a sick person is healthy", "False positive: asking a healthy person for another test", "Both are harmless", "Neither can happen"],
              answer: 0,
              explain: "Missing a sick person can be serious, so medical models focus on high recall.",
            },
          ],
        },
        {
          slug: "overfitting",
          title: "Overfitting",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "The memoriser",
              scenes: [
                {
                  caption: "Kabir memorised every answer in the practice book: 100% on practice!",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [{ emoji: "🤓", x: 40, size: 5, anim: "bounce", say: "100%!" }],
                },
                {
                  caption: "In the real exam the questions were new. 40%. He learned answers, not ideas.",
                  bg: "bg-gradient-to-b from-rose-100 to-rose-50",
                  actors: [{ emoji: "😱", x: 45, size: 5, anim: "wiggle", say: "40%?!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Too good to be true",
              emoji: "⚠️",
              body: [
                "Overfitting: the model learns noise and quirks of the training data and fails on new data.",
                "Sign: very high training accuracy but much lower test accuracy.",
                "Fixes: more data, simpler models (e.g. limit tree depth), and cross-validation.",
                "Underfitting is the opposite: the model is too simple to learn even the training data.",
              ],
            },
            {
              kind: "code",
              title: "Diagnose the model",
              instructions: "Write diagnose(train_acc, test_acc): \"overfitting\" if train is more than 0.1 above test, \"underfitting\" if train is below 0.7, otherwise \"good fit\".\nExpected output:\noverfitting\nunderfitting\ngood fit",
              starter: "def diagnose(train_acc, test_acc):\n    pass\n\nprint(diagnose(0.99, 0.70))\nprint(diagnose(0.62, 0.60))\nprint(diagnose(0.88, 0.85))",
              expectOutput: "overfitting\nunderfitting\ngood fit",
              solution: 'def diagnose(train_acc, test_acc):\n    if train_acc - test_acc > 0.1:\n        return "overfitting"\n    if train_acc < 0.7:\n        return "underfitting"\n    return "good fit"\n\nprint(diagnose(0.99, 0.70))\nprint(diagnose(0.62, 0.60))\nprint(diagnose(0.88, 0.85))',
            },
          ],
        },
        {
          slug: "project-build-a-classifier",
          title: "Project: build a classifier",
          minutes: 12,
          steps: [
            {
              kind: "puzzle",
              prompt: "Order the machine learning workflow:",
              items: ["Define the question and collect labelled data", "Clean data and choose features", "Split into training and test sets", "Train the model", "Evaluate on the test set", "Improve and repeat"],
              explain: "This workflow is the same for a school project or a big tech product.",
            },
            {
              kind: "code",
              title: "A spam classifier from scratch",
              instructions: "Score each message: +2 for each spam word, +1 per '!'. Predict spam if the score is 3 or more. Print predictions and accuracy.\nExpected output:\n[1, 0, 1, 0]\naccuracy 1.0",
              starter:
                'SPAM_WORDS = ["free", "win", "prize", "click"]\ntest = [("Click to WIN a free prize!", 1), ("Practice at 5 pm", 0),\n        ("You win!!", 1), ("Free period after lunch", 0)]\n\ndef score(msg):\n    pass\n\npreds = [1 if score(m) >= 3 else 0 for m, _ in test]\nprint(preds)\nprint("accuracy", sum(p == y for p, (_, y) in zip(preds, test)) / len(test))',
              expectOutput: "[1, 0, 1, 0]\naccuracy 1.0",
              hint: 'words = msg.lower().replace("!", " ").split(); return 2 * sum(w in SPAM_WORDS for w in words) + msg.count("!")',
              solution:
                'SPAM_WORDS = ["free", "win", "prize", "click"]\ntest = [("Click to WIN a free prize!", 1), ("Practice at 5 pm", 0),\n        ("You win!!", 1), ("Free period after lunch", 0)]\n\ndef score(msg):\n    words = msg.lower().replace("!", " ").split()\n    return 2 * sum(w in SPAM_WORDS for w in words) + msg.count("!")\n\npreds = [1 if score(m) >= 3 else 0 for m, _ in test]\nprint(preds)\nprint("accuracy", sum(p == y for p, (_, y) in zip(preds, test)) / len(test))',
            },
            {
              kind: "quiz",
              question: "\"Free period after lunch\" contains a spam word but isn't spam. What does that teach us?",
              options: ["Spam words are useless", "Single features can mislead. Combining features and more data helps", "Lunch is spam", "Accuracy is always 100%"],
              answer: 1,
              explain: "Real models weigh many features together and learn those weights from data.",
            },
            {
              kind: "explain",
              title: "You're an ML engineer!",
              emoji: "🎉",
              body: [
                "You can frame problems, pick features, train, evaluate and spot overfitting.",
                "Next step: install scikit-learn on a computer (or use Google Colab) and train the same models on a real dataset.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
