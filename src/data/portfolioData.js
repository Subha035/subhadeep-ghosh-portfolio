// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for portfolio content.
// Profile facts verified 27 Dec 2026 from GitHub (api.github.com/users/Subha035),
// LeetCode (leetcode.com/u/Subha035 + GraphQL) and repo READMEs/source.
// See profile-data/PROFILE.md for the raw fetched snapshot.
// ─────────────────────────────────────────────────────────────────────────────

import liveStats from './liveStats.json';

// Live values synced daily by scripts/sync-profiles.mjs (GitHub Actions).
// Every use below falls back to the verified Dec 2026 snapshot in this file.
const liveLc = liveStats.leetcode ?? {};
const liveGh = liveStats.github ?? {};
const liveTuf = liveStats.takeuforward ?? {};

export const personalDetails = {
  name: "Subhadeep Ghosh",
  role: "Full-Stack & AI Engineer",
  location: "Bangalore, India",
  email: "subhadeepghosh35@gmail.com",
  phone: "+91 9641055813",
  availability: "Available for full-time roles · Bangalore / Remote",
  avatarUrl: "https://avatars.githubusercontent.com/u/138667432?v=4",
  photo: "/subhadeep-ghosh.jpg",
  socials: {
    github: "https://github.com/Subha035",
    linkedin: "https://www.linkedin.com/in/subha035/",
    leetcode: "https://leetcode.com/u/Subha035/",
    takeuforward: "https://takeuforward.org/profile/subha035",
    email: "mailto:subhadeepghosh35@gmail.com",
  },
  summary:
    "Backend-first engineer who builds with Java and Spring Boot, then layers AI where it genuinely helps — most recently SmartDocs, an invoice-verification workbench that extracts data with Google Gemini and independently re-checks every number in deterministic Java. Over a thousand LeetCode problems solved — mostly in Java — with a Knight contest rating.",
  about: [
    "I'm a Computer Science graduate (B.Tech, Swami Vivekananda University) who took the Java full-stack route: after a diploma in Computer Science & Technology, I trained in Java, Spring Boot and DSA, and I've been shipping projects ever since — REST backends, JWT-secured services, React dashboards and Android apps.",
    "My problem-solving practice is documented, not claimed: 1,158 LeetCode problems solved (632 Easy, 386 Medium, 140 Hard), a 63-day max streak across 321 active days, and a 1,809 contest rating — top 8.11% globally, alongside a DSA sheet on TakeUForward. Nearly all of it is in Java, which is also the language behind my production-style backends.",
    "Lately I've focused on applied GenAI done responsibly: AI extracts and proposes, deterministic code verifies, and a human approves. That pattern runs through both SmartDocs (invoice verification) and TastyBite (Gemini-powered restaurant assistant).",
  ],
};

// Animated counters in the hero band.
export const heroStats = [
  { value: liveLc.totalSolved ?? 1158, suffix: "", label: "LeetCode problems solved", sub: "632 Easy · 386 Medium · 140 Hard" },
  { value: liveLc.contestRating ?? 1809, suffix: "", label: "LeetCode contest rating", sub: "Knight · top 8.11% globally" },
  { value: liveGh.publicRepos ?? 27, suffix: "", label: "Public GitHub repositories", sub: "256 contributions in the last year" },
  { value: liveLc.javaSolved ?? 1082, suffix: "", label: "Problems solved in Java", sub: "MySQL ×54 · JavaScript ×13" },
];

