import type { Course } from "../types";

export const generativeAiBuilder: Course = {
  slug: "generative-ai-builder",
  title: "Generative AI Builder",
  tagline: "Prompt engineering, LLM APIs and RAG. Build apps powered by AI.",
  band: "innovators",
  track: "Generative AI",
  emoji: "✨",
  hours: 12,
  outcomes: ["Write effective prompts", "Call LLM APIs from Python", "Build retrieval-augmented generation (RAG)", "Use AI responsibly"],
  project: "A chatbot that answers questions from your school textbook",
  modules: [
    {
      title: "Prompting",
      lessons: [
        {
          slug: "how-llms-generate-text",
          title: "How LLMs generate text",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "One token at a time",
              emoji: "🔤",
              body: [
                "A large language model reads your text as tokens (word pieces) and predicts a probability for every possible next token.",
                "It picks one (influenced by temperature), appends it, and repeats until it decides to stop.",
                "It learned these patterns from vast amounts of text, then was tuned to follow instructions and be helpful.",
                "It has no live knowledge unless you give it some (in the prompt or via tools), and it can state wrong things confidently.",
              ],
            },
            {
              kind: "code",
              title: "Greedy generation",
              instructions: "Using this tiny next-word table, start from \"once\" and keep choosing the most likely next word until \"<end>\".\nExpected output:\nonce upon a time",
              starter:
                'table = {\n    "once": {"upon": 0.9, "more": 0.1},\n    "upon": {"a": 0.95, "the": 0.05},\n    "a": {"time": 0.8, "hill": 0.2},\n    "time": {"<end>": 0.7, "there": 0.3},\n}\nword = "once"\nout = [word]\n',
              expectOutput: "once upon a time",
              solution:
                'table = {\n    "once": {"upon": 0.9, "more": 0.1},\n    "upon": {"a": 0.95, "the": 0.05},\n    "a": {"time": 0.8, "hill": 0.2},\n    "time": {"<end>": 0.7, "there": 0.3},\n}\nword = "once"\nout = [word]\nwhile True:\n    options = table[word]\n    word = max(options, key=options.get)\n    if word == "<end>":\n        break\n    out.append(word)\nprint(" ".join(out))',
            },
            {
              kind: "quiz",
              question: "Why might an LLM give a wrong date for last week's cricket match?",
              options: ["It's lying on purpose", "Its knowledge comes from training data with a cutoff, and it predicts plausible text rather than checking facts", "Cricket is too hard", "Dates aren't tokens"],
              answer: 1,
              explain: "For fresh or exact facts, give the model sources or tools, and verify.",
            },
          ],
        },
        {
          slug: "prompt-patterns",
          title: "Prompt patterns",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Patterns that work",
              emoji: "🧩",
              body: [
                "Role and audience: \"You are a patient chemistry tutor for Grade 10.\"",
                "Clear task and format: \"Explain in 3 bullet points, then give one practice question.\"",
                "Few-shot examples: show 1–3 input → output examples so the model copies the style.",
                "Give context and constraints: paste the relevant text; say what to do if the answer isn't there.",
                "Ask it to reason step by step for multi-step problems, then check the final answer.",
              ],
            },
            {
              kind: "code",
              title: "A prompt template",
              instructions: "Fill the template with an f-string and print it.\nExpected output:\nYou are a tutor for Grade 10.\nTask: Explain photosynthesis in 3 bullet points.",
              starter: 'grade = 10\ntopic = "photosynthesis"\nn = 3\n',
              expectOutput: "You are a tutor for Grade 10.\nTask: Explain photosynthesis in 3 bullet points.",
              solution: 'grade = 10\ntopic = "photosynthesis"\nn = 3\nprint(f"You are a tutor for Grade {grade}.\\nTask: Explain {topic} in {n} bullet points.")',
            },
            {
              kind: "quiz",
              question: "Which addition most reduces made-up answers when asking about a chapter?",
              options: ["Adding \"please\"", "Pasting the chapter text and saying \"If the answer isn't in the text, say you don't know\"", "Writing in capitals", "Asking twice"],
              answer: 1,
              explain: "Grounding the model in provided text and allowing \"I don't know\" cuts hallucinations.",
            },
          ],
        },
        {
          slug: "structured-outputs",
          title: "Structured outputs",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Answers your code can read",
              emoji: "🧱",
              body: [
                "Apps need predictable output, not chatty paragraphs. Ask for JSON with exact keys.",
                "Many APIs support JSON mode or schemas to enforce the shape.",
                "Always validate: parse the JSON, check required keys and types, and handle failures gracefully.",
              ],
              code: 'Prompt: "Return JSON only: {\\"question\\": str, \\"options\\": [str], \\"answer\\": int}"',
            },
            {
              kind: "code",
              title: "Validate model output",
              instructions: "Parse each reply with json.loads. Print \"ok\" if it has question (str), options (list) and answer (int); otherwise \"invalid\". Bad JSON is also invalid.\nExpected output:\nok\ninvalid\ninvalid",
              starter:
                'import json\nreplies = [\n    \'{"question": "2+2?", "options": ["3", "4"], "answer": 1}\',\n    \'{"question": "2+2?", "answer": "four"}\',\n    "Sure! Here is your quiz: ...",\n]\n\ndef valid(text):\n    pass\n\nfor r in replies:\n    print("ok" if valid(r) else "invalid")',
              expectOutput: "ok\ninvalid\ninvalid",
              solution:
                'import json\nreplies = [\n    \'{"question": "2+2?", "options": ["3", "4"], "answer": 1}\',\n    \'{"question": "2+2?", "answer": "four"}\',\n    "Sure! Here is your quiz: ...",\n]\n\ndef valid(text):\n    try:\n        d = json.loads(text)\n    except json.JSONDecodeError:\n        return False\n    return isinstance(d.get("question"), str) and isinstance(d.get("options"), list) and isinstance(d.get("answer"), int)\n\nfor r in replies:\n    print("ok" if valid(r) else "invalid")',
            },
          ],
        },
      ],
    },
    {
      title: "Building with APIs",
      lessons: [
        {
          slug: "your-first-api-call",
          title: "Your first API call",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Talking to a model over HTTP",
              emoji: "📡",
              body: [
                "LLM providers offer an API: you send a request (model name, messages, settings) and get a response back.",
                "Authentication uses a secret API key. Keep it in an environment variable, never in your code, screenshots or GitHub.",
                "Usage is billed per token, so set limits like max_tokens. Ask a parent or teacher before creating any paid account.",
              ],
              code:
                'import os\nfrom anthropic import Anthropic\n\nclient = Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])\nreply = client.messages.create(\n    model="<model-name>",\n    max_tokens=300,\n    messages=[{"role": "user", "content": "Explain gravity in 2 lines."}],\n)\nprint(reply.content[0].text)',
            },
            {
              kind: "quiz",
              question: "Where should your API key live?",
              options: ["In your Python file", "In an environment variable or secret manager", "In a public GitHub repo", "In the app's HTML"],
              answer: 1,
              explain: "Anyone with your key can spend your money. Keep it out of code and out of the browser.",
            },
            {
              kind: "code",
              title: "Build the request",
              instructions: "Build the request dictionary for a chat API and print its message count and max_tokens.\nExpected output:\n2 messages, max 200 tokens",
              starter: 'request = {\n    "model": "<model-name>",\n    "max_tokens": 200,\n    "system": "You are a helpful tutor.",\n    "messages": [],\n}\n# add a user message and print the summary\n',
              expectOutput: "2 messages, max 200 tokens",
              hint: 'Append {"role": "user", "content": "..."} twice (or a user then an assistant message).',
              solution: 'request = {\n    "model": "<model-name>",\n    "max_tokens": 200,\n    "system": "You are a helpful tutor.",\n    "messages": [],\n}\nrequest["messages"].append({"role": "user", "content": "What is an atom?"})\nrequest["messages"].append({"role": "user", "content": "Keep it short."})\nprint(f"{len(request[\'messages\'])} messages, max {request[\'max_tokens\']} tokens")',
            },
          ],
        },
        {
          slug: "chat-history-and-memory",
          title: "Chat history and memory",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "The model is stateless",
              emoji: "🔁",
              body: [
                "Each API call is independent. To hold a conversation, you resend the history: alternating user and assistant messages.",
                "Long chats hit the context window and cost more tokens. Trim old turns or summarise them.",
              ],
            },
            {
              kind: "code",
              title: "Keep the last turns",
              instructions: "Keep only the last 4 messages before sending. Print the roles that remain.\nExpected output:\n['user', 'assistant', 'user', 'assistant']",
              starter:
                'history = [\n    {"role": "user", "content": "Hi"},\n    {"role": "assistant", "content": "Hello!"},\n    {"role": "user", "content": "What is pH?"},\n    {"role": "assistant", "content": "A measure of acidity."},\n    {"role": "user", "content": "Example?"},\n    {"role": "assistant", "content": "Lemon juice is about pH 2."},\n]\n',
              expectOutput: "['user', 'assistant', 'user', 'assistant']",
              solution:
                'history = [\n    {"role": "user", "content": "Hi"},\n    {"role": "assistant", "content": "Hello!"},\n    {"role": "user", "content": "What is pH?"},\n    {"role": "assistant", "content": "A measure of acidity."},\n    {"role": "user", "content": "Example?"},\n    {"role": "assistant", "content": "Lemon juice is about pH 2."},\n]\nprint([m["role"] for m in history[-4:]])',
            },
            {
              kind: "quiz",
              question: "Your chatbot forgets the user's name after 50 messages. Why?",
              options: ["The model got tired", "The early message was trimmed out of the context it receives", "Names aren't allowed", "The API key expired"],
              answer: 1,
              explain: "Save key facts separately (a short summary or memory) and include them in every request.",
            },
          ],
        },
        {
          slug: "images-and-multimodal",
          title: "Images and multimodal",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Beyond text",
              emoji: "🖼️",
              body: [
                "Multimodal models accept images (and sometimes audio) alongside text: \"What does this graph show?\"",
                "Image generators create pictures from text prompts.",
                "Uses: describing diagrams, reading handwriting, checking a science-lab photo. Always check the output, as models can misread images.",
                "Never upload photos of other people without their permission, and never create fake images of real people.",
              ],
            },
            {
              kind: "quiz",
              question: "Which is a responsible multimodal use?",
              options: ["Making a fake photo of a teacher", "Asking a model to explain a graph from your textbook", "Uploading a classmate's photo without asking", "Generating fake ID cards"],
              answer: 1,
              explain: "Use AI to learn and create, never to deceive or invade someone's privacy.",
            },
            {
              kind: "code",
              title: "A multimodal message",
              instructions: "Build a message with an image part and a text part, then print the content types.\nExpected output:\n['image', 'text']",
              starter: 'message = {"role": "user", "content": []}\n',
              expectOutput: "['image', 'text']",
              solution: 'message = {"role": "user", "content": []}\nmessage["content"].append({"type": "image", "source": "graph.png"})\nmessage["content"].append({"type": "text", "text": "What trend does this graph show?"})\nprint([part["type"] for part in message["content"]])',
            },
          ],
        },
      ],
    },
    {
      title: "RAG & Responsibility",
      lessons: [
        {
          slug: "embeddings-and-search",
          title: "Embeddings and search",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Search by meaning",
              emoji: "🔎",
              body: [
                "To answer from a textbook, first find the relevant passages.",
                "Split the book into chunks, turn each into an embedding (a meaning vector), and store them.",
                "For a question, embed it too, and pick the chunks with the highest similarity.",
              ],
            },
            {
              kind: "code",
              title: "Rank the chunks",
              instructions: "Rank chunks by word overlap with the question (a simple stand-in for embedding similarity) and print the best one.\nExpected output:\nPhotosynthesis happens in the chloroplasts of plant cells.",
              starter:
                'chunks = [\n    "The mitochondria release energy in cells.",\n    "Photosynthesis happens in the chloroplasts of plant cells.",\n    "Newton\'s first law describes inertia.",\n]\nquestion = "Where does photosynthesis happen in plant cells?"\n\ndef words(s):\n    return set(s.lower().replace("?", "").replace(".", "").split())\n',
              expectOutput: "Photosynthesis happens in the chloroplasts of plant cells.",
              solution:
                'chunks = [\n    "The mitochondria release energy in cells.",\n    "Photosynthesis happens in the chloroplasts of plant cells.",\n    "Newton\'s first law describes inertia.",\n]\nquestion = "Where does photosynthesis happen in plant cells?"\n\ndef words(s):\n    return set(s.lower().replace("?", "").replace(".", "").split())\n\nprint(max(chunks, key=lambda c: len(words(c) & words(question))))',
            },
          ],
        },
        {
          slug: "build-a-rag-chatbot",
          title: "Build a RAG chatbot",
          minutes: 15,
          steps: [
            {
              kind: "puzzle",
              prompt: "Order the RAG pipeline:",
              items: ["Split the textbook into chunks", "Embed and store the chunks", "Embed the student's question", "Retrieve the most similar chunks", "Send question + chunks to the LLM", "Show the answer with its source"],
              explain: "Retrieval-augmented generation grounds answers in your own documents.",
            },
            {
              kind: "code",
              title: "Assemble the grounded prompt",
              instructions: "Build the prompt from the retrieved chunks and the question.\nExpected output:\nAnswer only from the sources. If unsure, say you don't know.\n[1] Acids have pH below 7.\n[2] Bases have pH above 7.\nQuestion: Is pH 3 acidic?",
              starter: 'retrieved = ["Acids have pH below 7.", "Bases have pH above 7."]\nquestion = "Is pH 3 acidic?"\n',
              expectOutput: "Answer only from the sources. If unsure, say you don't know.\n[1] Acids have pH below 7.\n[2] Bases have pH above 7.\nQuestion: Is pH 3 acidic?",
              solution:
                'retrieved = ["Acids have pH below 7.", "Bases have pH above 7."]\nquestion = "Is pH 3 acidic?"\nlines = ["Answer only from the sources. If unsure, say you don\'t know."]\nfor i, chunk in enumerate(retrieved, 1):\n    lines.append(f"[{i}] {chunk}")\nlines.append(f"Question: {question}")\nprint("\\n".join(lines))',
            },
            {
              kind: "quiz",
              question: "Why number the sources [1], [2] in the prompt?",
              options: ["Decoration", "So the model can cite which source supports its answer, and users can check it", "To use more tokens", "Models need numbers"],
              answer: 1,
              explain: "Citations make answers verifiable, which is essential for study tools.",
            },
          ],
        },
        {
          slug: "bias-hallucination-and-safety",
          title: "Bias, hallucination and safety",
          minutes: 15,
          steps: [
            {
              kind: "explain",
              title: "Know the risks",
              emoji: "⚖️",
              body: [
                "Hallucination: fluent but false statements. Reduce with grounding (RAG), citations and \"I don't know\" instructions; always verify.",
                "Bias: models can reflect unfair patterns in their training data. Test outputs across names, genders, regions and languages.",
                "Privacy: don't send personal data you don't need. Tell users what's stored.",
                "Misuse: block harmful requests, keep humans in the loop for important decisions, and label AI-generated content.",
              ],
            },
            {
              kind: "code",
              title: "A simple output filter",
              instructions: "Before showing an answer, redact anything that looks like a 10-digit phone number. Print the cleaned text.\nExpected output:\nCall me at [redacted] after class.",
              starter: 'import re\ntext = "Call me at 9876543210 after class."\n',
              expectOutput: "Call me at [redacted] after class.",
              hint: 're.sub(r"\\b\\d{10}\\b", "[redacted]", text)',
              solution: 'import re\ntext = "Call me at 9876543210 after class."\nprint(re.sub(r"\\b\\d{10}\\b", "[redacted]", text))',
            },
            {
              kind: "quiz",
              question: "Your textbook bot answers confidently but gives no source. What should you add?",
              options: ["Nothing", "Citations to retrieved passages, plus \"I don't know\" when no passage supports the answer", "More emojis", "A longer answer"],
              answer: 1,
              explain: "Verifiable answers and honest uncertainty are the marks of a responsible AI app.",
            },
            {
              kind: "explain",
              title: "Builder badge earned!",
              emoji: "🎉",
              body: [
                "You can prompt well, call APIs safely, structure outputs, and build a grounded RAG chatbot.",
                "Project: build a chatbot for one chapter of your textbook, with citations, and test it with 20 questions.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
