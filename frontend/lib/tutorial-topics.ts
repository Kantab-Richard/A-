import { TopicNode, Tutorial, TutorialSection } from "@/types";

type CourseTopicConfig = {
  tutorialSlug: string;
  courseLabel: string;
  topics: TopicNode[];
};

function buildSection(
  heading: string,
  body: string,
  exampleTitle: string,
  language: "html" | "css" | "javascript",
  code: string,
): TutorialSection {
  return { heading, body, exampleTitle, language, code };
}

export const courseTopicRegistry: CourseTopicConfig[] = [
  {
    tutorialSlug: "html-tutorial",
    courseLabel: "HTML",
    topics: [
      {
        title: "HTML Forms",
        slug: "forms",
        children: [
          {
            title: "HTML Forms",
            slug: "html-forms",
            summary: "Learn how forms collect user input with labels, actions, methods, and submit flows.",
            sections: [
              buildSection(
                "Creating a form",
                "Forms wrap controls that gather user input and submit it to a server or script.",
                "Basic form structure",
                "html",
                `<form action="/submit" method="post">\n  <label for="name">Name</label>\n  <input id="name" name="name" type="text" />\n  <button type="submit">Send</button>\n</form>`,
              ),
            ],
          },
          {
            title: "HTML Form Attributes",
            slug: "html-form-attributes",
            summary: "Understand action, method, autocomplete, target, and enctype for practical form behavior.",
            sections: [
              buildSection(
                "Useful form attributes",
                "Form attributes define where data goes and how the browser handles user interaction.",
                "Configured form element",
                "html",
                `<form action="/apply" method="post" autocomplete="on" enctype="multipart/form-data">\n  <input type="email" name="email" />\n</form>`,
              ),
            ],
          },
          {
            title: "HTML Form Elements",
            slug: "html-form-elements",
            summary: "Explore common form controls like input, select, textarea, fieldset, and button.",
            children: [
              {
                title: "Fieldsets and legends",
                slug: "fieldsets-and-legends",
                summary: "Group related controls to make forms easier to understand and more accessible.",
                sections: [
                  buildSection(
                    "Grouping controls",
                    "Fieldsets organize controls under a visible legend so users can scan long forms more easily.",
                    "Grouped form controls",
                    "html",
                    `<fieldset>\n  <legend>Contact details</legend>\n  <input type="tel" name="phone" />\n</fieldset>`,
                  ),
                ],
              },
            ],
          },
          {
            title: "HTML Input Types",
            slug: "html-input-types",
            summary: "Use the right input type for email, number, date, password, and file selection.",
            children: [
              {
                title: "Date and email inputs",
                slug: "date-and-email-inputs",
                summary: "Specialized inputs give users better keyboards, validation, and browser support.",
                sections: [
                  buildSection(
                    "Specialized controls",
                    "Input types improve usability by matching the field to the expected data.",
                    "Typed inputs",
                    "html",
                    `<input type="date" name="startDate" />\n<input type="email" name="email" />`,
                  ),
                ],
              },
            ],
          },
          {
            title: "HTML Input Attributes",
            slug: "html-input-attributes",
            summary: "Apply placeholder, required, min, max, pattern, readonly, and disabled correctly.",
            children: [
              {
                title: "Validation attributes",
                slug: "validation-attributes",
                summary: "Native validation helps you catch input mistakes before submission.",
                sections: [
                  buildSection(
                    "Constraint validation",
                    "Attributes like required and pattern create lightweight validation rules in the browser.",
                    "Validated input",
                    "html",
                    `<input type="text" name="code" pattern="[A-Z]{3}-[0-9]{2}" required />`,
                  ),
                ],
              },
            ],
          },
          {
            title: "Input Form Attributes",
            slug: "input-form-attributes",
            summary: "Control submission targets and behavior per input using formaction, formmethod, and formtarget.",
            sections: [
              buildSection(
                "Per-button behavior",
                "Input form attributes let one form submit to different destinations from different controls.",
                "Alternate submit target",
                "html",
                `<button type="submit" formaction="/draft" formmethod="post">Save Draft</button>`,
              ),
            ],
          },
        ],
      },
      {
        title: "HTML Graphics",
        slug: "graphics",
        children: [
          {
            title: "HTML Canvas",
            slug: "html-canvas",
            summary: "Use the canvas element for drawing shapes, text, and game-style graphics with JavaScript.",
            sections: [
              buildSection(
                "Drawing on canvas",
                "Canvas creates a programmable bitmap area for dynamic graphics.",
                "Simple canvas rectangle",
                "javascript",
                `const canvas = document.getElementById("stage");\nconst ctx = canvas.getContext("2d");\nctx.fillStyle = "#04aa6d";\nctx.fillRect(20, 20, 120, 60);`,
              ),
            ],
          },
          {
            title: "HTML SVG",
            slug: "html-svg",
            summary: "SVG gives you scalable vector graphics directly inside the document structure.",
            sections: [
              buildSection(
                "Inline SVG",
                "SVG stays sharp at any size and works well for diagrams, charts, and icons.",
                "SVG circle",
                "html",
                `<svg width="140" height="140" viewBox="0 0 140 140">\n  <circle cx="70" cy="70" r="40" fill="#04aa6d" />\n</svg>`,
              ),
            ],
          },
        ],
      },
      {
        title: "HTML Media",
        slug: "media",
        children: [
          {
            title: "HTML Media",
            slug: "html-media",
            summary: "Media elements allow you to embed audio, video, and third-party players responsively.",
            sections: [
              buildSection(
                "Media overview",
                "Modern media embeds should include controls, captions, and responsive wrappers.",
                "Basic media wrapper",
                "html",
                `<section class="media-card">\n  <h2>Lesson recording</h2>\n  <video controls width="320"></video>\n</section>`,
              ),
            ],
          },
          {
            title: "HTML Video",
            slug: "html-video",
            summary: "Add video sources, controls, poster images, and subtitles to create accessible playback.",
            children: [
              {
                title: "Subtitles and posters",
                slug: "subtitles-and-posters",
                summary: "Poster images and caption tracks make video content clearer before and during playback.",
                sections: [
                  buildSection(
                    "Accessible video",
                    "Combine multiple source files and track elements for better reach.",
                    "Video with captions",
                    "html",
                    `<video controls poster="/poster.jpg">\n  <source src="/lesson.mp4" type="video/mp4" />\n  <track kind="captions" src="/captions.vtt" srclang="en" />\n</video>`,
                  ),
                ],
              },
            ],
          },
          {
            title: "HTML Audio",
            slug: "html-audio",
            summary: "Play podcasts, pronunciation guides, or revision audio using the audio element.",
            children: [
              {
                title: "Audio controls",
                slug: "audio-controls",
                summary: "Audio elements can autoplay, loop, or stay manual with visible controls.",
                sections: [
                  buildSection(
                    "Simple audio player",
                    "Audio is lightweight and useful for revision material, speech, and music.",
                    "Audio element",
                    "html",
                    `<audio controls>\n  <source src="/lesson.mp3" type="audio/mpeg" />\n</audio>`,
                  ),
                ],
              },
            ],
          },
          {
            title: "HTML Plug-ins",
            slug: "html-plug-ins",
            summary: "Older plugin approaches are mostly legacy, so modern embeds should use safer native alternatives.",
            sections: [
              buildSection(
                "Legacy plugins",
                "Most modern browsers discourage plugin-based media in favor of built-in standards.",
                "Prefer native embeds",
                "html",
                `<!-- Prefer <video>, <audio>, or iframe embeds over legacy plugin tags -->`,
              ),
            ],
          },
          {
            title: "HTML YouTube",
            slug: "html-youtube",
            summary: "Embed YouTube responsibly with iframe wrappers and privacy-aware options.",
            sections: [
              buildSection(
                "Responsive iframe embed",
                "Wrap YouTube iframes so they scale across mobile and desktop layouts.",
                "Embedded video",
                "html",
                `<div class="video-frame">\n  <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" allowfullscreen></iframe>\n</div>`,
              ),
            ],
          },
        ],
      },
      {
        title: "HTML APIs",
        slug: "apis",
        children: [
          {
            title: "HTML Web APIs",
            slug: "html-web-apis",
            summary: "Web APIs extend HTML pages with browser capabilities like storage, sensors, networking, and timing.",
            sections: [
              buildSection(
                "What are Web APIs?",
                "The browser exposes JavaScript interfaces that interact with device features and document behavior.",
                "Console check",
                "javascript",
                `console.log("localStorage" in window);\nconsole.log("geolocation" in navigator);`,
              ),
            ],
          },
          {
            title: "HTML Geolocation",
            slug: "html-geolocation",
            summary: "Geolocation lets you request a user’s position for location-aware experiences.",
            sections: [
              buildSection(
                "Requesting position",
                "Geolocation requires user permission and should always explain why location is needed.",
                "Get current location",
                "javascript",
                `navigator.geolocation.getCurrentPosition((position) => {\n  console.log(position.coords.latitude, position.coords.longitude);\n});`,
              ),
            ],
          },
          {
            title: "HTML Drag and Drop",
            slug: "html-drag-and-drop",
            summary: "Create drag interactions for uploads, reordering, and move-based interfaces.",
            sections: [
              buildSection(
                "Drag events",
                "Drag and drop depends on dragstart, dragover, and drop event handling.",
                "Drop zone skeleton",
                "javascript",
                `dropZone.addEventListener("dragover", (event) => event.preventDefault());\ndropZone.addEventListener("drop", (event) => {\n  event.preventDefault();\n});`,
              ),
            ],
          },
          {
            title: "HTML Web Storage",
            slug: "html-web-storage",
            summary: "Persist small amounts of user data with localStorage and sessionStorage.",
            sections: [
              buildSection(
                "Saving preferences",
                "Web storage is ideal for theme preferences, drafts, and lightweight client state.",
                "Store a value",
                "javascript",
                `localStorage.setItem("theme", "dark");\nconst theme = localStorage.getItem("theme");`,
              ),
            ],
          },
        ],
      },
    ],
  },
  {
    tutorialSlug: "css-tutorial",
    courseLabel: "CSS",
    topics: [
      {
        title: "CSS Foundations",
        slug: "foundations",
        children: [
          {
            title: "Selectors",
            slug: "selectors",
            summary: "Selectors target the exact elements you want to style using tags, classes, IDs, and relationships.",
            sections: [
              buildSection("Targeting elements", "Selectors are the entry point to all styling work in CSS.", "Selector examples", "css", `h1 { color: #04aa6d; }\n.card { padding: 24px; }\nnav a:hover { text-decoration: underline; }`),
            ],
          },
          {
            title: "The Box Model",
            slug: "box-model",
            summary: "Margin, border, padding, and content together define how elements occupy space.",
            sections: [
              buildSection("Visual spacing", "Understanding the box model helps you debug layout and spacing issues faster.", "Box model rule", "css", `.panel {\n  margin: 16px;\n  padding: 24px;\n  border: 1px solid #d8e5dc;\n}`),
            ],
          },
        ],
      },
      {
        title: "Layout",
        slug: "layout",
        children: [
          {
            title: "Flexbox",
            slug: "flexbox",
            summary: "Flexbox aligns content along one axis and is ideal for toolbars, cards, and nav rows.",
            sections: [
              buildSection("One-dimensional layout", "Flexbox is great when items need alignment, spacing, or wrapping in a row or column.", "Flex container", "css", `.toolbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}`),
            ],
          },
          {
            title: "Grid",
            slug: "grid",
            summary: "CSS Grid handles two-dimensional layouts like dashboards, galleries, and content shells.",
            children: [
              {
                title: "Auto-fit grids",
                slug: "auto-fit-grids",
                summary: "Auto-fit and minmax help responsive grids expand and contract naturally.",
                sections: [
                  buildSection("Responsive tracks", "Grid lets you create powerful responsive patterns with very little code.", "Auto-fit columns", "css", `.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}`),
                ],
              },
            ],
          },
          {
            title: "Positioning",
            slug: "positioning",
            summary: "Position static, relative, absolute, fixed, and sticky elements with intention.",
            sections: [
              buildSection("Sticky UI", "Positioning is useful for overlays, badges, tooltips, and sticky navigation.", "Sticky sidebar", "css", `.sidebar {\n  position: sticky;\n  top: 24px;\n}`),
            ],
          },
        ],
      },
    ],
  },
  {
    tutorialSlug: "javascript-tutorial",
    courseLabel: "JAVASCRIPT",
    topics: [
      {
        title: "JavaScript Basics",
        slug: "basics",
        children: [
          {
            title: "Variables",
            slug: "variables",
            summary: "Store values with let and const so your logic can react to user input and state changes.",
            sections: [
              buildSection("Declaring values", "Variables are how JavaScript keeps track of values while code runs.", "Let and const", "javascript", `const appName = "A+ Academy";\nlet visits = 0;\nvisits += 1;`),
            ],
          },
          {
            title: "Functions",
            slug: "functions",
            summary: "Functions package logic into reusable blocks and keep larger apps maintainable.",
            sections: [
              buildSection("Reusable logic", "Functions make repeated behavior easier to test and reason about.", "Arrow function", "javascript", `const greet = (name) => \`Hello, \${name}\`;\nconsole.log(greet("Learner"));`),
            ],
          },
        ],
      },
      {
        title: "Browser APIs",
        slug: "browser-apis",
        children: [
          {
            title: "DOM Manipulation",
            slug: "dom-manipulation",
            summary: "Change page content, classes, and attributes by working with the DOM.",
            sections: [
              buildSection("Updating the DOM", "DOM APIs connect your code to visible interface changes.", "Selecting and updating", "javascript", `const heading = document.querySelector("h1");\nheading.textContent = "Updated from JavaScript";`),
            ],
          },
          {
            title: "Fetch API",
            slug: "fetch-api",
            summary: "Use fetch for network requests, JSON parsing, and async UI updates.",
            sections: [
              buildSection("Requesting data", "Fetch returns a promise that resolves to a response object.", "Fetch example", "javascript", `const response = await fetch("/api/news");\nconst data = await response.json();\nconsole.log(data);`),
            ],
          },
        ],
      },
    ],
  },
  {
    tutorialSlug: "python-tutorial",
    courseLabel: "PYTHON",
    topics: [
      {
        title: "Python Basics",
        slug: "basics",
        children: [
          {
            title: "Printing and Variables",
            slug: "printing-and-variables",
            summary: "Start with variables, strings, and simple output in Python.",
            sections: [
              buildSection("Python syntax overview", "Python favors readable code and simple structure.", "Python starter", "javascript", `const python = "name = 'A+ Learner'\\nprint(name)";\nconsole.log(python);`),
            ],
          },
          {
            title: "Lists and Loops",
            slug: "lists-and-loops",
            summary: "Iterate through collections using for loops and common list patterns.",
            sections: [
              buildSection("Looping patterns", "Lists are one of the most useful structures in beginner Python work.", "Python list loop", "javascript", `const python = "items = ['HTML', 'CSS', 'Python']\\nfor item in items:\\n    print(item)";\nconsole.log(python);`),
            ],
          },
        ],
      },
    ],
  },
  {
    tutorialSlug: "sql-tutorial",
    courseLabel: "SQL",
    topics: [
      {
        title: "SQL Statements",
        slug: "statements",
        children: [
          {
            title: "SELECT",
            slug: "select",
            summary: "Query the exact columns you need from a table using SELECT.",
            sections: [
              buildSection("Basic querying", "SELECT is the starting point for reading structured data.", "Select statement", "javascript", `const sql = "SELECT title, category FROM tutorials;";\nconsole.log(sql);`),
            ],
          },
          {
            title: "WHERE",
            slug: "where",
            summary: "Filter rows to only the records that match your conditions.",
            sections: [
              buildSection("Conditional filtering", "WHERE removes irrelevant rows before your results are returned.", "Filtered query", "javascript", `const sql = "SELECT * FROM tutorials WHERE category = 'HTML';";\nconsole.log(sql);`),
            ],
          },
          {
            title: "JOIN",
            slug: "join",
            summary: "Combine data from multiple tables to answer relational questions.",
            sections: [
              buildSection("Relational data", "JOIN clauses help you merge related records across tables.", "Join example", "javascript", `const sql = "SELECT t.title, q.question FROM tutorials t JOIN quizzes q ON q.tutorialId = t.id;";\nconsole.log(sql);`),
            ],
          },
        ],
      },
    ],
  },
  {
    tutorialSlug: "react",
    courseLabel: "REACT",
    topics: [
      {
        title: "React Essentials",
        slug: "react-essentials",
        children: [
          {
            title: "Components",
            slug: "components",
            summary: "Components split interfaces into reusable pieces that can be composed together.",
            sections: [
              buildSection("Reusable UI", "Components make large interfaces easier to organize and evolve.", "Simple React component", "javascript", `function Card({ title }) {\n  return <article className="card">{title}</article>;\n}`),
            ],
          },
          {
            title: "State and Effects",
            slug: "state-and-effects",
            summary: "State drives interactive UI while effects synchronize with browser or network behavior.",
            sections: [
              buildSection("Interactive logic", "State and effects power dynamic React applications.", "State example", "javascript", `const [count, setCount] = useState(0);\nuseEffect(() => {\n  document.title = String(count);\n}, [count]);`),
            ],
          },
        ],
      },
    ],
  },
  {
    tutorialSlug: "ai",
    courseLabel: "AI",
    topics: [
      {
        title: "AI Foundations",
        slug: "ai-foundations",
        children: [
          {
            title: "What is AI?",
            slug: "what-is-ai",
            summary: "AI systems learn patterns, reason over inputs, and generate responses or predictions.",
            sections: [
              buildSection("Core ideas", "AI combines data, models, and objectives to produce useful outcomes.", "AI concept note", "javascript", `console.log("AI systems detect patterns in data and use them to respond or predict.");`),
            ],
          },
          {
            title: "Prompting Basics",
            slug: "prompting-basics",
            summary: "Clear prompts improve quality by defining goals, constraints, and output format.",
            sections: [
              buildSection("Prompt structure", "Prompting works best when tasks, tone, and scope are explicit.", "Prompt template", "javascript", `const prompt = "Explain HTML forms for a beginner in five concise bullet points.";`),
            ],
          },
        ],
      },
    ],
  },
  {
    tutorialSlug: "bootcamp",
    courseLabel: "BOOTCAMP",
    topics: [
      {
        title: "Bootcamp Path",
        slug: "bootcamp-path",
        children: [
          {
            title: "Frontend Sprint",
            slug: "frontend-sprint",
            summary: "Build a rapid foundation in HTML, CSS, JavaScript, and UI composition.",
            sections: [
              buildSection("Frontend roadmap", "Bootcamp learners move quickly through practical milestones.", "Sprint checklist", "javascript", `console.log(["HTML layouts", "CSS components", "JS interactions"]);`),
            ],
          },
          {
            title: "Capstone Build",
            slug: "capstone-build",
            summary: "Apply everything you learned by building and presenting a complete project.",
            sections: [
              buildSection("Project delivery", "Capstones reinforce problem solving, delivery, and communication.", "Capstone focus", "javascript", `console.log("Plan, build, test, present.");`),
            ],
          },
        ],
      },
    ],
  },
];

