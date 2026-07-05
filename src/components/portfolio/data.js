export const PROFILE = {
  name: "Matta Sudheeshna",
  short: "Sudheeshna",
  title: "B.Tech CSE Student • DSA & Competitive Programming • MERN Developer",
  location: "Visakhapatnam, India",
  email: "sudheehoney2806@gmail.com",
  github: "https://github.com/sudheeshna86",
  linkedin: "https://www.linkedin.com/",
  leetcode: "https://leetcode.com/u/sudheeshna_08/",
  codechef: "https://www.codechef.com/users/sudheeshna_8",
  tagline:
    "B.Tech student focused on DSA, competitive programming, and full-stack development with the MERN stack.",
};

export const SKILLS = [
  {
    category: "Frontend",
    items: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 88 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 78 },
      { name: "HTML/CSS", level: 90 },
      { name: "JavaScript", level: 90 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 92 },
      { name: "Express.js", level: 90 },
      { name: "REST APIs", level: 90 },
      { name: "JWT", level: 88 },
      { name: "GraphQL", level: 72 },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", level: 90 },
      { name: "MySQL", level: 82 },
      { name: "PostgreSQL", level: 78 },
      { name: "Redis", level: 65 },
    ],
  },
  {
    category: "AI / ML",
    items: [
      { name: "Python", level: 88 },
      { name: "C / C++", level: 90 },
      { name: "Java", level: 84 },
      { name: "TensorFlow", level: 72 },
      { name: "PyTorch", level: 68 },
      { name: "LLM / RAG", level: 75 },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS", level: 72 },
      { name: "Docker", level: 78 },
      { name: "Vercel", level: 90 },
      { name: "Git / GitHub", level: 88 },
      { name: "Postman", level: 84 },
    ],
  },
  {
    category: "Core CS",
    items: [
      { name: "DSA", level: 90 },
      { name: "OOP", level: 88 },
      { name: "DBMS", level: 85 },
      { name: "OS / Networks", level: 78 },
      { name: "Competitive Programming", level: 90 },
    ],
  },
];

export const TIMELINE = [
  {
    year: "2025",
    title: "Full Stack Development Intern",
    subtitle: "Sampath Software Solutions",
    description: "Built production-ready features with React, Node.js, Express, and MongoDB while improving delivery speed by 30%.",
    tag: "Internship",
  },
  {
    year: "2025",
    title: "MERN Stack Developer Intern",
    subtitle: "ModelSuite AI",
    description: "Worked on React, Node.js, Express, and MongoDB features while debugging issues, improving UI consistency, and contributing through Git workflows.",
    tag: "Internship",
  },
  {
    year: "2024",
    title: "Learning Full Stack Development",
    subtitle: "NxtWave CCBP 4.0 Academy",
    description: "Actively explored the MERN stack while strengthening DSA, problem-solving, and web development fundamentals.",
    tag: "Learning",
  },
  {
    year: "2023",
    title: "B.Tech in Computer Science & Engineering",
    subtitle: "Vignan's Institute of Information Technology",
    description: "Started my degree with a strong focus on DSA, competitive programming, and core computer science fundamentals.",
    tag: "Education",
  },
];

export const PROJECTS = [
  {
    name: "Recycling Verification & Reward System",
    tagline: "QR + GPS based eco-action verification platform",
    stack: ["React.js", "Node.js", "MongoDB", "Firebase"],
    problem: "Eco-actions were hard to verify and reward manually.",
    solution: "Built a QR + GPS verification platform with secure auth and automated reward allocation.",
    features: ["QR verification", "GPS validation", "Firebase Auth", "Reward automation"],
    metrics: { stars: 24, forks: 6 },
    featured: true,
    href: "https://github.com/sudheeshna86/Ecorecylr.git",
  },
  {
    name: "AgriConnect – Farmer Marketplace",
    tagline: "Multi-role MERN marketplace for farmers, buyers, and drivers",
    stack: ["React.js", "Node.js", "MongoDB", "Cloudinary", "Razorpay"],
    problem: "Farmers needed a reliable marketplace with secure transactions and smoother communication.",
    solution: "Engineered a multi-role platform with product listings, real-time chat, payments, and invoice generation.",
    features: ["Multi-role access", "Cloudinary media", "Razorpay payments", "Socket.IO chat"],
    metrics: { stars: 18, forks: 4 },
    featured: true,
    href: "https://github.com/sudheeshna86/FarmerFrontend.git",
  },
  {
    name: "Personal Financial Manager",
    tagline: "Full-stack finance tracker for income and expenses",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    problem: "Users needed a simple way to track income, expenses, and budgets.",
    solution: "Built a secure finance app with budget tracking, categorization, dashboards, and reports.",
    features: ["Budget tracking", "Expense categorization", "JWT auth", "Real-time reports"],
    metrics: { stars: 12, forks: 3 },
    featured: true,
    href: "https://github.com/sudheeshna86/pfm",
  },
  {
    name: "AI Resume Reviewer",
    tagline: "GPT-powered resume feedback",
    stack: ["Next.js", "OpenAI", "Tailwind"],
    problem: "Getting resume feedback is slow.",
    solution: "Instant AI critique with scoring rubric.",
    features: ["PDF parsing", "Section scoring", "Rewrites", "Export"],
    metrics: { stars: 64, forks: 12 },
    featured: false,
    href: "https://github.com/sudheeshna86",
  },
  {
    name: "Realtime Chat",
    tagline: "Low-latency chat with typing indicators",
    stack: ["Socket.io", "React", "Node", "Redis"],
    problem: "Building realtime is fiddly.",
    solution: "Clean primitives + presence + history.",
    features: ["Rooms", "Presence", "Reactions", "Media"],
    metrics: { stars: 41, forks: 7 },
    featured: false,
    href: "https://github.com/sudheeshna86",
  },
  {
    name: "CodeFlow Bot",
    tagline: "Discord bot for coding practice",
    stack: ["Node", "Discord.js", "MongoDB"],
    problem: "Daily practice needs prompts.",
    solution: "Curated DSA challenges + leaderboard.",
    features: ["Daily prompt", "Leaderboard", "Streaks"],
    metrics: { stars: 33, forks: 5 },
    featured: false,
    href: "https://github.com/sudheeshna86",
  },
];

export const ACHIEVEMENTS = [
  "Achieved ratings: 1801 on LeetCode and 1666 on CodeChef",
  "Participated in multiple hackathons and coding events",
  "Completed more than 100 Google Cloud Skill Boost badges",
  "500+ DSA problems solved across platforms",
  "Open source contributor",
  "Tech community speaker & mentor",
];

export const CERTIFICATIONS = [
  { name: "Java", issuer: "NPTEL" },
  { name: "Python and Web Development", issuer: "Cisco" },
  { name: "Deloitte Australia Technology Job Simulation", issuer: "Forage" },
  { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services" },
  { name: "Machine Learning Specialization", issuer: "Stanford / DeepLearning.AI" },
  { name: "MongoDB for Developers", issuer: "MongoDB University" },
];

export const CODING_PROFILES = [
  { name: "LeetCode", value: "1801", label: "rating", href: PROFILE.leetcode },
  { name: "CodeChef", value: "1666", label: "rating", href: PROFILE.codechef },
  { name: "GitHub", value: "40+", label: "public repos", href: PROFILE.github },
  { name: "LinkedIn", value: "5k+", label: "network", href: PROFILE.linkedin },
];