// Flagship project, rendered as a large feature card above the grid.
export const featuredProject = {
  id: "smartdocs-invoice-verifier",
  title: "SmartDocs — Invoice Verifier",
  tagline: "AI-assisted accounts-payable workbench: Gemini extracts, Java verifies, humans approve.",
  period: "Dec 2026",
  description:
    "City-council AP clerks process hundreds of supplier invoices as PDFs, scans and photos. SmartDocs extracts structured fields with Gemini 2.5 Flash (multimodal), then independently re-verifies all arithmetic and duplicate risk with deterministic BigDecimal logic — so an invoice is only marked VERIFIED when the math actually checks out. The system never approves payments itself; approval stays with a human.",
  points: [
    "Multimodal extraction — digital PDFs, scans and photos via Gemini 2.5 Flash with retry handling; graceful fallback to manual entry when no API key is set.",
    "Deterministic verification in Java — line-item sums, GST/VAT-inclusive totals, discount arithmetic, rounding tolerance and duplicate-invoice detection.",
    "Audit-ready design — Spring Data JPA repositories (Invoice, AuditLog), file magic-byte validation, JUnit 5 + Vitest suites, documented assumptions and verification log.",
  ],
  stack: ["Java 21", "Spring Boot 3.4", "React 18", "TypeScript", "Tailwind CSS", "Apache PDFBox", "Gemini API", "H2 / JPA", "Docker", "JUnit 5 · Vitest"],
  links: {
    live: "https://smartdocs-invoice-verifier.vercel.app/",
    api: "https://smartdocs-invoice-backend.onrender.com/api/health",
    demo: "https://drive.google.com/file/d/1EiDSl0c8Lxy7mCjH-sHutUKxNh7RlhPY/view?usp=drive_link",
    github: "https://github.com/Subha035/smartdocs-invoice-verifier",
  },
};

export const projectCategories = [
  { id: "all", label: "All work" },
  { id: "ai", label: "AI-powered" },
  { id: "backend", label: "Java backend" },
  { id: "web", label: "Web apps" },
];

export const projectsData = [
  {
    id: "tastybite",
    title: "TastyBite — Food Ordering Platform",
    category: "ai",
    categoryLabel: "Full-stack · AI",
    year: "2026",
    description:
      "Restaurant platform with a Spring Boot API (auth, menu, orders, reservations, offers, activity logging) and a Gemini-powered chat assistant, plus a responsive storefront frontend.",
    points: [
      "Spring Boot 3.4.3 on Java 21 with Firebase Firestore data layer, Docker-ready deployment.",
      "Gemini 2.5 Flash chat service inside the backend for menu/order assistance.",
      "Separate JS storefront (cart, checkout flows) talking to the live REST API.",
    ],
    stack: ["Java 21", "Spring Boot 3.4", "Firebase Firestore", "Gemini API", "Docker", "JavaScript"],
    github: "https://github.com/Subha035/TastyBite-Backend",
    demo: { label: "Live storefront", url: "https://tasty-bite-frontend.vercel.app/" },
    extra: { label: "Live API", url: "https://tastybite-spye.onrender.com/api/health" },
  },
  {
    id: "chatbot",
    title: "ChatApp — Spring Boot Chat Service",
    category: "backend",
    categoryLabel: "Java backend",
    year: "2026",
    description:
      "Real-time chat backend with JWT authentication, email-OTP signup, and conversation/message persistence, served with a multi-page web frontend (signup, dashboard, chat).",
    points: [
      "Spring Boot + Spring Data JPA + MySQL domain model: User, OTP, Conversation, Message.",
      "JJWT-based auth flows with Spring Mail OTP verification; Lombok, Gradle + Docker builds.",
    ],
    stack: ["Java", "Spring Boot 3.1", "Spring Data JPA", "MySQL", "JWT (JJWT)", "Docker"],
    github: "https://github.com/Subha035/ChatBot",
    demo: { label: "Live app", url: "https://chat-app-seven-delta-71.vercel.app/" },
    extra: null,
  },
  {
    id: "financeiq",
    title: "FinanceIQ — Personal Finance Dashboard",
    category: "web",
    categoryLabel: "React · Data-viz",
    year: "2026",
    description:
      "Interactive finance dashboard in React + Vite: balance trends, spending breakdowns and monthly income-vs-expense charts, with search, filters, CSV/JSON export and role-based UI.",
    points: [
      "Recharts visualisations (area, donut, bar) over 60+ seeded transactions with MoM insights.",
      "Viewer/Admin role switching persisted in localStorage; React Router + Zustand state.",
    ],
    stack: ["React 18", "Vite", "Recharts", "React Router", "Zustand", "CSS"],
    github: "https://github.com/Subha035/FinanceIQ",
    demo: { label: "Live demo", url: "https://financeiq000.netlify.app/" },
    extra: null,
  },
  {
    id: "restaurant-ai",
    title: "DineGPT — Restaurant AI Assistant",
    category: "ai",
    categoryLabel: "AI · Web",
    year: "2026",
    description:
      "Conversational assistant that helps customers explore menus and get recommendations, reducing manual effort for restaurant staff. React frontend with a Node.js/Express backend on Render.",
    points: [
      "Natural-language menu Q&A and personalised recommendations over a REST API.",
      "Deployed full-stack (frontend + backend) with CI-friendly modular structure.",
    ],
    stack: ["React", "JavaScript", "Node.js", "Express", "REST APIs", "Render"],
    github: "https://github.com/Subha035/restaurant-AI-Assistance",
    demo: { label: "Live demo", url: "https://restaurant-ai-assistance.onrender.com/" },
    extra: null,
  },
  {
    id: "hotel-booking",
    title: "Hotel Room Booking System",
    category: "backend",
    categoryLabel: "Java · OOP / LLD",
    year: "2025",
    description:
      "Java hotel-management system built on OOP and low-level design: OTP-verified guest registration, room inventory by type and price, and reservation handling that prevents double-booking.",
    points: [
      "Clean layered design (guest, room, reservation) with availability checks by type, capacity and dates.",
      "OTP verification flow for secure check-ins; full add/update room and guest workflows.",
    ],
    stack: ["Java", "OOP / LLD", "Console workflow", "OTP flow"],
    github: "https://github.com/Subha035/Hotel-Room-Booking-System",
    demo: null,
    extra: null,
  },
];

