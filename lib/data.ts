/* ============================================================
   Single source of truth for portfolio content.
   Sourced from Roshan's CV + analysis of github.com/roshannandhu
   ============================================================ */

export const GITHUB_USERNAME = "roshannandhu";

export const profile = {
  name: "Roshan Raj M",
  firstName: "Roshan",
  role: "Full-Stack & AI/ML Engineer",
  tagline: "I design, build and ship production systems — end to end.",
  location: "Bangalore, India",
  email: "roshannandhu1100@gmail.com",
  phone: "+91 7736786683",
  resume: "/Roshan-Raj-CV.pdf",
  socials: {
    github: "https://github.com/roshannandhu",
    linkedin: "https://www.linkedin.com/in/roshan-raj-m-167b91269/",
  },
  available: true,
};

export const heroStats = [
  { value: "6+", label: "Products shipped" },
  { value: "3", label: "Industry internships" },
  { value: "4", label: "Production repos" },
  { value: "AI · FS", label: "Dual focus" },
];

export const about = {
  intro:
    "I'm a final-year B.Tech (CSE — AI & ML) engineer at Jain University who builds complete products, not prototypes.",
  paragraphs: [
    "I work across the full stack — React & Next.js on the front, FastAPI & Python on the back, Supabase/PostgreSQL for data — and ship them with Docker, a Caddy reverse proxy and auto-deploy pipelines. My flagship, Udaya LMS, runs live in production with JWT auth, an AI mentorship engine and WhatsApp integration.",
    "My foundation is AI/ML. Across internships at Tech Mahindra and Six Phrase I built real computer-vision systems — safety-violation detection and real-time YOLOv8 vehicle analytics — so I'm just as comfortable training a model as I am wiring up the deployment around it.",
    "I care about the whole lifecycle: clean architecture, secure auth, reproducible deploys and an interface that feels effortless. That bias toward finished, deployed software is what I bring to a team.",
  ],
  languagesSpoken: ["English", "Hindi", "Malayalam", "Tamil"],
  facts: [
    { k: "Focus", v: "Full-Stack + Applied AI/ML" },
    { k: "Based in", v: "Bangalore, India" },
    { k: "Degree", v: "B.Tech CSE (AI & ML)" },
    { k: "Open to", v: "Engineering roles & freelance" },
  ],
};

export type SkillGroup = {
  title: string;
  hint: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    hint: "Day-to-day",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "Java"],
  },
  {
    title: "Frontend",
    hint: "Interfaces",
    skills: ["React", "Next.js", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    hint: "APIs & services",
    skills: ["FastAPI", "Flask", "REST APIs", "JWT Auth", "SQLAlchemy"],
  },
  {
    title: "Data & DB",
    hint: "Persistence",
    skills: ["Supabase", "PostgreSQL", "SQLite", "asyncpg"],
  },
  {
    title: "AI / ML",
    hint: "Applied",
    skills: ["Computer Vision", "OpenCV", "YOLOv8", "TensorFlow", "NLP"],
  },
  {
    title: "Cloud & DevOps",
    hint: "Ship it",
    skills: ["AWS (S3 · EC2 · SageMaker)", "Docker", "Caddy", "Vercel", "Git"],
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Six Phrase",
    role: "AI & Machine Learning Intern",
    period: "Jan 2025 — Apr 2025",
    points: [
      "Built a real-time vehicle detection system with YOLOv8 and OpenCV.",
      "Shipped a Flask web app for live traffic analysis with dashboards and alerts.",
    ],
  },
  {
    company: "Tech Mahindra",
    role: "AI Intern",
    period: "Dec 2024 — Mar 2025",
    points: [
      "Developed a computer-vision system to detect safety violations in images.",
      "Worked on AI model integration and real-time image processing.",
    ],
  },
  {
    company: "Miles Education",
    role: "Machine Learning Intern",
    period: "Apr 2024 — Jun 2024",
    points: [
      "Cleaned and analyzed healthcare data with Python and SQL.",
      "Capstone: combined datasets to generate actionable insights.",
    ],
  },
];