export function getCourseTopicConfig(slug: string) {
  return courseTopicRegistry.find((item) => item.tutorialSlug === slug) ?? null;
}

export function getTutorialTopics(tutorial: Tutorial) {
  if (Array.isArray(tutorial.topics) && tutorial.topics.length > 0) {
    return tutorial.topics;
  }

  return getCourseTopicConfig(tutorial.slug)?.topics ?? [];
}

export function getSidebarCourses(tutorials: Tutorial[]) {
  return courseTopicRegistry
    .map((course) => {
      const tutorial = tutorials.find((item) => item.slug === course.tutorialSlug);
      if (!tutorial) {
        return null;
      }

      return {
        slug: course.tutorialSlug,
        label: course.courseLabel,
        href: `/tutorials/${tutorial.slug}`,
      };
    })
    .filter((item): item is { slug: string; label: string; href: string } => Boolean(item));
}

export function getFirstLeafPath(nodes: TopicNode[], parentPath: string[] = []): string[] | null {
  for (const node of nodes) {
    const current = [...parentPath, node.slug];
    if (node.children?.length) {
      const next = getFirstLeafPath(node.children, current);
      if (next) {
        return next;
      }
    } else {
      return current;
    }
  }

  return null;
}

export function findTopicByPath(nodes: TopicNode[], segments: string[]): TopicNode | null {
  let currentNodes = nodes;
  let currentNode: TopicNode | null = null;

  for (const segment of segments) {
    currentNode = currentNodes.find((node) => node.slug === segment) ?? null;
    if (!currentNode) {
      return null;
    }
    currentNodes = currentNode.children ?? [];
  }

  return currentNode;
}

export function getTopicHeadline(nodes: TopicNode[], segments: string[]) {
  const labels: string[] = [];
  let currentNodes = nodes;

  for (const segment of segments) {
    const currentNode = currentNodes.find((node) => node.slug === segment);
    if (!currentNode) {
      break;
    }
    labels.push(currentNode.title);
    currentNodes = currentNode.children ?? [];
  }

  return labels;
}
