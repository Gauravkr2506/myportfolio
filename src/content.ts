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

export const experiments = [
  { name: "Snake", url: "https://gauravkr2506.github.io/snake-game-react/" },
  {
    name: "Algorithm visualizer",
    url: "https://gauravkr2506.github.io/algo-visualization/",
  },
  { name: "Paddle ball", url: "https://gauravkr2506.github.io/paddle-ball/" },
];

export const jobs = [
  {
    company: "BlueStacks",
    role: "Senior Member of Technical Staff",
    dates: "Nov 2021 – Nov 2026",
    place: "Gurgaon",
    points: [
      "Rebuilt the now.gg cloud gaming site from legacy JavaScript in Next.js, which improved load speed and Core Web Vitals.",
      "Built the WebRTC connection between players' browsers and cloud-hosted games for low-latency play.",
      "Built an app that uses LLMs to generate digital assets from text prompts.",
      "Mentored junior developers.",
    ],
  },
  {
    company: "TELUS International",
    role: "Application Developer",
    dates: "Nov 2019 – Nov 2021",
    place: "Noida",
    points: [
      "Built React dashboards for managing automation bots, licences, schedules and revenue.",
      "Built a drag-and-drop report builder so teams could make their own reports.",
      "Built shared filter components for charts and tables, and the Node.js and PostgreSQL services behind the dashboards.",
    ],
  },
  {
    company: "Healthmug",
    role: "Frontend Developer",
    dates: "Aug 2018 – Oct 2019",
    place: "Delhi",
    points: [
      "Developed the React Native shopping app, which has more than 500,000 installs.",
      "Built 13 internal React Native apps that track orders from seller to hub to distribution centre.",
    ],
  },
  {
    company: "InfoSpace Export",
    role: "Software Engineer",
    dates: "Jun 2017 – May 2018",
    place: "Gurgaon",
    points: [
      "Worked on a real-time online poker platform in a team of 12, including its Ionic mobile app and admin dashboards.",
      "Automated tournament setup, and translation into more than 20 languages.",
    ],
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
    items: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Firestore",
      "AWS",
    ],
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
    url: udemy("UC-dbcb067a-0318-44dd-83b3-0d839ddb64b0"),
  },
  {
    name: "Advanced JavaScript",
    url: udemy("UC-48651dc1-794d-44e0-8782-99326b5a1f9e"),
  },
  {
    name: "Data Structures and Algorithms",
    url: udemy("UC-6dcd44cc-74de-48cf-b5d7-aa2dc545faa8"),
  },
  {
    name: "React Native Projects",
    url: "https://www.coursera.org/account/accomplishments/specialization/EB4VJARK8647",
  },
];