// Smaller/older repos, listed as compact rows under the grid.
export const archiveProjects = [
  {
    name: "Flix — Bus Pricing Data Pipeline",
    description: "Java pipeline that parses a bus-pricing CSV (OpenCSV), groups ~route/date/service-class records, flags anomalies and writes a multi-sheet Excel workbook with Apache POI.",
    meta: "Java · OpenCSV · Apache POI",
    url: "https://github.com/Subha035/Flix",
  },
  {
    name: "Weather App — Android",
    description: "Native Kotlin Android app using Retrofit to call the OpenWeather API, with typed models for conditions, clouds, wind and coordinates.",
    meta: "Kotlin · Android · Retrofit",
    url: "https://github.com/Subha035/weather_App",
  },
  {
    name: "CashKaro Console",
    description: "Kotlin console application built from a problem statement, shipped with a runnable JAR. Pinned on GitHub.",
    meta: "Kotlin · Console · JAR",
    url: "https://github.com/Subha035/cashkaro",
  },
  {
    name: "LeetCode Solutions",
    description: "Java solutions repository mirroring daily practice — 55 commits in December 2026 alone.",
    meta: "Java · DSA",
    url: "https://github.com/Subha035/leetcode-solutions",
  },
  {
    name: "System Design",
    description: "System-design study repository: designs, trade-offs and Java implementations.",
    meta: "Java · System Design",
    url: "https://github.com/Subha035/System_Design",
  },
];