export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    school: "Jain (Deemed-to-be University), Bangalore",
    degree: "B.Tech — CSE (AI & ML)",
    period: "2022 — 2026",
    detail: "CGPA 7.4 · Pursuing",
  },
  {
    school: "Seva Mandir Post Basic Higher Secondary School, Kerala",
    degree: "Higher Secondary Education",
    period: "2019 — 2021",
    detail: "94.5%",
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  flagship?: boolean;
  blurb: string;
  highlights: string[];
  stack: string[];
  links: { github?: string; live?: string };
  metrics?: { value: string; label: string }[];
};

export const featuredProjects: Project[] = [
  {
    id: "udaya-lms",
    title: "Udaya LMS",
    subtitle: "Learning Management System for tuition centers",
    category: "Full-Stack Platform",
    year: "2026",
    flagship: true,
    blurb:
      "A production LMS with separate student and teacher portals, an AI mentorship engine and WhatsApp notifications — deployed end to end behind a Caddy reverse proxy.",
    highlights: [
      "Role-based dual portals (students + teachers) secured with JWT auth",
      "Assignments engine: create with attachments, submit, and grade",
      "AI mentorship generates personalized report cards & insights (Gemini)",
      "WhatsApp notifications via Evolution API integration",
      "Dockerized with a Caddy reverse proxy and auto-deploy scripts",
    ],
    stack: [
      "React",
      "Vite",
      "FastAPI",
      "Python",
      "Supabase",
      "PostgreSQL",
      "Docker",
      "Caddy",
      "JWT",
      "Gemini AI",
    ],
    links: {
      github: "https://github.com/roshannandhu/Udaya_LMS",
      live: "https://www.udaya-learn.com",
    },
    metrics: [
      { value: "2", label: "Role-based portals" },
      { value: "Live", label: "On Vercel" },
      { value: "AI", label: "Mentorship engine" },
    ],
  },
  {
    id: "nj-quotation",
    title: "NJ Quotation System",
    subtitle: "Quotation & invoicing tool, shipped as a Windows app",
    category: "Full-Stack Desktop App",
    year: "2026",
    flagship: true,
    blurb:
      "A full-stack quotation system for NJ India, packaged into a one-click Windows installer so non-technical staff can run the whole stack locally.",
    highlights: [
      "React + Vite frontend over a Python backend API",
      "End-to-end client quotation generation workflow",
      "Packaged as a native Windows installer with Inno Setup + C# bootstrapper",
      "One-click install bundles backend + frontend for non-technical users",
    ],
    stack: ["React", "Vite", "Python", "REST API", "C#", "Inno Setup"],
    links: { github: "https://github.com/roshannandhu/NJ" },
    metrics: [
      { value: "1-click", label: "Installer" },
      { value: "Full-stack", label: "Bundled" },
    ],
  },
  {
    id: "olrac-signage",
    title: "Olrac Signage",
    subtitle: "Cloud digital-signage platform & ad controller",
    category: "Backend Platform · Android TV",
    year: "2026",
    blurb:
      "A cloud signage backend that schedules and distributes advertising content to display devices, with web and Android TV players fetching playlists.",
    highlights: [
      "FastAPI backend with async SQLAlchemy + asyncpg over Supabase",
      "Playlist resolution & scheduling for distributed displays",
      "Background tasks track offline devices in real time",
      "Web + Android TV (Kotlin) clients fetch and render content",
      "Containerized with Docker Compose",
    ],
    stack: [
      "FastAPI",
      "Python",
      "Supabase",
      "PostgreSQL",
      "SQLAlchemy",
      "TypeScript",
      "Android TV",
      "Docker",
    ],
    links: {
      github: "https://github.com/roshannandhu/olrac-signage",
      live: "https://www.olracads.com",
    },
    metrics: [
      { value: "Live", label: "olracads.com" },
      { value: "TV", label: "Android clients" },
    ],
  },
];

