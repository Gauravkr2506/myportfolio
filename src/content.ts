// Everything the site says lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Gaurav Singh",
  email: "gauravse007@gmail.com",
  linkedin: "https://www.linkedin.com/in/gaurav-singh-359400a8/",
  github: "https://github.com/Gauravkr2506",
  source: "https://github.com/Gauravkr2506/myportfolio",
  /** A file in public/. Replace the PDF there to update it. */
  resume: "Gaurav_Singh_Resume.pdf",
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  url: string;
  image: string;
};

export const projects: Project[] = [
  {
    name: "Orgieva",
    tagline: "Online store and back office",
    description:
      "A dry-fruit and spice brand sells across India from this store. The same codebase runs the storefront and the staff tools for catalogue, fulfilment and support. It takes payments through Razorpay, books deliveries through Shiprocket and creates GST invoices.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Playwright"],
    url: "https://orgieva.com/",
    image: "projects/orgieva.webp",
  },
  {
    name: "Typing Galaxy",
    tagline: "Typing tests and exam practice",
    description:
      "Practice for 101 typing exams in nine countries, with lessons, games and results that show speed over time and your weakest keys. An MCP server lets the tests run inside AI assistants such as ChatGPT.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "MCP"],
    url: "https://typinggalaxy.com/",
    image: "projects/typinggalaxy.webp",
  },
  {
    name: "PDF10x",
    tagline: "PDF tools that never upload your file",
    description:
      "21 tools, including merge, sign, OCR and password protection. All the processing happens in the browser with WebAssembly and pdf.js, so documents stay on the device.",
    stack: ["Next.js", "TypeScript", "WebAssembly", "pdf.js", "Tesseract"],
    url: "https://pdf10x.com/",
    image: "projects/pdf10x.webp",
  },
  {
    name: "TypingMonk",
    tagline: "Typing speed test with verified results",
    description:
      "A free typing test with daily challenges, a leaderboard and certificates that anyone can verify through a link. Its support assistant answers from the site's own content, using LangChain and vector search in Postgres.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "LangChain", "Claude"],
    url: "https://typingmonk.com/",
    image: "projects/typingmonk.webp",
  },
];

export const moreSites = [
  {
    name: "TopFreeOnline",
    description:
      "More than 50 calculators, converters and media tools. Video editing and background removal run in the browser.",
    url: "https://topfreeonline.com/",
  },
  {
    name: "NowStacks",
    description:
      "The home page for my web and Android apps, with reviews, a blog and an admin panel.",
    url: "https://nowstacks.com/",
  },
  {
    name: "NewsEdition",
    description: "A news site with its own editor and publishing tools.",
    url: "https://newsedition.in/",
  },
  {
    name: "Saathi Livelihoods",
    description:
      "A website for a women's self-help organisation in Palwal, Haryana.",
    url: "https://saathilivelihoods.com/",
  },
];

const play = (id: string) =>
  `https://play.google.com/store/apps/details?id=${id}`;

export const androidApps = [
  {
    name: "Tambola",
    description: "Housie number caller, 1K+ downloads",
    icon: "apps/tambola.webp",
    url: play("com.gauravkr.tambola"),
  },
  {
    name: "NowCap",
    description: "Screen recorder, 500+ downloads",
    icon: "apps/nowcap.webp",
    url: play("com.nowstacks.nowcap"),
  },
  {
    name: "NowTycoon 2",
    description: "3D life simulator",
    icon: "apps/nowtycoon2.webp",
    url: play("com.nowstacks.nowtycoon2"),
  },
  {
    name: "Clashborn",
    description: "Dragon merge and battle game",
    icon: "apps/clashborn.webp",
    url: play("com.nowstacks.clashborn"),
  },
];

export const npmPackage = {
  name: "custom-password-generator-latest",
  description:
    "A small JavaScript library that builds passwords from your rules for length, character types and exclusions. It has no dependencies and more than 2,000 downloads.",
  url: "https://www.npmjs.com/package/custom-password-generator-latest",
  install: "npm install custom-password-generator-latest",
};

const demo = (repo: string) => `https://gauravkr2506.github.io/${repo}/`;
const code = (repo: string) => `https://github.com/Gauravkr2506/${repo}`;

/** Set codeOnly when there is no working demo and the link goes to the source. */
export const earlierProjects: {
  name: string;
  description: string;
  url: string;
  codeOnly?: boolean;
}[] = [
  {
    name: "Snake Game",
    description: "Arcade game in React",
    url: demo("snake-game-react"),
  },
  {
    name: "Algorithm Visualizer",
    description: "Compares sorting and searching algorithms",
    url: demo("algo-visualization"),
  },
  {
    name: "Paddle Ball",
    description: "Arcade game in plain JavaScript",
    url: demo("paddle-ball"),
  },
  {
    name: "Blog App",
    description: "News blog in Next.js",
    url: "https://next-js-blog-app-8og3jtk0y.now.sh/",
  },
  {
    name: "User List",
    description: "React list with search, sorting and pagination",
    url: demo("usersList"),
  },
  {
    name: "Infinite Scroll",
    description: "Image feed from the Unsplash API",
    url: demo("InfiniteScrollImages"),
  },
  {
    name: "Joke Teller",
    description: "A small app that tells jokes",
    url: demo("JokeTeller"),
  },
  {
    name: "Picture in Picture",
    description: "Floating video window",
    url: demo("pictureInPicture"),
  },
  {
    name: "Dark and Light Mode",
    description: "Page with a theme switch",
    url: demo("DarkAndLightMode"),
  },
  {
    name: "Quote Generator",
    description: "Finds quotes to share on Twitter",
    url: code("quote-generator"),
    codeOnly: true,
  },
  {
    name: "Quiz App",
    description: "React and Material UI",
    url: code("material-ui-quiz-app"),
    codeOnly: true,
  },
  {
    name: "SpaceX Launches",
    description: "Server-rendered React app",
    url: code("spaceX-Launch"),
    codeOnly: true,
  },
  {
    name: "News App",
    description: "Android app in React Native",
    url: code("news-app"),
    codeOnly: true,
  },
  {
    name: "Todo List",
    description: "Android app in React Native",
    url: code("todoList"),
    codeOnly: true,
  },
  {
    name: "Love Calculator",
    description: "Android app in React Native",
    url: code("love-calculator"),
    codeOnly: true,
  },
  {
    name: "Valentine Week",
    description: "Android app in React Native",
    url: code("valentine-app"),
    codeOnly: true,
  },
];