// Verified via leetcode.com/u/Subha035 + GraphQL on 27 Dec 2026.
export const leetCodeData = {
  username: "Subha035",
  profileUrl: "https://leetcode.com/u/Subha035/",
  solutionsUrl: "https://github.com/Subha035/leetcode-solutions",
  snapshotNote: "Stats auto-sync daily from LeetCode, GitHub and TakeUForward via GitHub Actions — live profiles are linked below.",
  totalSolved: liveLc.totalSolved ?? 1158,
  totalProblems: 4156,
  globalRank: liveLc.globalRank ?? 23171,
  difficulty: [
    { label: "Easy", solved: liveLc.easySolved ?? 632, total: 983, barClass: "bg-emerald-400" },
    { label: "Medium", solved: liveLc.mediumSolved ?? 386, total: 2168, barClass: "bg-amber-400" },
    { label: "Hard", solved: liveLc.hardSolved ?? 140, total: 1005, barClass: "bg-rose-400" },
  ],
  contest: {
    rating: liveLc.contestRating ?? 1809,
    badge: "Knight",
    topPercent: "8.11%",
    globalRanking: liveLc.contestRanking ?? 71333,
    totalParticipants: liveLc.contestParticipants ?? 897632,
    attended: liveLc.contestsAttended ?? 7,
    latest: "Weekly Contest 533",
    history: liveLc.contestHistory?.length ? liveLc.contestHistory : [1416, 1357, 1536, 1482, 1575, 1691, 1809],
  },
  consistency: {
    maxStreak: liveLc.maxStreak ?? 63,
    activeDays: liveLc.activeDays ?? 321,
    submissionsPastYear: 1411,
    badges: 11,
    streakNote: "100-day, 200-day and Annual 2026 badges",
  },
  languages: liveGh.languages?.length ? liveGh.languages : [
    { name: "Java", count: liveLc.javaSolved ?? 1082 },
    { name: "MySQL", count: liveLc.mysqlSolved ?? 54 },
    { name: "JavaScript", count: liveLc.javascriptSolved ?? 13 },
  ],
  topSkills: [
    { name: "Array", count: 605 },
    { name: "String", count: 307 },
    { name: "Hash Table", count: 236 },
    { name: "Math", count: 213 },
    { name: "Sorting", count: 149 },
    { name: "Dynamic Programming", count: 128 },
    { name: "Greedy", count: 106 },
    { name: "Backtracking", count: 31 },
    { name: "Divide & Conquer", count: 28 },
  ],
  takeuforward: {
    profileUrl: "https://takeuforward.org/profile/subha035",
    dsaSolved: liveTuf.dsaSolved || 147,
    dsaTotal: liveTuf.dsaTotal || 1481,
    basic: liveTuf.basic ?? 38,
    core: liveTuf.core ?? 93,
    pro: liveTuf.pro ?? 16,
    bestStreak: liveTuf.bestStreak ?? 89,
    activeDays: liveTuf.activeDays ?? 325,
    contributions: liveTuf.contributions ?? 1747,
  },
};

// Verified via api.github.com/users/Subha035 on 27 Dec 2026.
export const gitHubData = {
  profileUrl: "https://github.com/Subha035",
  publicRepos: liveGh.publicRepos ?? 27,
  since: "Jul 2023",
  contributionsLastYear: 256,
  decemberCommits: 75,
  languages: [
    { name: "Java", repos: 8 },
    { name: "HTML", repos: 5 },
    { name: "JavaScript", repos: 3 },
    { name: "Kotlin", repos: 2 },
    { name: "CSS", repos: 1 },
    { name: "SCSS", repos: 1 },
    { name: "Dart", repos: 1 },],
  recent: liveGh.recent?.length ? liveGh.recent : [
    { name: "leetcode-solutions", detail: "Daily Java DSA practice — 55 commits in Dec 2026", when: "Dec 27, 2026", lang: "Java", url: "https://github.com/Subha035/leetcode-solutions" },
    { name: "smartdocs-invoice-verifier", detail: "Gemini extraction + deterministic invoice verification", when: "Dec 19, 2026", lang: "Java · TypeScript", url: "https://github.com/Subha035/smartdocs-invoice-verifier" },
    { name: "neetcode-submissions", detail: "NeetCode problem submissions", when: "Dec 2, 2026", lang: "Java", url: "https://github.com/Subha035/neetcode-submissions" },
    { name: "System_Design", detail: "System-design notes and implementations", when: "Oct 7, 2026", lang: "Java", url: "https://github.com/Subha035/System_Design" },
    { name: "TastyBite-Backend", detail: "Spring Boot API with Gemini chat + Firestore", when: "Oct 2, 2026", lang: "Java", url: "https://github.com/Subha035/TastyBite-Backend" },],
};