export const labProjects: Project[] = [
  {
    id: "vision-assistant",
    title: "Vision Assistant",
    subtitle: "Scene-to-speech aid for the visually impaired",
    category: "AI · Computer Vision",
    year: "2024",
    blurb:
      "Captures webcam input, generates image captions, summarizes them and speaks the result aloud to assist visually impaired users.",
    highlights: [
      "Real-time image captioning from webcam frames",
      "NLP summarization of scene descriptions",
      "Text-to-speech synthesis for live assistance",
    ],
    stack: ["Python", "OpenCV", "NLP", "Text-to-Speech"],
    links: {},
  },
  {
    id: "traffic-detection",
    title: "Traffic Vehicle Detection",
    subtitle: "Real-time YOLOv8 traffic analytics",
    category: "AI · Computer Vision",
    year: "2025",
    blurb:
      "Detects and counts vehicles from live video feeds and surfaces congestion analytics through a Flask dashboard with alerts.",
    highlights: [
      "YOLOv8 + OpenCV detection and counting pipeline",
      "Congestion analysis from live traffic feeds",
      "Flask dashboard with real-time alerts",
    ],
    stack: ["Python", "YOLOv8", "OpenCV", "Flask"],
    links: {},
  },
  {
    id: "railway-system",
    title: "Railway Management System",
    subtitle: "Booking & scheduling with live DB ops",
    category: "Systems · Databases",
    year: "2024",
    blurb:
      "Manages ticket booking, train schedules and passenger records with real-time database operations that cut manual errors.",
    highlights: [
      "Ticket booking and train schedule management",
      "Passenger records with real-time updates",
      "SQL database operations for consistency",
    ],
    stack: ["Python", "SQL"],
    links: {},
  },
];

export const allProjects = [...featuredProjects, ...labProjects];

export type Capability = {
  title: string;
  detail: string;
  tags: string[];
};

export const capabilities: Capability[] = [
  {
    title: "Containerized deploys",
    detail:
      "Multi-service apps packaged with Docker & Docker Compose for reproducible environments from laptop to production.",
    tags: ["Docker", "Compose"],
  },
  {
    title: "Reverse proxy & TLS",
    detail:
      "Caddy fronting FastAPI services and static frontends, with automatic HTTPS and clean routing.",
    tags: ["Caddy", "HTTPS"],
  },
  {
    title: "Auth & security",
    detail:
      "JWT-based authentication with role-aware access control across student/teacher and admin surfaces.",
    tags: ["JWT", "RBAC"],
  },
  {
    title: "Managed Postgres",
    detail:
      "Supabase / PostgreSQL with async SQLAlchemy + asyncpg for performant, type-safe data access.",
    tags: ["Supabase", "SQLAlchemy"],
  },
  {
    title: "CI & auto-deploy",
    detail:
      "Shell auto-deploy scripts and Vercel pipelines that turn a push into a live release.",
    tags: ["Vercel", "Scripts"],
  },
  {
    title: "Desktop packaging",
    detail:
      "Full stacks bundled into one-click Windows installers with Inno Setup for non-technical end users.",
    tags: ["Inno Setup", "Windows"],
  },
  {
    title: "Third-party integrations",
    detail:
      "Wiring real services in: WhatsApp via Evolution API, Gemini AI, and Android TV clients.",
    tags: ["WhatsApp", "Gemini", "Android TV"],
  },
];

// Animated architecture diagram for the Udaya LMS deployment
export const udayaArchitecture = {
  title: "Udaya LMS — deployment topology",
  nodes: [
    { id: "client", label: "React + Vite", sub: "Vercel", group: "edge" },
    { id: "proxy", label: "Caddy", sub: "Reverse proxy · TLS", group: "edge" },
    { id: "api", label: "FastAPI", sub: "Dockerized backend", group: "core" },
    { id: "db", label: "Supabase", sub: "PostgreSQL", group: "core" },
    { id: "wa", label: "Evolution API", sub: "WhatsApp", group: "ext" },
    { id: "ai", label: "Gemini", sub: "AI mentorship", group: "ext" },
  ],
};