export const jobs = [
  {
    company: "BlueStacks",
    role: "Senior Member of Technical Staff",
    dates: "Nov 2021 – Nov 2026",
    place: "Gurgaon",
    points: [
      "Drove frontend engineering initiatives for the now.gg cloud gaming platform, focused on scalable, low-latency and immersive browser-based gaming.",
      "Re-architected the legacy JavaScript application in Next.js, improving scalability, maintainability, page-load performance and Core Web Vitals.",
      "Engineered WebRTC-based peer-to-peer connectivity between users and cloud-hosted gaming infrastructure, enabling low-latency real-time gameplay.",
      "Developed and optimized user-facing features for a global gaming audience, improving responsiveness, usability and accessibility.",
      "Built an AI-powered app that uses LLMs to generate digital assets from user prompts, integrating frontend and backend services.",
      "Mentored junior developers and collaborated within agile product teams to deliver performance-driven features.",
    ],
    stack: "Vanilla JS, HTML, CSS, TypeScript, React, Next.js, Redux, Git, AWS",
  },
  {
    company: "TELUS International",
    role: "Application Developer",
    dates: "Nov 2019 – Nov 2021",
    place: "Noida",
    points: [
      "Developed enterprise-grade React dashboards for managing bot operations, license administration, scheduling workflows and revenue monitoring.",
      "Built advanced reporting with drag-and-drop functionality, enabling self-serve report generation and reducing manual reporting effort.",
      "Designed reusable and scalable filter components for graphs, charts and tables, with single-select and multi-select.",
      "Built data-driven UI components and backend integrations with Node, Express and PostgreSQL to improve process automation.",
    ],
    stack: "React, Redux, Node, Express, PostgreSQL, HTML, CSS, Git",
  },
  {
    company: "Healthmug",
    role: "Frontend Developer",
    dates: "Aug 2018 – Oct 2019",
    place: "Delhi",
    points: [
      "Developed and maintained a React Native e-commerce Android app with 500K+ installs.",
      "Developed 13 process-driven React Native apps to streamline order movement from sellers to hubs and distribution centers.",
      "Built operational dashboards for inventory and distribution centers, improving visibility across logistics workflows.",
      "Automated supply chain and fulfillment workflows through mobile and web solutions, improving order-processing turnaround.",
    ],
    stack: "React Native, React, Redux, Git, SVN",
  },
  {
    company: "InfoSpace Export",
    role: "Software Engineer",
    dates: "Jun 2017 – May 2018",
    place: "Gurgaon",
    points: [
      "Contributed to a real-time online poker platform with a global user base, as part of a 12-member engineering team.",
      "Developed a cross-platform mobile app using Ionic 3, improving accessibility and player engagement across devices.",
      "Built admin dashboards for game monitoring, operations, tournament tracking and player activity analysis.",
      "Wrote automation scripts for poker tournament creation, significantly reducing manual setup effort.",
      "Developed a script that translates content from English into 20+ languages.",
    ],
    stack: "JavaScript, PHP, Ionic 3, React, PostgreSQL, Git",
  },
];

export const skills = [
  {
    group: "Frontend and mobile",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Redux",
      "React Query",
      "HTML",
      "CSS",
    ],
  },
  {
    group: "Backend and data",
    items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Firestore", "AWS"],
  },
  {
    group: "Real-time and AI",
    items: ["WebRTC", "LangChain", "LLM integration", "MCP"],
  },
  {
    group: "AI coding tools",
    items: ["Claude Code", "GitHub Copilot", "Cursor", "Codex"],
  },
];

export const education = {
  degree: "B.Tech. in Computer Science and Engineering",
  school: "Inderprastha Engineering College (AKTU)",
  dates: "2013 – 2017",
};

const udemy = (id: string) => `https://www.udemy.com/certificate/${id}/`;

export const certificates = [
  {
    name: "Server Side Rendering with React and Redux",
    by: "Stephen Grider, Udemy",
    url: udemy("UC-dbcb067a-0318-44dd-83b3-0d839ddb64b0"),
  },
  {
    name: "Advanced JavaScript",
    by: "Asim Hussain, Udemy",
    url: udemy("UC-48651dc1-794d-44e0-8782-99326b5a1f9e"),
  },
  {
    name: "Complete React Hooks Course",
    by: "Hamil Patel, Udemy",
    url: udemy("UC-241503ea-3c0e-48b1-9a51-b20275bfca66"),
  },
  {
    name: "Master the Coding Interview: Data Structures + Algorithms",
    by: "Andrei Neagoie, Udemy",
    url: udemy("UC-6dcd44cc-74de-48cf-b5d7-aa2dc545faa8"),
  },
  {
    name: "React Native Projects",
    by: "Packt Publishing, Coursera",
    url: "https://www.coursera.org/account/accomplishments/specialization/EB4VJARK8647",
  },
  {
    name: "Object-oriented Programming in JavaScript",
    by: "Mosh Hamedani, Udemy",
    url: udemy("UC-202A303R"),
  },
];