export const skillsData = [
  {
    title: "Languages",
    icon: "Code2",
    items: [
      { name: "Java", note: "Primary — 1,082 LeetCode solves, Spring backends" },
      { name: "TypeScript", note: "SmartDocs frontend (React + Vite)" },
      { name: "JavaScript", note: "React apps, Node/Express services" },
      { name: "Kotlin", note: "Android apps — Weather, CashKaro console" },
      { name: "SQL", note: "MySQL schemas & queries (54 LeetCode solves)" },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    items: [
      { name: "Spring Boot 3", note: "3.1–3.4 across ChatApp, TastyBite, SmartDocs" },
      { name: "Spring Data JPA", note: "Invoice, chat, conversation domain models" },
      { name: "REST API design", note: "Auth, orders, invoices, reservations, chat" },
      { name: "JWT & OTP auth", note: "JJWT tokens + email-OTP signup flows" },
      { name: "Apache PDFBox", note: "PDF text extraction for invoice intake" },
    ],
  },
  {
    title: "Frontend",
    icon: "MonitorSmartphone",
    items: [
      { name: "React 18", note: "Dashboards, storefronts, workbenches" },
      { name: "TypeScript + Vite", note: "Typed, fast builds (SmartDocs UI)" },
      { name: "Tailwind CSS", note: "This site and SmartDocs frontend" },
      { name: "Recharts", note: "FinanceIQ trend, donut and bar visualisations" },
      { name: "React Router · Zustand", note: "FinanceIQ routing and client state" },
    ],
  },
  {
    title: "Applied AI",
    icon: "Sparkles",
    items: [
      { name: "Google Gemini API", note: "Multimodal PDF/image extraction (SmartDocs)" },
      { name: "Gemini chat assistant", note: "In-product AI inside TastyBite backend" },
      { name: "Extraction + verification", note: "AI proposes, BigDecimal code disposes" },
      { name: "Human-in-the-loop design", note: "AI never approves payments on its own" },
    ],
  },
  {
    title: "Data & Storage",
    icon: "Database",
    items: [
      { name: "MySQL", note: "ChatApp relational schema via JPA" },
      { name: "Firebase Firestore", note: "TastyBite menu/orders data layer" },
      { name: "H2 (embedded)", note: "SmartDocs dev store behind JPA repositories" },
      { name: "Schema design", note: "Invoices, orders, conversations, audit logs" },
    ],
  },
  {
    title: "Tools & Testing",
    icon: "Wrench",
    items: [
      { name: "Git & GitHub", note: "27 public repos since Jul 2023" },
      { name: "Docker", note: "Containerised backends on Render" },
      { name: "JUnit 5 · Vitest", note: "Backend math/duplicate tests + UI tests" },
      { name: "Maven · Gradle", note: "Java build tooling across projects" },
      { name: "Vercel · Render · Netlify", note: "Frontend and API deployments" },
    ],
  },
];

export const educationData = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Swami Vivekananda University",
    duration: "2022 – 2025",
    score: "CGPA 7.62 / 10",
    details:
      "Focused on Software Engineering, Distributed Systems, Data Structures & Algorithms and Database Management. Also listed as the university on the LeetCode profile.",
  },
  {
    degree: "Diploma in Computer Science & Technology",
    institution: "Iswar Chandra Vidyasagar Polytechnic",
    duration: "2019 – 2022",
    score: "CGPA 8.0 / 10",
    details:
      "Foundation in Computer Networking, OOP with C++/Java, System Fundamentals and Web Design — the base that led to full-stack Java training and project work.",
  },
];

export const certificationsData = [
  {
    title: "Cryptography and Network Security",
    provider: "NPTEL · IIT Kharagpur",
    meta: "Jan – Apr 2025 · 12-week course",
    roll: "NPTEL25CS16S549500916",
    description: "Verified NPTEL certification in cryptography and network security fundamentals.",
  },
  {
    title: "Java Full Stack Development",
    provider: "JSpiders",
    meta: "Training programme",
    description: "Java 17, Spring Boot, Hibernate/JPA, REST APIs, microservices and frontend integration.",
  },
  {
    title: "Data Structures & Algorithms (Java)",
    provider: "Apna College",
    meta: "Training programme",
    description: "Recursion, graphs, dynamic programming and complexity analysis — applied daily on LeetCode (1,158 solved).",
  },
  {
    title: "Applied GenAI Integration",
    provider: "SmartDocs · TastyBite",
    meta: "Production projects · 2026",
    description: "Gemini multimodal extraction with deterministic verification, and an in-backend AI chat assistant.",
  },
];
