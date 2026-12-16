import type { Course } from "../types";

export const webWizards: Course = {
  slug: "web-wizards",
  title: "Web Wizards",
  tagline: "Build and publish your own website with HTML, CSS and JavaScript.",
  band: "builders",
  track: "Web",
  emoji: "🌐",
  hours: 10,
  outcomes: ["Structure pages with HTML", "Style with CSS and layouts", "Add interactivity with JavaScript", "Publish a site online"],
  project: "A personal portfolio website",
  modules: [
    {
      title: "HTML",
      lessons: [
        {
          slug: "how-websites-work",
          title: "How websites work",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "A trip across the internet",
              scenes: [
                {
                  caption: "You type a web address and press Enter…",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "🧑‍💻", x: 25, size: 4, anim: "bounce", say: "thecodingscience…" },
                    { emoji: "💻", x: 60, size: 4, anim: "pulse", delay: 0.4 },
                  ],
                },
                {
                  caption: "Your browser sends a request across the internet to a server, a computer that stores the website.",
                  bg: "bg-gradient-to-b from-violet-200 to-violet-50",
                  actors: [
                    { emoji: "📨", x: 30, size: 4, anim: "slide-right" },
                    { emoji: "🖥️", x: 75, size: 5, anim: "pulse", delay: 0.6 },
                  ],
                },
                {
                  caption: "The server sends back files (HTML, CSS and JavaScript) and your browser turns them into a page.",
                  bg: "bg-gradient-to-b from-emerald-100 to-emerald-50",
                  actors: [
                    { emoji: "📄", x: 25, size: 3, anim: "pop" },
                    { emoji: "🎨", x: 45, size: 3, anim: "pop", delay: 0.3 },
                    { emoji: "⚡", x: 65, size: 3, anim: "pop", delay: 0.6 },
                    { emoji: "🌐", x: 85, size: 4, anim: "bounce", delay: 0.9 },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "The three languages of the web",
              emoji: "🧱",
              body: [
                "HTML is the structure: headings, paragraphs, images and links. Think of it as the skeleton.",
                "CSS is the style: colours, fonts and layout. Think of it as the clothes.",
                "JavaScript is the behaviour: buttons that react, quizzes and games. Think of it as the muscles.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Order what happens when you visit a website:",
              items: [
                "You type the address and press Enter",
                "The browser sends a request to the server",
                "The server sends back HTML, CSS and JavaScript",
                "The browser draws the page on your screen",
              ],
              explain: "Request → response → render. This happens in less than a second!",
            },
            {
              kind: "quiz",
              question: "Which language controls the colours and fonts of a page?",
              options: ["HTML", "CSS", "JavaScript", "Python"],
              answer: 1,
              explain: "CSS (Cascading Style Sheets) handles how things look.",
            },
          ],
        },
        {
          slug: "tags-headings-and-images",
          title: "Tags, headings and images",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Tags wrap content",
              emoji: "🏷️",
              body: [
                "HTML uses tags in angle brackets. Most come in pairs: an opening tag `<p>` and a closing tag `</p>`.",
                "`<h1>` is the biggest heading, down to `<h6>`, the smallest. `<p>` is a paragraph.",
                "Every page has the same skeleton: `<html>`, then `<head>` (title and settings) and `<body>` (what you see).",
              ],
              code:
                '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My Page</title>\n  </head>\n  <body>\n    <h1>Hi, I\'m Zara!</h1>\n    <p>I love coding and cricket.</p>\n  </body>\n</html>',
            },
            {
              kind: "explain",
              title: "Images",
              emoji: "🖼️",
              body: [
                "`<img>` shows a picture. It has no closing tag.",
                "`src` is the image's address. `alt` describes the image for people who can't see it. Always include alt text!",
              ],
              code: '<img src="me.jpg" alt="Zara holding a cricket bat">',
            },
            {
              kind: "quiz",
              question: "Which tag makes the most important (biggest) heading?",
              options: ["<h6>", "<h1>", "<head>", "<p>"],
              answer: 1,
              explain: "<h1> is the main heading. <head> is different: it holds page settings, not visible text.",
            },
            {
              kind: "quiz",
              question: "Why should every image have alt text?",
              options: [
                "It makes the image load faster",
                "Screen readers read it aloud for people who can't see the image",
                "It changes the image's colour",
                "It isn't needed",
              ],
              answer: 1,
              explain: "Alt text makes the web accessible, and it shows up if the image fails to load.",
            },
            {
              kind: "code",
              title: "Build HTML with Python",
              instructions:
                "Websites are often built by programs. Use an f-string to make a heading with the name inside <h1> tags.\nExpected output:\n<h1>Hi, I'm Zara!</h1>",
              starter: 'name = "Zara"\n',
              expectOutput: "<h1>Hi, I'm Zara!</h1>",
              solution: 'name = "Zara"\nprint(f"<h1>Hi, I\'m {name}!</h1>")',
            },
          ],
        },
        {
          slug: "links-and-lists",
          title: "Links and lists",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Links connect the web",
              emoji: "🔗",
              body: [
                "`<a>` makes a link. The `href` attribute says where it goes.",
                "Links can go to other websites or to other pages on your own site.",
              ],
              code: '<a href="https://en.wikipedia.org">Visit Wikipedia</a>\n<a href="projects.html">My projects</a>',
            },
            {
              kind: "explain",
              title: "Lists",
              emoji: "📝",
              body: [
                "`<ul>` is an unordered (bullet) list. `<ol>` is an ordered (numbered) list.",
                "Each item goes in an `<li>` tag.",
              ],
              code: "<ul>\n  <li>Python</li>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>",
            },
            {
              kind: "quiz",
              question: "Which attribute holds a link's destination?",
              options: ["src", "href", "alt", "link"],
              answer: 1,
              explain: "href (hypertext reference) is where the link goes. src is for images.",
            },
            {
              kind: "code",
              title: "Generate a list",
              instructions:
                "Turn the Python list into an HTML bullet list. Print <ul>, then one <li> line per hobby, then </ul>.\nExpected output:\n<ul>\n<li>coding</li>\n<li>cricket</li>\n<li>drawing</li>\n</ul>",
              starter: 'hobbies = ["coding", "cricket", "drawing"]\n',
              expectOutput: "<ul>\n<li>coding</li>\n<li>cricket</li>\n<li>drawing</li>\n</ul>",
              solution: 'hobbies = ["coding", "cricket", "drawing"]\nprint("<ul>")\nfor h in hobbies:\n    print(f"<li>{h}</li>")\nprint("</ul>")',
            },
          ],
        },
      ],
    },
    {
      title: "CSS",
      lessons: [
        {
          slug: "colours-and-fonts",
          title: "Colours and fonts",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "CSS rules",
              emoji: "🎨",
              body: [
                "A CSS rule has a selector (which elements) and declarations (what to change).",
                "Each declaration is `property: value;`.",
                "Colours can be names (`tomato`) or hex codes (`#1946df`): red, green and blue mixed together.",
              ],
              code: "h1 {\n  color: #1946df;\n  font-family: Arial, sans-serif;\n  font-size: 40px;\n}\n\np {\n  color: #333333;\n  line-height: 1.6;\n}",
            },
            {
              kind: "explain",
              title: "Classes",
              emoji: "🏷️",
              body: [
                "To style only some elements, give them a class: `<p class=\"highlight\">`.",
                "In CSS, a class selector starts with a dot: `.highlight { … }`.",
              ],
              code: ".highlight {\n  background-color: #ffc83d;\n  font-weight: bold;\n}",
            },
            {
              kind: "quiz",
              question: "Which selector styles every element with class=\"card\"?",
              options: ["card", "#card", ".card", "<card>"],
              answer: 2,
              explain: "A dot selects a class. A # selects an id.",
            },
            {
              kind: "quiz",
              question: "Good contrast matters. Which text is easiest to read on a white background?",
              options: ["Light yellow text", "Pale grey text", "Dark navy text", "White text"],
              answer: 2,
              explain: "Dark text on a light background has strong contrast, so everyone (including people with low vision) can read it.",
            },
          ],
        },
        {
          slug: "boxes-and-flexbox",
          title: "Boxes and flexbox",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Everything is a box",
              emoji: "📦",
              body: [
                "Every element is a box with four layers: content, padding (space inside), border, and margin (space outside).",
                "Padding pushes the border away from the content. Margin pushes other boxes away.",
              ],
              code: ".card {\n  padding: 16px;\n  border: 2px solid #1a1d33;\n  margin: 12px;\n  border-radius: 12px;\n}",
            },
            {
              kind: "puzzle",
              prompt: "Order the box layers from inside to outside:",
              items: ["Content", "Padding", "Border", "Margin"],
              explain: "Content sits in the middle, wrapped by padding, then the border, then margin on the outside.",
            },
            {
              kind: "explain",
              title: "Flexbox lines things up",
              emoji: "↔️",
              body: [
                "`display: flex` on a container puts its children in a row.",
                "`gap` adds space between them. `justify-content` spreads them out. `align-items` lines them up vertically.",
                "`flex-wrap: wrap` lets items move onto a new line when there's no room.",
              ],
              code: ".projects {\n  display: flex;\n  gap: 16px;\n  flex-wrap: wrap;\n  justify-content: center;\n}",
            },
            {
              kind: "quiz",
              question: "You want three project cards side by side with space between them. What do you add to their container?",
              options: ["display: flex; gap: 16px;", "color: red;", "font-size: 3px;", "margin: 0;"],
              answer: 0,
              explain: "Flexbox puts the children in a row, and gap adds even spacing.",
            },
          ],
        },
        {
          slug: "making-it-mobile-friendly",
          title: "Making it mobile-friendly",
          minutes: 12,
          steps: [
            {
              kind: "story",
              title: "Tiny screens",
              scenes: [
                {
                  caption: "Most people will visit your site on a phone, not a laptop.",
                  bg: "bg-gradient-to-b from-sky-100 to-sky-50",
                  actors: [
                    { emoji: "💻", x: 30, size: 5, anim: "pulse" },
                    { emoji: "📱", x: 70, size: 4, anim: "bounce", delay: 0.4, say: "Fit me too!" },
                  ],
                },
              ],
            },
            {
              kind: "explain",
              title: "Responsive design",
              emoji: "📱",
              body: [
                "Add the viewport tag in `<head>` so phones don't zoom out: `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`.",
                "Use flexible sizes like `%` and `max-width` instead of fixed pixel widths.",
                "Media queries change styles on smaller screens.",
              ],
              code: "img {\n  max-width: 100%;\n}\n\n@media (max-width: 600px) {\n  .projects {\n    flex-direction: column;\n  }\n}",
            },
            {
              kind: "quiz",
              question: "What does @media (max-width: 600px) { … } do?",
              options: [
                "Plays a video",
                "Applies the styles inside only on screens 600px wide or narrower",
                "Makes the page 600px wide always",
                "Deletes the page on phones",
              ],
              answer: 1,
              explain: "Media queries let one website adapt to phones, tablets and laptops.",
            },
            {
              kind: "quiz",
              question: "Why use max-width: 100% on images?",
              options: ["So images never overflow a small screen", "To make images blurry", "To hide images", "To make them load slower"],
              answer: 0,
              explain: "The image shrinks to fit its container on small screens, but never grows bigger than its real size.",
            },
          ],
        },
      ],
    },
    {
      title: "JavaScript",
      lessons: [
        {
          slug: "buttons-that-do-things",
          title: "Buttons that do things",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "JavaScript reacts to events",
              emoji: "🖱️",
              body: [
                "JavaScript runs in the browser and can change the page while you use it.",
                "`document.querySelector()` finds an element. `addEventListener(\"click\", …)` runs code when it's clicked.",
                "Changing `textContent` changes the words on the page.",
              ],
              code:
                '<button id="like">👍 Like</button>\n<p id="count">0 likes</p>\n\n<script>\n  let likes = 0;\n  const button = document.querySelector("#like");\n  button.addEventListener("click", () => {\n    likes = likes + 1;\n    document.querySelector("#count").textContent = likes + " likes";\n  });\n</script>',
            },
            {
              kind: "explain",
              title: "Python vs. JavaScript",
              emoji: "🔁",
              body: [
                "You already know the ideas! Only the spelling changes.",
                "Python `print(x)` → JavaScript `console.log(x)`.",
                "Python `if x > 5:` → JavaScript `if (x > 5) { … }` (curly braces instead of indentation).",
                "Python `x = 0` → JavaScript `let x = 0;`.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Order what happens when someone clicks the Like button:",
              items: ["The browser notices the click event", "The listener function runs", "likes goes up by 1", "The page text updates"],
              explain: "Event → listener → update a variable → update the page. That's how almost all interactivity works.",
            },
            {
              kind: "quiz",
              question: "Which JavaScript line finds the element with id=\"score\"?",
              options: ['document.querySelector("#score")', 'find("score")', "print(score)", "<score>"],
              answer: 0,
              explain: "querySelector uses CSS selectors, so # means id, just like in CSS.",
            },
          ],
        },
        {
          slug: "a-quiz-on-your-website",
          title: "A quiz on your website",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "The quiz plan",
              emoji: "❓",
              body: [
                "Store questions as data: a list of objects, each with a question, choices and the correct answer.",
                "Show one question at a time. When a choice is clicked, check it, update the score, and move on.",
                "This is the same logic in any language, so let's build the brain in Python first.",
              ],
              code:
                'const questions = [\n  { q: "2 + 2?", choices: ["3", "4"], answer: 1 },\n  { q: "Capital of India?", choices: ["Mumbai", "New Delhi"], answer: 1 },\n];',
            },
            {
              kind: "code",
              title: "Quiz brain in Python",
              instructions:
                "Check each player answer against the correct answer, then print the score.\nExpected output:\nCorrect!\nWrong, it was New Delhi\nCorrect!\nScore: 2/3",
              starter:
                'questions = [\n    {"q": "2 + 2?", "choices": ["3", "4"], "answer": 1},\n    {"q": "Capital of India?", "choices": ["Mumbai", "New Delhi"], "answer": 1},\n    {"q": "HTML is for…", "choices": ["structure", "music"], "answer": 0},\n]\nplayer = [1, 0, 0]\nscore = 0\nfor i, item in enumerate(questions):\n    pass\nprint(f"Score: {score}/{len(questions)}")',
              expectOutput: "Correct!\nWrong, it was New Delhi\nCorrect!\nScore: 2/3",
              hint: 'if player[i] == item["answer"]: print("Correct!") and add 1. Otherwise print("Wrong, it was", item["choices"][item["answer"]]).',
              solution:
                'questions = [\n    {"q": "2 + 2?", "choices": ["3", "4"], "answer": 1},\n    {"q": "Capital of India?", "choices": ["Mumbai", "New Delhi"], "answer": 1},\n    {"q": "HTML is for…", "choices": ["structure", "music"], "answer": 0},\n]\nplayer = [1, 0, 0]\nscore = 0\nfor i, item in enumerate(questions):\n    if player[i] == item["answer"]:\n        print("Correct!")\n        score += 1\n    else:\n        print("Wrong, it was", item["choices"][item["answer"]])\nprint(f"Score: {score}/{len(questions)}")',
            },
            {
              kind: "explain",
              title: "The same in JavaScript",
              emoji: "⚡",
              body: ["In the browser, each choice becomes a button, and the check runs when it's clicked."],
              code:
                'function check(choiceIndex) {\n  const item = questions[current];\n  if (choiceIndex === item.answer) {\n    score++;\n    feedback.textContent = "Correct!";\n  } else {\n    feedback.textContent = "Wrong, it was " + item.choices[item.answer];\n  }\n  current++;\n}',
            },
            {
              kind: "quiz",
              question: "In JavaScript, what does score++ do?",
              options: ["Adds 1 to score", "Doubles score", "Deletes score", "Prints score"],
              answer: 0,
              explain: "score++ is short for score = score + 1, like score += 1 in Python.",
            },
          ],
        },
        {
          slug: "publish-your-site",
          title: "Publish your site",
          minutes: 12,
          steps: [
            {
              kind: "explain",
              title: "Going live",
              emoji: "🚀",
              body: [
                "To publish, your files must be on a web server with a public address (URL).",
                "Free hosts for student sites include GitHub Pages, Netlify and Vercel. Ask a parent or teacher to help you set up an account.",
                "Most hosts let you upload your folder (index.html, style.css, script.js and images) and give you a link to share.",
              ],
            },
            {
              kind: "puzzle",
              prompt: "Order the steps to publish your portfolio:",
              items: [
                "Check every page and link works on your computer",
                "Test it on a phone-sized screen",
                "Upload your files to a free host",
                "Open the live link and test again",
                "Share the link with friends and family",
              ],
              explain: "Test locally, test on mobile, upload, test live, then share.",
            },
            {
              kind: "quiz",
              question: "What should your home page file usually be called?",
              options: ["home.txt", "index.html", "page1.css", "website.py"],
              answer: 1,
              explain: "Servers show index.html by default when someone visits your site's address.",
            },
            {
              kind: "quiz",
              question: "What should you NOT put on a public portfolio site?",
              options: ["Your projects", "Your favourite hobbies", "Your home address and phone number", "A short About Me"],
              answer: 2,
              explain: "Anyone can see a public website. Keep personal details private.",
            },
            {
              kind: "explain",
              title: "You're a Web Wizard!",
              emoji: "🧙",
              body: [
                "You know how the web works, how to structure pages with HTML, style them with CSS, and bring them to life with JavaScript.",
                "Keep adding projects to your portfolio as you learn. It grows with you!",
              ],
            },
          ],
        },
      ],
    },
  ],
};
