import type { Course } from "../types";

export const agenticAiLab: Course = {
  slug: "agentic-ai-lab",
  title: "Agentic AI Lab",
  tagline: "Build AI agents that plan, use tools and get real tasks done.",
  band: "innovators",
  track: "Agentic AI",
  emoji: "🕹️",
  hours: 14,
  outcomes: [
    "Explain the perceive → think → act loop of an agent",
    "Give an LLM tools (functions) and let it decide when to use them",
    "Add memory, planning and guardrails",
    "Ship a study-buddy agent as a portfolio project",
  ],
  project: "A homework study-buddy agent with search, calculator and quiz tools",
  modules: [
    {
      title: "What Makes an Agent?",
      lessons: [
        {
          slug: "what-is-an-agent",
          title: "From chatbot to agent",
          minutes: 14,
          steps: [
            {
              kind: "story",
              title: "Chatbot vs. agent",
              scenes: [
                {
                  caption: "A chatbot answers questions. Ask it the weather and it says: \"I can't check that.\"",
                  bg: "bg-gradient-to-b from-slate-300 to-slate-100",
                  actors: [
                    { emoji: "💬", x: 35, size: 5, anim: "pulse", say: "I can't check that." },
                    { emoji: "🌦️", x: 72, size: 4, anim: "float", delay: 0.4 },
                  ],
                },
                {
                  caption: "An AGENT can use tools: it calls a weather API, reads the result, then answers.",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [
                    { emoji: "🧠", x: 25, size: 4, anim: "pulse" },
                    { emoji: "🛠️", x: 50, size: 4, anim: "spin", delay: 0.3 },
                    { emoji: "🌦️", x: 75, size: 4, anim: "pop", delay: 0.7, say: "28°C ☀️" },
                  ],
                },
                {
                  caption: "It loops: look at the goal → think → pick a tool → act → observe → repeat until done.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "👀", x: 20, size: 3, anim: "pop" },
                    { emoji: "💭", x: 40, size: 3, anim: "pop", delay: 0.3 },
                    { emoji: "⚡", x: 60, size: 3, anim: "pop", delay: 0.6 },
                    { emoji: "🔁", x: 80, size: 3, anim: "spin", delay: 0.9 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "The agent loop",
              emoji: "🔁",
              body: [
                "An AI agent = a language model (the brain) + tools (hands) + a loop (persistence).",
                "Each turn, the model reads the goal and what has happened so far, then either calls a tool or gives a final answer.",
                "Tools are just functions: search the web, run code, read a file, send a message.",
                "Guardrails matter: limit which tools an agent can use and always keep a human in the loop for risky actions.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Put one turn of the agent loop in order.",
              items: [
                "Read the goal and history",
                "Decide which tool to use",
                "Call the tool",
                "Observe the tool's result",
                "Answer, or loop again",
              ],
              explain: "That's the core of every agent framework, from simple scripts to advanced coding agents.",
            },
            {
              kind: "quiz",
              question: "What turns a chatbot into an agent?",
              options: [
                "A bigger font",
                "Access to tools and a loop to keep working toward a goal",
                "Talking faster",
                "Using more emojis",
              ],
              answer: 1,
              explain: "Tools let it act in the world; the loop lets it keep going until the goal is met.",
            },
            {
              kind: "code",
              title: "Simulate a tiny agent",
              instructions:
                "This mini agent uses a rule-based 'brain' instead of an LLM so you can see the loop. Fill in the calculator tool so it returns a + b, then run it. Expected output:\nThinking: need to add numbers\nTool add(17, 25) -> 42\nAnswer: 42",
              starter:
                'def add(a, b):\n    # TODO: return the sum\n    return 0\n\nTOOLS = {"add": add}\n\ndef brain(goal, history):\n    if not history:\n        print("Thinking: need to add numbers")\n        return ("tool", "add", (17, 25))\n    return ("answer", history[-1])\n\ngoal = "What is 17 + 25?"\nhistory = []\nwhile True:\n    decision = brain(goal, history)\n    if decision[0] == "tool":\n        name, args = decision[1], decision[2]\n        result = TOOLS[name](*args)\n        print(f"Tool {name}{args} -> {result}")\n        history.append(result)\n    else:\n        print("Answer:", decision[1])\n        break',
              expectOutput: "Thinking: need to add numbers\nTool add(17, 25) -> 42\nAnswer: 42",
              hint: "Replace `return 0` with `return a + b`.",
              solution:
                'def add(a, b):\n    return a + b\n\nTOOLS = {"add": add}\n\ndef brain(goal, history):\n    if not history:\n        print("Thinking: need to add numbers")\n        return ("tool", "add", (17, 25))\n    return ("answer", history[-1])\n\ngoal = "What is 17 + 25?"\nhistory = []\nwhile True:\n    decision = brain(goal, history)\n    if decision[0] == "tool":\n        name, args = decision[1], decision[2]\n        result = TOOLS[name](*args)\n        print(f"Tool {name}{args} -> {result}")\n        history.append(result)\n    else:\n        print("Answer:", decision[1])\n        break',
            },
          ],
        },
        { slug: "llm-basics", title: "How LLMs think (tokens & prompts)", minutes: 12 },
        { slug: "tool-calling", title: "Tool calling with an LLM API", minutes: 15 },
      ],
    },
    {
      title: "Memory, Planning & Safety",
      lessons: [
        { slug: "memory", title: "Short- and long-term memory", minutes: 15 },
        { slug: "planning", title: "Planning multi-step tasks", minutes: 15 },
        { slug: "guardrails", title: "Guardrails & human-in-the-loop", minutes: 12 },
      ],
    },
    {
      title: "Capstone: Study-Buddy Agent",
      lessons: [
        { slug: "capstone-design", title: "Design the agent", minutes: 15 },
        { slug: "capstone-build", title: "Build & test the tools", minutes: 25 },
        { slug: "capstone-evaluate", title: "Evaluate, deploy & demo", minutes: 20 },
      ],
    },
  ],
};
