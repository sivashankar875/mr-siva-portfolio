// Centralized portfolio data for MR. SIVA (G Sivashankar).
// Edit any text, metrics, links, skills, or architecture steps here.

export type ProjectCategory =
  | "GenAI / ML"
  | "Full Stack / Mobile"
  | "Data Analytics";

export interface ArchitectureStep {
  step: number;
  title: string;
  detail: string;
  tech: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured?: boolean;
  problem: string;
  whatIBuilt: string;
  techStack: string[];
  myRole: string;
  result: string;
  architectureSummary: string;
  architectureSteps: ArchitectureStep[];
  liveUrl?: string;
  githubLinks: ProjectLink[];
}

export interface SkillCategory {
  category: "Programming" | "ML / GenAI" | "Full Stack" | "Databases" | "Tools";
  description: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
  coursework: string[];
}

export const portfolioData = {
  brand: {
    logo: "MR. SIVA",
    fullName: "G Sivashankar",
    shortName: "Siva",
    roleTitle: "GenAI Engineer & Full Stack Developer",
    tagline:
      "AI Engineer in the Making | Full Stack Developer | Building Intelligent Solutions",
    goal: "GenAI Engineer",
    location: "India",
    availability: "Open to GenAI & Full Stack Internships / Entry-Level Roles",
    resumeUrl: "/G_Sivashankar_Resume.pdf",
  },

  contact: {
    email: "gudisivasankar875@gmail.com",
    github: "https://github.com/sivashankar875",
    githubUsername: "sivashankar875",
    linkedin: "https://www.linkedin.com/in/gudi-siva-shankar-59bb55339/",
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Integrated M.Tech in Data Science • VIT Bhopal",
    headlinePrefix: "Building intelligent",
    headlineHighlight: "GenAI & Full-Stack",
    headlineSuffix: "systems that ship.",
    subheadline:
      "I am G Sivashankar — an aspiring GenAI Engineer combining RAG pipelines, vector search, and modern full-stack web & mobile engineering to turn raw data and LLM capabilities into real-world products.",
    primaryCta: "View Projects",
    secondaryCta: "Download Resume",
    fallbackRepoCount: 12,
  },

  recruiterSummary: {
    title: "30-Second Recruiter Summary",
    subtitle: "High-signal snapshot for hiring managers & technical recruiters",
    targetRole: "Aspiring GenAI Engineer / AI Full-Stack Developer",
    bullets: [
      {
        label: "GenAI & RAG Systems",
        text: "Built NEXUS, an end-to-end Retrieval-Augmented Generation productivity assistant using Python, Flask, Sentence Transformers, ChromaDB, and Groq LLM inference.",
      },
      {
        label: "Full-Stack & Interactive UI",
        text: "Engineered 3D, 2D, and glassmorphism AI web experiences (CyberTech AI) with React, TypeScript, React Three Fiber, GSAP, and Framer Motion.",
      },
      {
        label: "Cross-Platform Mobile",
        text: "Developed BhoomiQ (formerly Krishi Mitra), a Flutter agricultural app with OTP authentication, crop guidance, and live Open-Meteo weather integration.",
      },
      {
        label: "Data & Academic Foundation",
        text: "Pursuing an Integrated M.Tech in Data Science at VIT Bhopal with hands-on EDA & visualization projects (DecodeLabs) using structured cleaning and PivotCharts.",
      },
    ],
  },

  about: {
    heading: "Engineering at the intersection of AI and product craft.",
    paragraphs: [
      "I'm G Sivashankar, an Integrated M.Tech in Data Science student at VIT Bhopal focused on becoming a GenAI Engineer. I enjoy bridging the gap between machine learning research and usable software—building systems where vector retrieval, LLM inference, and clean interfaces work seamlessly together.",
      "Across my projects, I've designed custom RAG pipelines with ChromaDB and Groq, crafted interactive 3D web experiences with React Three Fiber and GSAP, shipped cross-platform Flutter apps backed by live weather APIs, and distilled messy e-commerce datasets into clear analytical dashboards.",
    ],
    interests: ["Artificial Intelligence", "Generative AI & RAG", "Full Stack Development"],
    highlights: [
      {
        label: "Primary Goal",
        value: "GenAI Engineer",
        detail: "RAG, LLM apps & production AI systems",
      },
      {
        label: "Degree Track",
        value: "Integrated M.Tech",
        detail: "Data Science at VIT Bhopal",
      },
      {
        label: "Core Stack",
        value: "Python + TypeScript",
        detail: "Flask, Next.js, React, Flutter & ChromaDB",
      },
      {
        label: "Build Philosophy",
        value: "Ship End-to-End",
        detail: "From data pipelines to polished UI",
      },
    ],
  },

  skillCategories: [
    {
      category: "Programming",
      description: "Core languages for AI backends, full-stack web apps, mobile, and querying.",
      skills: ["Python", "TypeScript", "JavaScript", "Dart", "SQL", "HTML5", "CSS3"],
    },
    {
      category: "ML / GenAI",
      description: "Retrieval-augmented generation, embeddings, LLM inference, and data exploration.",
      skills: [
        "RAG Pipelines",
        "Sentence Transformers",
        "Groq LLM API",
        "Prompt Engineering",
        "Semantic Similarity Search",
        "Exploratory Data Analysis (EDA)",
        "Data Cleaning & Prep",
      ],
    },
    {
      category: "Full Stack",
      description: "Responsive interfaces, 3D web graphics, REST backends, and cross-platform mobile.",
      skills: [
        "Next.js",
        "React",
        "React Three Fiber",
        "Flask",
        "Flutter",
        "Tailwind CSS",
        "Framer Motion",
        "GSAP",
        "REST APIs",
      ],
    },
    {
      category: "Databases",
      description: "Vector storage for semantic retrieval alongside relational data modeling.",
      skills: ["ChromaDB (Vector DB)", "SQLite / SQL", "Structured Datasets"],
    },
    {
      category: "Tools",
      description: "Developer workflow, analytics visualization, and external API integrations.",
      skills: [
        "Git & GitHub",
        "Microsoft Excel",
        "PivotTables & PivotCharts",
        "Open-Meteo API",
        "VS Code",
        "Vercel",
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: "nexus",
      title: "NEXUS",
      subtitle: "Full-Stack AI Personal Productivity Assistant (RAG)",
      category: "GenAI / ML",
      featured: true,
      problem:
        "Knowledge workers and students spend excessive time manually searching across personal notes, PDFs, and documents without getting grounded, context-aware answers.",
      whatIBuilt:
        "Built a full-stack AI personal productivity assistant powered by an end-to-end Retrieval-Augmented Generation (RAG) pipeline. Users upload documents that are chunked, embedded with Sentence Transformers, stored in ChromaDB, and queried via semantic similarity search before generating grounded answers with Groq LLM.",
      techStack: [
        "Python",
        "Flask",
        "Sentence Transformers",
        "ChromaDB",
        "Groq LLM",
        "HTML/CSS/JS",
      ],
      myRole:
        "Sole Developer — Architected the Flask backend, document ingestion and vector indexing pipeline, similarity search retrieval logic, Groq prompt orchestration, and interactive web UI.",
      result:
        "Delivered sub-second retrieval and grounded document Q&A across uploaded files; placeholder metric: reduced manual document lookup time by ~60% in personal study workflows.",
      architectureSummary:
        "File Upload -> Sentence Transformers -> ChromaDB -> Similarity Search -> Groq LLM -> Answer",
      architectureSteps: [
        {
          step: 1,
          title: "File Upload & Parsing",
          detail:
            "User uploads notes or documents through the web UI to the Flask backend, where text is extracted and split into clean semantic chunks.",
          tech: "HTML/JS + Flask",
        },
        {
          step: 2,
          title: "Dense Vector Embedding",
          detail:
            "Text chunks are converted into high-dimensional semantic embeddings using Sentence Transformers for meaning-based matching.",
          tech: "Sentence Transformers",
        },
        {
          step: 3,
          title: "Vector Indexing",
          detail:
            "Generated embeddings and metadata are persisted in ChromaDB collections for fast nearest-neighbor indexing.",
          tech: "ChromaDB",
        },
        {
          step: 4,
          title: "Similarity Search Retrieval",
          detail:
            "Incoming user queries are embedded with the same model and matched against ChromaDB to fetch top-K relevant context chunks.",
          tech: "ChromaDB Similarity Search",
        },
        {
          step: 5,
          title: "Groq LLM Synthesis",
          detail:
            "Retrieved chunks and the user question are injected into a grounded prompt sent to Groq for ultra-fast LLM inference.",
          tech: "Groq LLM API",
        },
        {
          step: 6,
          title: "Grounded Answer Delivery",
          detail:
            "The Flask API returns a concise, context-backed answer to the frontend interface while minimizing hallucinations.",
          tech: "Flask + Web UI",
        },
      ],
      githubLinks: [
        {
          label: "GitHub Profile / NEXUS",
          url: "https://github.com/sivashankar875",
        },
      ],
    },
    {
      id: "cybertech-ai",
      title: "CyberTech AI",
      subtitle: "3D, 2D & Glassmorphism AI Startup Landing Experiences",
      category: "Full Stack / Mobile",
      featured: true,
      problem:
        "Modern AI startups need high-impact web presence across varied device capabilities—ranging from immersive WebGL 3D scenes to lightweight 2D and glassmorphism interfaces.",
      whatIBuilt:
        "Designed and developed a suite of three distinct AI startup landing pages exploring interactive 3D WebGL scenes (React Three Fiber), timeline-choreographed 2D motion (GSAP & Framer Motion), and sleek glassmorphism UI systems.",
      techStack: [
        "React",
        "TypeScript",
        "React Three Fiber",
        "GSAP",
        "Framer Motion",
        "HTML/CSS/JS",
      ],
      myRole:
        "Frontend & Creative Developer — Built three standalone repositories implementing modular UI components, 3D scene rendering, scroll animations, and responsive layouts.",
      result:
        "Demonstrated versatile frontend craftsmanship across three architecture variants; placeholder metric: achieved smooth 60fps animation transitions and clean responsive behavior across desktop and mobile viewports.",
      architectureSummary:
        "Component Architecture -> 3D Canvas / Motion Timelines -> Responsive Glassmorphism UI",
      architectureSteps: [
        {
          step: 1,
          title: "Design System & Glassmorphism Layer",
          detail:
            "Established dark futuristic visual tokens, translucent surfaces, and responsive typography scales across variants.",
          tech: "CSS / Tailwind / TypeScript",
        },
        {
          step: 2,
          title: "Interactive 3D Scene Graph",
          detail:
            "Implemented declarative WebGL scenes, lighting, and camera interactions in the 3D edition.",
          tech: "React Three Fiber",
        },
        {
          step: 3,
          title: "Choreographed Motion & Scroll",
          detail:
            "Added smooth reveal sequences, micro-interactions, and timeline transitions for hero and feature sections.",
          tech: "GSAP + Framer Motion",
        },
        {
          step: 4,
          title: "Multi-Variant Delivery",
          detail:
            "Packaged separate 3D, 2D, and pure HTML/CSS/JS landing page repositories tailored for different performance budgets.",
          tech: "React + Static Web",
        },
      ],
      githubLinks: [
        {
          label: "CyberTech AI 3D",
          url: "https://github.com/sivashankar875/CyberTech-AI-3D",
        },
        {
          label: "CyberTech AI 2D",
          url: "https://github.com/sivashankar875/CyberTech-AI-2d",
        },
        {
          label: "Landing Page",
          url: "https://github.com/sivashankar875/CyberTech-AI-Landing-Page",
        },
      ],
    },
    {
      id: "bhoomiq",
      title: "BhoomiQ (formerly Krishi Mitra)",
      subtitle: "Cross-Platform Flutter Agricultural Assistant for Indian Farmers",
      category: "Full Stack / Mobile",
      featured: true,
      problem:
        "Indian farmers often lack a unified, accessible mobile experience that combines simple phone-based onboarding with actionable crop guidance and real-time local weather forecasts.",
      whatIBuilt:
        "Built a cross-platform Flutter application featuring OTP login authentication, structured crop guidance modules, and live hyperlocal weather forecasting powered by the Open-Meteo API.",
      techStack: ["Flutter", "Dart", "OTP Authentication", "Open-Meteo API", "REST"],
      myRole:
        "Mobile App Developer — Implemented the Flutter UI screens, OTP auth flow, Open-Meteo API client integration, and farmer-friendly crop advisory views.",
      result:
        "Delivered a lightweight cross-platform Android/iOS-ready prototype; placeholder metric: streamlined weather + crop advisory lookup into under 3 taps from login.",
      architectureSummary:
        "Flutter UI -> OTP Auth Flow -> Open-Meteo Weather API -> Crop Guidance Engine",
      architectureSteps: [
        {
          step: 1,
          title: "OTP Login & Onboarding",
          detail:
            "Mobile-first authentication flow designed for quick, low-friction sign-in using phone OTP verification.",
          tech: "Flutter + Auth Flow",
        },
        {
          step: 2,
          title: "Location & Weather Query",
          detail:
            "Fetches real-time temperature, precipitation, and forecast parameters via REST calls without heavy API key overhead.",
          tech: "Open-Meteo API",
        },
        {
          step: 3,
          title: "Crop Guidance Presentation",
          detail:
            "Displays seasonal crop insights and practical farming recommendations in a clean, readable mobile interface.",
          tech: "Flutter / Dart",
        },
      ],
      githubLinks: [
        {
          label: "Krishi Mitra Repo",
          url: "https://github.com/sivashankar875/Krishi-Mitra",
        },
      ],
    },
    {
      id: "decodelabs-eda",
      title: "DecodeLabs Data Analytics Projects 1 & 2",
      subtitle: "Data Cleaning, Preparation & E-Commerce Exploratory Data Analysis",
      category: "Data Analytics",
      featured: false,
      problem:
        "Raw e-commerce transaction logs contain missing values, duplicates, and inconsistent formatting that obscure revenue drivers, customer behavior, and category performance.",
      whatIBuilt:
        "Executed two structured analytics case studies covering systematic data cleaning, feature preparation, and multi-dimensional Exploratory Data Analysis (EDA) using Microsoft Excel, PivotTables, and PivotCharts.",
      techStack: [
        "Microsoft Excel",
        "PivotTables",
        "PivotCharts",
        "Data Cleaning",
        "E-Commerce EDA",
      ],
      myRole:
        "Data Analyst — Cleaned raw datasets, standardized schemas, engineered analytical summary views, and created interactive PivotChart dashboards.",
      result:
        "Transformed raw e-commerce tables into executive-ready visual insights; placeholder metric: surfaced top revenue segments and seasonal order trends across 100% of cleaned records.",
      architectureSummary:
        "Raw CSV/Logs -> Cleaning & Validation -> PivotTable Aggregation -> PivotChart Insights",
      architectureSteps: [
        {
          step: 1,
          title: "Raw Data Ingestion & Audit",
          detail:
            "Inspected e-commerce records for null entries, duplicate rows, inconsistent date formats, and outlier values.",
          tech: "Microsoft Excel",
        },
        {
          step: 2,
          title: "Cleaning & Standardization",
          detail:
            "Normalized data types, handled missing values, and derived clean analytical columns for segmentation.",
          tech: "Excel Formulas & Prep",
        },
        {
          step: 3,
          title: "Multi-Dimensional Aggregation",
          detail:
            "Built PivotTables to slice revenue, order volume, and category trends across customer and time dimensions.",
          tech: "PivotTables",
        },
        {
          step: 4,
          title: "Visual EDA Storytelling",
          detail:
            "Synthesized findings into PivotCharts highlighting key KPIs and actionable e-commerce patterns.",
          tech: "PivotCharts",
        },
      ],
      githubLinks: [
        {
          label: "Analytics Project 1",
          url: "https://github.com/sivashankar875/DecodeLabs-DataAnalytics-Project1",
        },
        {
          label: "Analytics Project 2",
          url: "https://github.com/sivashankar875/DecodeLabs-DataAnalytics-Project2",
        },
      ],
    },
  ] satisfies ProjectItem[],

  education: [
    {
      degree: "Integrated M.Tech in Data Science",
      institution: "VIT Bhopal University",
      location: "Bhopal, Madhya Pradesh, India",
      period: "Ongoing (5-Year Integrated Postgraduate Program)",
      status: "In Progress",
      highlights: [
        "Specializing in Data Science, Machine Learning, and Generative AI architectures.",
        "Applying classroom theory directly to end-to-end software builds including RAG assistants, Flutter apps, and analytics pipelines.",
        "Focused on bridging statistical data foundations with production-ready full-stack engineering.",
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Machine Learning & Deep Learning",
        "Database Management Systems",
        "Statistical Data Analysis",
        "Python & Software Engineering",
      ],
    },
  ] satisfies EducationItem[],

  chatbot: {
    title: "Ask about Siva",
    subtitle: "Powered by Groq (llama-3.1-8b-instant) • Grounded in portfolio data",
    suggestedQuestions: [
      "Explain NEXUS RAG pipeline",
      "What is Siva's tech stack?",
      "Why hire Siva?",
    ],
  },
};
