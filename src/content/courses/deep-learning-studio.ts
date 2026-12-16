import type { Course } from "../types";

export const deepLearningStudio: Course = {
  slug: "deep-learning-studio",
  title: "Deep Learning Studio",
  tagline: "Neural networks from a single neuron to image and language models.",
  band: "innovators",
  track: "Deep Learning",
  emoji: "🧠",
  hours: 16,
  outcomes: ["Explain neurons, layers and backpropagation", "Train networks with PyTorch", "Build CNNs for images", "Understand transformers"],
  project: "An image classifier for local crops or handwriting",
  modules: [
    {
      title: "Neural Network Basics",
      lessons: [
        {
          slug: "a-single-neuron",
          title: "A single neuron",
          minutes: 15,
          steps: [
            {
              kind: "story",
              title: "Should I carry an umbrella?",
              scenes: [
                {
                  caption: "You weigh clues: dark clouds (important!), the forecast (very important), a friend's guess (meh).",
                  bg: "bg-gradient-to-b from-slate-300 to-slate-100",
                  actors: [
                    { emoji: "☁️", x: 20, size: 4, anim: "float" },
                    { emoji: "📻", x: 45, size: 4, anim: "pulse", delay: 0.3 },
                    { emoji: "🤷", x: 70, size: 3, anim: "wiggle", delay: 0.6 },
                  ],
                },
                {
                  caption: "Add up the weighted clues; if the total passes a threshold: umbrella! That's exactly what a neuron does.",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [{ emoji: "☂️", x: 45, size: 6, anim: "bounce", say: "Fire!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Weights, bias, activation",
              emoji: "⚙️",
              body: [
                "A neuron computes z = w₁x₁ + w₂x₂ + … + b: each input times its weight, plus a bias.",
                "Then an activation function turns z into the output. A step function gives 0 or 1. Sigmoid gives a smooth value between 0 and 1.",
                "Learning means finding the weights and bias that give good outputs.",
              ],
              code: "import math\ndef sigmoid(z):\n    return 1 / (1 + math.exp(-z))\nprint(round(sigmoid(0), 2))  # 0.5",
            },
            {
              kind: "code",
              title: "Build a neuron",
              instructions: "Compute z for the inputs, weights and bias, then apply a step activation (1 if z > 0, else 0).\nExpected output:\nz = 0.6\n1",
              starter: "x = [1, 0, 1]          # clouds, forecast, friend\nw = [0.5, 0.9, 0.3]\nb = -0.2\n",
              expectOutput: "z = 0.6\n1",
              solution: 'x = [1, 0, 1]\nw = [0.5, 0.9, 0.3]\nb = -0.2\nz = round(sum(xi * wi for xi, wi in zip(x, w)) + b, 2)\nprint("z =", z)\nprint(1 if z > 0 else 0)',
            },
            {
              kind: "quiz",
              question: "In a neuron, what does a large positive weight on an input mean?",
              options: ["That input is ignored", "That input strongly pushes the neuron to fire", "That input is negative", "The neuron is broken"],
              answer: 1,
              explain: "Weights set how much each input matters, and in which direction.",
            },
          ],
        },
        {
          slug: "layers-and-activations",
          title: "Layers and activations",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Stacking neurons",
              emoji: "🧱",
              body: [
                "A layer is many neurons reading the same inputs. Stacking layers makes a deep network.",
                "Input layer → hidden layers (learn features) → output layer (the prediction).",
                "Without non-linear activations, stacked layers collapse into one big linear function. ReLU (max(0, z)) is the most common choice.",
              ],
              code: "import torch.nn as nn\nmodel = nn.Sequential(\n    nn.Linear(784, 128), nn.ReLU(),\n    nn.Linear(128, 10),\n)",
            },
            {
              kind: "code",
              title: "A two-neuron layer",
              instructions: "Compute a layer of 2 ReLU neurons for the input.\nExpected output:\n[1.5, 0]",
              starter: "x = [2, 1]\nW = [[0.5, 0.5], [-1, 0.5]]   # one row of weights per neuron\nb = [0, 0]\n\ndef relu(z):\n    return max(0, z)\n",
              expectOutput: "[1.5, 0]",
              solution: "x = [2, 1]\nW = [[0.5, 0.5], [-1, 0.5]]\nb = [0, 0]\n\ndef relu(z):\n    return max(0, z)\n\nout = [relu(sum(w * xi for w, xi in zip(row, x)) + bi) for row, bi in zip(W, b)]\nprint(out)",
            },
            {
              kind: "quiz",
              question: "Why do networks need non-linear activations like ReLU?",
              options: ["To run faster", "Otherwise many layers act like a single linear layer and can't learn complex patterns", "To use less memory", "They don't"],
              answer: 1,
              explain: "Non-linearity is what lets deep networks model curves, edges, faces and language.",
            },
          ],
        },
        {
          slug: "how-networks-learn-gradient-descent",
          title: "How networks learn (gradient descent)",
          minutes: 15,
          steps: [
            {
              kind: "story",
              title: "Down the foggy hill",
              scenes: [
                {
                  caption: "You're on a hill in thick fog and want to reach the bottom. You feel the slope under your feet…",
                  bg: "bg-gradient-to-b from-slate-300 to-slate-100",
                  actors: [
                    { emoji: "⛰️", x: 40, size: 6, anim: "pulse" },
                    { emoji: "🧗", x: 55, y: 40, size: 3, anim: "walk", delay: 0.3 },
                  ],
                },
                {
                  caption: "…and step downhill, again and again. That's gradient descent: the 'hill' is the error.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [{ emoji: "⬇️", x: 45, size: 5, anim: "bounce" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Loss, gradient, learning rate",
              emoji: "📉",
              body: [
                "The loss measures how wrong the predictions are (e.g. mean squared error).",
                "The gradient tells us how the loss changes as each weight changes. Backpropagation computes all gradients efficiently using the chain rule.",
                "Update: w = w − learning_rate × gradient. Too big a rate overshoots; too small learns slowly.",
              ],
              code: "loss.backward()      # compute gradients\noptimizer.step()     # update weights\noptimizer.zero_grad()",
            },
            {
              kind: "code",
              title: "Learn y = 3x",
              instructions: "Train one weight w with gradient descent for 50 steps on the data y = 3x, then print w rounded to 2 places.\nExpected output:\n3.0",
              starter:
                "xs = [1, 2, 3, 4]\nys = [3, 6, 9, 12]\nw = 0.0\nlr = 0.01\nfor step in range(50):\n    # gradient of mean squared error: mean(2 * (w*x - y) * x)\n    grad = 0\n    w -= lr * grad\nprint(round(w, 2))",
              expectOutput: "3.0",
              hint: "grad = sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)",
              solution: "xs = [1, 2, 3, 4]\nys = [3, 6, 9, 12]\nw = 0.0\nlr = 0.01\nfor step in range(50):\n    grad = sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)\n    w -= lr * grad\nprint(round(w, 2))",
            },
            {
              kind: "quiz",
              question: "Training loss suddenly jumps around wildly and gets bigger. The likely culprit?",
              options: ["Learning rate too high", "Too few printouts", "The data is sorted", "The model is too small"],
              answer: 0,
              explain: "A huge learning rate makes each step overshoot the bottom of the valley.",
            },
          ],
        },
      ],
    },
    {
      title: "Vision",
      lessons: [
        {
          slug: "convolutions-visualised",
          title: "Convolutions visualised",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Sliding filters",
              emoji: "🔍",
              body: [
                "An image is a grid of numbers (pixel brightness).",
                "A convolution slides a small filter (e.g. 3×3) across the image, multiplying and adding at each spot. The output is a feature map.",
                "Different filters detect different things: vertical edges, horizontal edges, textures. CNNs learn these filters themselves!",
              ],
            },
            {
              kind: "code",
              title: "Detect an edge",
              instructions: "Slide the 1×2 filter [-1, 1] along the row of pixels. Big values mark where brightness jumps.\nExpected output:\n[0, 0, 9, 0, 0]",
              starter: "row = [0, 0, 0, 9, 9, 9]\nfilt = [-1, 1]\n",
              expectOutput: "[0, 0, 9, 0, 0]",
              solution: "row = [0, 0, 0, 9, 9, 9]\nfilt = [-1, 1]\nout = [row[i] * filt[0] + row[i + 1] * filt[1] for i in range(len(row) - 1)]\nprint(out)",
            },
            {
              kind: "quiz",
              question: "Why are convolutions great for images?",
              options: [
                "They make images bigger",
                "The same small filter finds a pattern anywhere in the image, using few weights",
                "They remove colour",
                "They only work on text",
              ],
              answer: 1,
              explain: "Weight sharing means a cat ear is detected whether it's top-left or bottom-right.",
            },
          ],
        },
        {
          slug: "train-a-cnn",
          title: "Train a CNN",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "A CNN recipe",
              emoji: "🧾",
              body: [
                "Convolution + ReLU → pooling (shrink, keep strong signals) → repeat → flatten → dense layers → class scores.",
                "Training loop: for each batch, predict, compute loss (cross-entropy), backpropagate, update. Repeat for several epochs.",
                "Watch validation accuracy to catch overfitting.",
              ],
              code:
                "model = nn.Sequential(\n    nn.Conv2d(1, 16, 3), nn.ReLU(), nn.MaxPool2d(2),\n    nn.Conv2d(16, 32, 3), nn.ReLU(), nn.MaxPool2d(2),\n    nn.Flatten(), nn.Linear(32 * 5 * 5, 10),\n)\nfor images, labels in loader:\n    loss = loss_fn(model(images), labels)\n    optimizer.zero_grad(); loss.backward(); optimizer.step()",
            },
            {
              kind: "code",
              title: "Max pooling",
              instructions: "2×2 max-pool the 4×4 image: take the max of each 2×2 block.\nExpected output:\n[[6, 8], [3, 4]]",
              starter: "img = [\n    [1, 6, 2, 8],\n    [5, 3, 7, 4],\n    [0, 1, 2, 4],\n    [3, 2, 1, 0],\n]\n",
              expectOutput: "[[6, 8], [3, 4]]",
              solution: "img = [\n    [1, 6, 2, 8],\n    [5, 3, 7, 4],\n    [0, 1, 2, 4],\n    [3, 2, 1, 0],\n]\nout = [[max(img[r][c], img[r][c + 1], img[r + 1][c], img[r + 1][c + 1]) for c in (0, 2)] for r in (0, 2)]\nprint(out)",
            },
            {
              kind: "puzzle",
              prompt: "Order one training step:",
              items: ["Feed a batch of images forward", "Compute the loss against the true labels", "Backpropagate to get gradients", "Update the weights with the optimiser"],
              explain: "Forward, loss, backward, step: the heartbeat of deep learning.",
            },
          ],
        },
        {
          slug: "transfer-learning",
          title: "Transfer learning",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Stand on giants' shoulders",
              emoji: "🦒",
              body: [
                "Training a big vision model from scratch needs millions of images. You probably have hundreds.",
                "Transfer learning: take a model pre-trained on a huge dataset (like ImageNet), keep its learned features, and retrain only the final layer on your images.",
                "Great for projects like identifying local crop diseases from a few hundred photos.",
              ],
              code: "from torchvision import models\nmodel = models.resnet18(weights=\"DEFAULT\")\nfor p in model.parameters():\n    p.requires_grad = False          # freeze\nmodel.fc = nn.Linear(model.fc.in_features, 4)  # 4 new classes",
            },
            {
              kind: "quiz",
              question: "In transfer learning, which part is usually retrained first?",
              options: ["Every layer from random weights", "Only the final classification layer", "Nothing", "The image files"],
              answer: 1,
              explain: "Early layers detect general edges and textures that transfer well. The final layer is specific to your classes.",
            },
            {
              kind: "quiz",
              question: "Your crop-disease photos were all taken in sunny weather. What's a risk?",
              options: ["None", "The model may fail on cloudy-day photos, so collect varied data", "Sunny photos train faster", "The model will refuse to run"],
              answer: 1,
              explain: "Data must represent the conditions where the model will be used.",
            },
          ],
        },
      ],
    },
    {
      title: "Language",
      lessons: [
        {
          slug: "embeddings",
          title: "Embeddings",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Meaning as numbers",
              emoji: "🧭",
              body: [
                "An embedding turns a word (or sentence) into a vector, a list of numbers, so similar meanings get nearby vectors.",
                "Similarity is often measured with cosine similarity: the angle between two vectors (1 = same direction).",
                "Embeddings are learned from huge amounts of text, by predicting words from their context.",
              ],
            },
            {
              kind: "code",
              title: "Cosine similarity",
              instructions: "Which word is closer to \"cat\": \"kitten\" or \"car\"? Print the winner.\nExpected output:\nkitten",
              starter:
                'vec = {\n    "cat": [0.9, 0.8, 0.1],\n    "kitten": [0.85, 0.9, 0.05],\n    "car": [0.1, 0.2, 0.95],\n}\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    na = sum(x * x for x in a) ** 0.5\n    nb = sum(y * y for y in b) ** 0.5\n    return dot / (na * nb)\n',
              expectOutput: "kitten",
              solution:
                'vec = {\n    "cat": [0.9, 0.8, 0.1],\n    "kitten": [0.85, 0.9, 0.05],\n    "car": [0.1, 0.2, 0.95],\n}\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    na = sum(x * x for x in a) ** 0.5\n    nb = sum(y * y for y in b) ** 0.5\n    return dot / (na * nb)\n\nprint(max(["kitten", "car"], key=lambda w: cosine(vec["cat"], vec[w])))',
            },
          ],
        },
        {
          slug: "attention-animated",
          title: "Attention, animated",
          minutes: 15,
          steps: [
            {
              kind: "story",
              title: "What does \"it\" mean?",
              scenes: [
                {
                  caption: "\"The trophy didn't fit in the bag because it was too big.\" What is \"it\"?",
                  bg: "bg-gradient-to-b from-amber-100 to-amber-50",
                  actors: [
                    { emoji: "🏆", x: 30, size: 5, anim: "pulse" },
                    { emoji: "👜", x: 65, size: 4, anim: "wiggle", delay: 0.3 },
                  ],
                },
                {
                  caption: "To understand \"it\", the model pays attention to other words, here mostly \"trophy\".",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [{ emoji: "🔦", x: 45, size: 5, anim: "spin", say: "trophy!" }],
                },
              ],
            },
            {
              kind: "explain",
              title: "Queries, keys and values",
              emoji: "🔑",
              body: [
                "Each word makes a query (what am I looking for?), a key (what do I offer?) and a value (my information).",
                "Attention score = query · key for every pair of words. Softmax turns scores into weights that add up to 1.",
                "Each word's new meaning is the weighted mix of all the values. Every word can look at every other word at once.",
              ],
            },
            {
              kind: "code",
              title: "Softmax weights",
              instructions: "Turn attention scores into weights with softmax (e^s / sum of e^s), rounded to 2 places.\nExpected output:\n[0.84, 0.11, 0.04]",
              starter: "import math\nscores = [3.0, 1.0, 0.0]   # it→trophy, it→bag, it→the\n",
              expectOutput: "[0.84, 0.11, 0.04]",
              solution: "import math\nscores = [3.0, 1.0, 0.0]\nexps = [math.exp(s) for s in scores]\nprint([round(e / sum(exps), 2) for e in exps])",
            },
            {
              kind: "quiz",
              question: "After softmax, what do all the attention weights for one word add up to?",
              options: ["0", "1", "100", "The number of words"],
              answer: 1,
              explain: "Softmax produces a probability-like distribution, so the weights sum to 1.",
            },
          ],
        },
        {
          slug: "transformers-in-practice",
          title: "Transformers in practice",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "The transformer block",
              emoji: "🏗️",
              body: [
                "A transformer stacks blocks of: multi-head self-attention → feed-forward layer, each with residual connections and normalisation.",
                "Positional encodings tell the model word order, since attention alone doesn't know it.",
                "Language models (like GPT-style models) are trained to predict the next token; vision transformers apply the same idea to image patches.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Order how a language model produces its next word:",
              items: ["Split the text into tokens", "Look up token embeddings and add positions", "Pass through stacked transformer blocks", "Score every possible next token", "Pick a token and append it"],
              explain: "Then it repeats the whole process, one token at a time.",
            },
            {
              kind: "code",
              title: "Temperature sampling",
              instructions: "Lower temperature sharpens the distribution. Apply softmax(scores / T) for T = 0.5 and print the top token's probability, rounded to 2 places.\nExpected output:\n0.98",
              starter: "import math\nscores = [2.0, 0.0, -1.0]\nT = 0.5\n",
              expectOutput: "0.98",
              solution: "import math\nscores = [2.0, 0.0, -1.0]\nT = 0.5\nexps = [math.exp(s / T) for s in scores]\nprint(round(max(exps) / sum(exps), 2))",
            },
            {
              kind: "explain",
              title: "Studio wrap-up",
              emoji: "🎉",
              body: [
                "You've gone from one neuron to CNNs and transformers: the foundations of modern AI.",
                "Project: fine-tune a small pre-trained image model on your own photos (handwriting or local crops) in Google Colab, and report its test accuracy honestly.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
