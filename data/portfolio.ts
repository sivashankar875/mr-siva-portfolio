// Centralized portfolio data for MR. SIVA (G Sivashankar).
// Edit any text, metrics, links, skills, milestones, or architecture steps here.

export type ProjectCategory =
  | "GenAI / ML"
  | "Full Stack / Mobile"
  | "Data Analytics";

export type RoleFocus =
  | "All"
  | "GenAI / AI Agents"
  | "Full Stack"
  | "Data & ML";

export interface ArchitectureStep {
  step: number;
  title: string;
  detail: string;
  tech: string;
}

export interface LivePreviewScenario {
  id: string;
  label: string;
  inputLabel: string;
  input: string;
  outputLabel: string;
  output: string;
  metrics: string[];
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
  caseStudySlug?: string;
  impact: {
    metric: string;
    outcome: string;
  };
  problem: string;
  whatIBuilt: string;
  techStack: string[];
  myRole: string;
  result: string;
  architectureSummary: string;
  architectureSteps: ArchitectureStep[];
  livePreview: {
    title: string;
    description: string;
    scenarios: LivePreviewScenario[];
  };
  liveUrl?: string;
  githubLinks: ProjectLink[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  role: string;
  stack: string[];
  timeframe: string;
  problem: string;
  dataSource: string;
  cleaning: string;
  methodSQLPython: string;
  keyInsights: string[];
  recommendation: string;
  measurableResult: string;
  links: {
    repo: string;
    demo?: string;
  };
  screenshots: string[];
}

export interface SkillCategory {
  category: "Programming" | "ML / GenAI" | "Full Stack" | "Databases" | "Tools";
  description: string;
  skills: string[];
}

export interface InternshipItem {
  id: string;
  company: string;
  role: string;
  timeframe: string;
  tools: string[];
  whatIShipped: string;
  impact: {
    metric: string;
    outcome: string;
  };
  proofLink?: string;
  certificateNote: string;
}

export interface AnalyticsSampleRow {
  crop: string;
  season: "Kharif" | "Rabi";
  region: "Central India" | "North India" | "South India";
  rainfallMm: number;
  soilMoisturePct: number;
  yieldTonsPerHa: number;
}

export interface NoteItem {
  slug: string;
  title: string;
  tag: string;
  status: string;
  summary: string;
  outline: string[];
  codeSnippet?: string;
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

export interface MilestoneItem {
  title: string;
  issuer: string;
  date: string;
  category: string;
  summary: string;
}

export interface RoleFocusProfile {
  role: RoleFocus;
  tagline: string;
  highlightedSkills: string[];
  priorityProjectIds: string[];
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
    resumeUrl: "/Resumemain.pdf",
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
    typewriterRoles: [
      "Building RAG & GenAI Systems",
      "Developing Full-Stack Web Apps",
      "Engineering Data-Driven Solutions",
    ],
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

  roleFocusProfiles: [
    {
      role: "All",
      tagline: "Showing full-breadth GenAI, Full Stack, Mobile & Data Analytics capabilities.",
      highlightedSkills: [],
      priorityProjectIds: ["nexus", "cybertech-ai", "bhoomiq", "decodelabs-eda"],
    },
    {
      role: "GenAI / AI Agents",
      tagline: "Highlighting Python, AI, ML, GenAI, LLMs, RAG pipelines, AI Agents, and ChromaDB.",
      highlightedSkills: [
        "Python",
        "AI & ML",
        "GenAI & LLMs",
        "AI Agents",
        "RAG Pipelines",
        "Sentence Transformers",
        "Groq LLM API",
        "Prompt Engineering",
        "Semantic Similarity Search",
        "ChromaDB (Vector DB)",
        "Flask",
        "Next.js",
      ],
      priorityProjectIds: ["nexus", "cybertech-ai", "bhoomiq", "decodelabs-eda"],
    },
    {
      role: "Full Stack",
      tagline: "Highlighting Next.js, React, TypeScript, 3D WebGL, Flutter mobile, and REST APIs.",
      highlightedSkills: [
        "TypeScript",
        "JavaScript",
        "Dart",
        "HTML5",
        "CSS3",
        "Next.js",
        "React",
        "React Three Fiber",
        "Flask",
        "Flutter",
        "Tailwind CSS",
        "Framer Motion",
        "GSAP",
        "REST APIs",
        "Git & GitHub",
        "Vercel",
      ],
      priorityProjectIds: ["cybertech-ai", "bhoomiq", "nexus", "decodelabs-eda"],
    },
    {
      role: "Data & ML",
      tagline: "Highlighting Python, SQL, AI & ML, EDA, data cleaning, PivotTables, and PivotCharts.",
      highlightedSkills: [
        "Python",
        "SQL",
        "AI & ML",
        "Exploratory Data Analysis (EDA)",
        "Data Cleaning & Prep",
        "SQLite / SQL",
        "Structured Datasets",
        "Microsoft Excel",
        "PivotTables & PivotCharts",
      ],
      priorityProjectIds: ["decodelabs-eda", "nexus", "bhoomiq", "cybertech-ai"],
    },
  ] satisfies RoleFocusProfile[],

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
      description: "Retrieval-augmented generation, AI agents, embeddings, LLM inference, and data exploration.",
      skills: [
        "AI & ML",
        "GenAI & LLMs",
        "AI Agents",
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
      impact: {
        metric: "TODO(Siva): add real metric (e.g., retrieval latency / lookup time saved)",
        outcome: "Turned personal notes and PDFs into grounded, context-aware Q&A via ChromaDB + Groq.",
      },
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
      livePreview: {
        title: "RAG Pipeline Query Simulator",
        description:
          "Inspect how NEXUS embeds a query, retrieves matching ChromaDB chunks, and prompts Groq for grounded synthesis.",
        scenarios: [
          {
            id: "nexus-rag-query",
            label: "Document Q&A Query",
            inputLabel: "POST /ask (User Query + Collection)",
            input: `{
  "collection": "ml_lecture_notes",
  "query": "How does ChromaDB rank retrieved document chunks?",
  "top_k": 3
}`,
            outputLabel: "Retrieved Context + Groq Synthesized Answer",
            output: `{
  "retrieved_chunks": [
    { "id": "chunk_14", "score": 0.91, "source": "rag_notes.pdf" },
    { "id": "chunk_03", "score": 0.87, "source": "vector_db.txt" }
  ],
  "answer": "NEXUS embeds your query using Sentence Transformers and performs cosine similarity search in ChromaDB to fetch the top-K closest chunks before Groq synthesizes a grounded answer."
}`,
            metrics: [
              "Embedder: Sentence Transformers",
              "Vector Store: ChromaDB (top_k=3)",
              "Inference: Groq LLM",
            ],
          },
          {
            id: "nexus-ingest",
            label: "File Ingestion Config",
            inputLabel: "POST /upload (Chunking & Indexing Pipeline)",
            input: `{
  "filename": "semester_notes.pdf",
  "chunk_size": 500,
  "chunk_overlap": 80,
  "embedding_model": "all-MiniLM-L6-v2"
}`,
            outputLabel: "Indexing Summary",
            output: `{
  "status": "indexed",
  "chunks_created": 24,
  "collection": "personal_knowledge_base",
  "ready_for_retrieval": true
}`,
            metrics: [
              "Chunk Size: 500 chars",
              "Overlap: 80 chars",
              "Backend: Python / Flask",
            ],
          },
        ],
      },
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
      impact: {
        metric: "3 Standalone UI Editions",
        outcome: "Shipped 3D WebGL, 2D GSAP/Framer Motion, and glassmorphism landing pages for AI startups.",
      },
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
      livePreview: {
        title: "Scene & Motion Config Inspector",
        description:
          "Compare the 3D WebGL scene configuration and 2D motion timeline parameters used across CyberTech AI editions.",
        scenarios: [
          {
            id: "cybertech-3d",
            label: "3D WebGL Scene Config",
            inputLabel: "React Three Fiber <Canvas /> Props",
            input: `{
  "variant": "CyberTech-AI-3D",
  "camera": { "position": [0, 0, 5], "fov": 45 },
  "lighting": ["ambientLight(0.5)", "pointLight([10, 10, 10])"],
  "postprocessing": "subtle-bloom"
}`,
            outputLabel: "Render Profile",
            output: `{
  "renderer": "WebGL2",
  "responsive_breakpoints": ["mobile", "tablet", "desktop"],
  "interaction": "pointer-orbit + scroll-parallax"
}`,
            metrics: [
              "Engine: React Three Fiber",
              "Language: TypeScript",
              "Target: 60fps Interactive",
            ],
          },
          {
            id: "cybertech-2d",
            label: "2D GSAP Timeline",
            inputLabel: "Motion Choreography Spec",
            input: `{
  "variant": "CyberTech-AI-2d",
  "timeline": "gsap.timeline({ defaults: { ease: 'power3.out' } })",
  "stagger": 0.08,
  "glassmorphism": "backdrop-blur(16px) rgba(15, 23, 42, 0.65)"
}`,
            outputLabel: "Animation Sequence",
            output: `{
  "sequence": ["Hero Badge", "Headline Reveal", "Glass Cards", "CTA Glow"],
  "reduced_motion_safe": true
}`,
            metrics: [
              "Motion: GSAP + Framer Motion",
              "UI: Glassmorphism",
              "3 Dedicated Repos",
            ],
          },
        ],
      },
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
      caseStudySlug: "bhoomiq",
      impact: {
        metric: "TODO(Siva): add real metric (e.g., active testers / response speed)",
        outcome: "Unified OTP onboarding, crop guidance, and live Open-Meteo weather forecasts in Flutter.",
      },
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
      livePreview: {
        title: "Open-Meteo Weather & Advisory Preview",
        description:
          "Inspect the REST request parameters and crop advisory payload consumed by BhoomiQ's Flutter client.",
        scenarios: [
          {
            id: "bhoomiq-weather",
            label: "Live Weather Forecast Call",
            inputLabel: "GET Open-Meteo Forecast Endpoint",
            input: `GET https://api.open-meteo.com/v1/forecast
  ?latitude=23.2599
  &longitude=77.4126
  &current=temperature_2m,relative_humidity_2m,precipitation
  &daily=temperature_2m_max,precipitation_probability_max`,
            outputLabel: "Parsed Farmer Advisory View",
            output: `{
  "temperature_c": 29.4,
  "humidity_pct": 64,
  "rain_probability_pct": 20,
  "advisory": "Low rain risk today — favorable window for scheduled irrigation and foliar spray."
}`,
            metrics: [
              "Client: Flutter / Dart",
              "Auth: Phone OTP",
              "API: Open-Meteo REST",
            ],
          },
          {
            id: "bhoomiq-crop",
            label: "Crop Guidance Lookup",
            inputLabel: "Selected Crop Module",
            input: `{
  "crop": "Wheat (Rabi)",
  "stage": "Crown Root Initiation",
  "region": "Central India"
}`,
            outputLabel: "Guidance Checklist",
            output: `{
  "irrigation_note": "Apply first critical irrigation 21 days after sowing.",
  "nutrient_tip": "Split nitrogen top-dressing after soil moisture check.",
  "weather_sync": true
}`,
            metrics: [
              "Cross-Platform: Android & iOS",
              "Low-Bandwidth Friendly",
              "Zero Paid Weather Key",
            ],
          },
        ],
      },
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
      featured: true,
      caseStudySlug: "decodelabs-eda",
      impact: {
        metric: "2 End-to-End EDA Dashboards",
        outcome: "Cleaned raw e-commerce logs and built PivotChart KPI views (TODO(Siva): add record count).",
      },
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
      livePreview: {
        title: "EDA Cleaning & Pivot Summary",
        description:
          "Preview the data-hygiene pipeline and e-commerce PivotTable aggregation structure from Projects 1 & 2.",
        scenarios: [
          {
            id: "eda-cleaning",
            label: "Data Cleaning Rules",
            inputLabel: "Raw Dataset Audit Checklist",
            input: `{
  "checks": ["duplicate_order_ids", "null_customer_fields", "mixed_date_formats"],
  "derived_columns": ["Order_Month", "Revenue_Bucket", "Category_Group"]
}`,
            outputLabel: "Cleaned Table Readiness",
            output: `{
  "schema_standardized": true,
  "null_handling": "flagged & resolved",
  "ready_for_pivots": true
}`,
            metrics: [
              "Tool: Microsoft Excel",
              "Stage: Cleaning & Prep",
              "2 Analytics Repos",
            ],
          },
          {
            id: "eda-pivot",
            label: "PivotTable Slice Spec",
            inputLabel: "E-Commerce EDA Dimensions",
            input: `{
  "rows": ["Product_Category", "Order_Month"],
  "values": ["SUM(Revenue)", "COUNT(Order_ID)", "AVG(Order_Value)"],
  "charts": ["Monthly Revenue Trend", "Category Share PivotChart"]
}`,
            outputLabel: "Analytical Output",
            output: `{
  "insights": [
    "Top-performing category revenue breakdown",
    "Month-over-month seasonal order peaks",
    "Average order value comparison across segments"
  ]
}`,
            metrics: [
              "Aggregation: PivotTables",
              "Visuals: PivotCharts",
              "Focus: E-Commerce KPIs",
            ],
          },
        ],
      },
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
    {
      id: "agri360",
      title: "Agri360",
      subtitle: "Agricultural Data & Crop Decision Analytics Platform",
      category: "Data Analytics",
      featured: true,
      caseStudySlug: "agri360",
      impact: {
        metric: "TODO(Siva): add real metric",
        outcome: "TODO(Siva): add one-sentence measurable outcome for Agri360.",
      },
      problem:
        "TODO(Siva): add real problem statement from Agri360 repo/README — agricultural stakeholders need unified visibility into crop, weather, and yield variables.",
      whatIBuilt:
        "TODO(Siva): add exact Agri360 implementation summary from your repo/README.",
      techStack: ["Python", "SQL", "Data Analytics", "Dashboarding"],
      myRole:
        "Data Analyst / Developer — TODO(Siva): specify exact role and deliverables in Agri360.",
      result:
        "TODO(Siva): add real metric and measurable outcome for Agri360.",
      architectureSummary:
        "Agricultural Dataset -> Cleaning & Feature Prep -> SQL/Python Analysis -> Interactive Insights",
      architectureSteps: [
        {
          step: 1,
          title: "Data Ingestion",
          detail: "TODO(Siva): add exact data source and ingestion details for Agri360.",
          tech: "Python / CSV / API",
        },
        {
          step: 2,
          title: "Cleaning & Normalization",
          detail: "TODO(Siva): add exact cleaning steps performed in Agri360.",
          tech: "Python / SQL",
        },
        {
          step: 3,
          title: "Analytical Modeling & Insights",
          detail: "TODO(Siva): add SQL/Python analysis and dashboard outputs.",
          tech: "SQL / Python",
        },
      ],
      livePreview: {
        title: "Agri360 Analytics Preview",
        description: "TODO(Siva): replace with real Agri360 sample query/output.",
        scenarios: [
          {
            id: "agri360-sample",
            label: "Sample Crop Yield Query",
            inputLabel: "SQL / Python Query (Placeholder)",
            input: `SELECT region, crop_type, ROUND(AVG(yield_t_ha), 2) AS avg_yield
FROM agri360_records
GROUP BY region, crop_type
ORDER BY avg_yield DESC;`,
            outputLabel: "Analytical Summary",
            output: `{
  "note": "TODO(Siva): replace with real Agri360 output metrics"
}`,
            metrics: ["TODO(Siva): add real metric"],
          },
        ],
      },
      githubLinks: [
        {
          label: "GitHub Profile / Agri360",
          url: "https://github.com/sivashankar875",
        },
      ],
    },
  ] satisfies ProjectItem[],

  caseStudies: [
    {
      slug: "agri360",
      title: "Agri360 — Agricultural Data & Decision Analytics",
      role: "Data Analyst & Builder (TODO(Siva): confirm exact role)",
      stack: ["Python", "SQL", "Data Cleaning", "Exploratory Data Analysis"],
      timeframe: "TODO(Siva): add timeframe (e.g., Month Year – Month Year)",
      problem:
        "TODO(Siva): add the specific problem statement from Agri360 — agricultural decision-makers lack structured visibility into crop performance, weather patterns, and resource allocation.",
      dataSource:
        "TODO(Siva): specify exact Agri360 dataset source, row count, and schema.",
      cleaning:
        "TODO(Siva): document exact cleaning steps (missing value treatment, deduplication, unit normalization, date parsing).",
      methodSQLPython:
        "TODO(Siva): add exact SQL queries (e.g., aggregations, window functions) and Python analysis methods used in Agri360.",
      keyInsights: [
        "TODO(Siva): add real Insight #1 from Agri360 analysis.",
        "TODO(Siva): add real Insight #2 from Agri360 analysis.",
        "TODO(Siva): add real Insight #3 from Agri360 analysis.",
      ],
      recommendation:
        "TODO(Siva): add actionable business/farming recommendation derived from the Agri360 findings.",
      measurableResult:
        "TODO(Siva): add real metric (e.g., accuracy, time saved, or % improvement).",
      links: {
        repo: "https://github.com/sivashankar875",
        demo: undefined,
      },
      screenshots: [],
    },
    {
      slug: "bhoomiq",
      title: "BhoomiQ (formerly Krishi Mitra) — Farmer Weather & Crop Analytics App",
      role: "Mobile & Data Integration Developer",
      stack: ["Flutter", "Dart", "Open-Meteo API", "REST", "OTP Auth"],
      timeframe: "TODO(Siva): add timeframe (e.g., Month Year – Month Year)",
      problem:
        "Indian farmers often lack a unified, accessible mobile experience that combines simple phone-based onboarding with actionable crop guidance and real-time local weather forecasts.",
      dataSource:
        "Live hyperlocal weather parameters fetched via Open-Meteo REST API (temperature_2m, relative_humidity_2m, precipitation, daily max/rain probability) paired with structured crop advisory modules.",
      cleaning:
        "Normalized REST JSON weather payloads into typed Dart models, handling missing/null forecast fields and formatting units for farmer-readable mobile cards. TODO(Siva): add any additional validation or caching details from Krishi-Mitra repo.",
      methodSQLPython:
        "API-driven data retrieval and client-side transformation in Dart/Flutter (filtering current vs. daily forecast windows and mapping weather thresholds to crop guidance). TODO(Siva): add any backend/SQL details if used.",
      keyInsights: [
        "Open-Meteo enables zero-key, low-latency hyperlocal weather retrieval suitable for low-bandwidth rural mobile usage.",
        "Combining OTP onboarding with weather + crop advisory reduces multi-app friction into a single workflow.",
        "TODO(Siva): add a real usage or testing insight from Krishi Mitra.",
      ],
      recommendation:
        "Pair hyperlocal 7-day precipitation probability alerts with stage-specific irrigation and spray windows to help farmers avoid weather-driven crop loss.",
      measurableResult:
        "TODO(Siva): add real metric (e.g., test users, response latency, or tap reduction verified in testing).",
      links: {
        repo: "https://github.com/sivashankar875/Krishi-Mitra",
        demo: undefined,
      },
      screenshots: [],
    },
    {
      slug: "decodelabs-eda",
      title: "DecodeLabs Data Analytics Projects 1 & 2 — E-Commerce EDA",
      role: "Data Analyst Intern",
      stack: [
        "Microsoft Excel",
        "PivotTables",
        "PivotCharts",
        "Data Cleaning",
        "E-Commerce EDA",
      ],
      timeframe: "TODO(Siva): add DecodeLabs internship timeframe",
      problem:
        "Raw e-commerce transaction logs contain missing values, duplicates, and inconsistent formatting that obscure revenue drivers, customer behavior, and category performance.",
      dataSource:
        "E-commerce transaction datasets from DecodeLabs Data Analytics Projects 1 & 2. TODO(Siva): add exact dataset name, row count, and column count.",
      cleaning:
        "Audited raw records for duplicate order IDs, null customer/product fields, and mixed date formats; standardized data types and engineered derived columns (Order_Month, Revenue_Bucket, Category_Group).",
      methodSQLPython:
        "Structured Excel formulas and multi-dimensional PivotTable aggregations slicing SUM(Revenue), COUNT(Order_ID), and AVG(Order_Value) across product categories and time periods, visualized with PivotCharts. TODO(Siva): add SQL/Python scripts if also used in Projects 1 & 2.",
      keyInsights: [
        "Identified top-performing product categories and seasonal order peaks through monthly PivotTable breakdowns.",
        "Isolated data quality anomalies (duplicates and inconsistent date formats) that would otherwise skew revenue totals.",
        "TODO(Siva): add 1–2 real numerical insights from your DecodeLabs PivotCharts (e.g., top category % share).",
      ],
      recommendation:
        "Enforce schema validation at ingestion (unique order IDs, ISO date formats) and prioritize inventory/marketing spend on peak seasonal categories surfaced by the PivotChart dashboards.",
      measurableResult:
        "TODO(Siva): add real metric (e.g., number of records cleaned or % revenue concentration identified).",
      links: {
        repo: "https://github.com/sivashankar875/DecodeLabs-DataAnalytics-Project1",
        demo: "https://github.com/sivashankar875/DecodeLabs-DataAnalytics-Project2",
      },
      screenshots: [],
    },
  ] satisfies CaseStudy[],

  internships: [
    {
      id: "decodelabs",
      company: "DecodeLabs",
      role: "Data Analyst Intern",
      timeframe: "TODO(Siva): add internship dates",
      tools: ["Microsoft Excel", "PivotTables", "PivotCharts", "Data Cleaning", "EDA"],
      whatIShipped:
        "Executed two end-to-end e-commerce data cleaning, preparation, and Exploratory Data Analysis (EDA) projects (Projects 1 & 2) surfacing category and seasonal trends.",
      impact: {
        metric: "TODO(Siva): add real metric (e.g., rows cleaned / KPIs delivered)",
        outcome: "Transformed raw transaction tables into structured PivotChart dashboards for business review.",
      },
      proofLink: "https://github.com/sivashankar875/DecodeLabs-DataAnalytics-Project1",
      certificateNote: "TODO(Siva): add DecodeLabs completion certificate link or PDF path",
    },
    {
      id: "flyrank-ai",
      company: "FlyRank AI",
      role: "Machine Learning Engineer Intern",
      timeframe: "TODO(Siva): add internship dates",
      tools: ["Python", "Machine Learning", "TODO(Siva): add exact tools/frameworks"],
      whatIShipped:
        "TODO(Siva): add exact ML pipelines, models, or features shipped during FlyRank AI internship.",
      impact: {
        metric: "TODO(Siva): add real metric",
        outcome: "TODO(Siva): add one-sentence measurable outcome from FlyRank AI.",
      },
      proofLink: undefined,
      certificateNote: "TODO(Siva): add FlyRank AI certificate or project link",
    },
    {
      id: "anmeda-systems",
      company: "Anmeda Systems",
      role: "Server Team Intern",
      timeframe: "TODO(Siva): add internship dates",
      tools: ["Backend / Server Systems", "TODO(Siva): add exact stack/tools"],
      whatIShipped:
        "TODO(Siva): add exact server/backend tasks, APIs, or reliability work shipped at Anmeda Systems.",
      impact: {
        metric: "TODO(Siva): add real metric",
        outcome: "TODO(Siva): add one-sentence measurable outcome from Anmeda Systems.",
      },
      proofLink: undefined,
      certificateNote: "TODO(Siva): add Anmeda Systems certificate or reference link",
    },
  ] satisfies InternshipItem[],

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

  // Editable placeholders: customize exact certificate titles, issuers, or dates anytime
  milestones: [
    {
      title: "DecodeLabs Data Analytics Projects 1 & 2",
      issuer: "DecodeLabs / Self-Directed Case Studies",
      date: "Completed • Placeholder Date",
      category: "Data Analytics",
      summary:
        "Completed structured data cleaning, preparation, and e-commerce EDA dashboards using Excel PivotTables & PivotCharts.",
    },
    {
      title: "End-to-End RAG System Build (NEXUS)",
      issuer: "Personal GenAI Engineering Milestone",
      date: "2025–2026 • Placeholder Date",
      category: "GenAI / RAG",
      summary:
        "Architected a full-stack document Q&A pipeline combining Sentence Transformers, ChromaDB vector search, and Groq LLM inference.",
    },
    {
      title: "3D & Interactive Web Suite (CyberTech AI)",
      issuer: "Frontend Engineering Milestone",
      date: "2025–2026 • Placeholder Date",
      category: "Full Stack UI",
      summary:
        "Shipped three standalone AI startup landing experiences using React Three Fiber, TypeScript, GSAP, and Framer Motion.",
    },
    {
      title: "Cross-Platform Mobile Build (BhoomiQ)",
      issuer: "Mobile & API Integration Milestone",
      date: "2025–2026 • Placeholder Date",
      category: "Flutter / Mobile",
      summary:
        "Built a farmer-first Flutter app integrating OTP login, crop advisory workflows, and real-time Open-Meteo forecasts.",
    },
  ] satisfies MilestoneItem[],

  mindsetAndPersona: {
    introSpeech:
      "Hi, I'm G Sivashankar, also known as Mr. Siva. I'm pursuing an Integrated M.Tech in Data Science at VIT Bhopal, and I'm focused on becoming a GenAI Engineer. I learn best by building end-to-end systems—from NEXUS, my RAG productivity assistant with ChromaDB and Groq, to CyberTech AI's 3D web experiences, BhoomiQ for farmers in Flutter, and DecodeLabs analytics dashboards. Feel free to explore my architecture breakdowns or ask my AI Twin anything!",
    mindset:
      "I'm a curious, practical problem-solver who learns by building end-to-end systems—turning complex AI, vector search, and data concepts into usable tools for real people.",
    careerVision:
      "As an Integrated M.Tech Data Science student at VIT Bhopal University, my goal is to grow as a GenAI Engineer who bridges machine learning research with production full-stack engineering.",
    projectWalkthroughs: {
      nexus: {
        whyBuilt:
          "I built NEXUS because students and developers waste too much time digging through scattered notes and PDFs when they just need a grounded answer.",
        howItWorks:
          "When you upload a file, Flask extracts and chunks the text, Sentence Transformers turns those chunks into dense embeddings, and ChromaDB indexes them. When you ask a question, I embed the query, pull the top matching chunks via similarity search, and send them to Groq LLM for a fast, grounded answer.",
        challengesSolved:
          "Tuning chunk size and overlap so retrieval stays accurate without blowing up prompt context, and keeping the Flask API fast enough for interactive Q&A.",
        impact:
          "It turns static study notes into a conversational assistant with sub-second retrieval and far fewer hallucinations.",
        spokenScript:
          "Let me walk you through NEXUS. I built it because digging through scattered PDFs and notes wastes a lot of time. In NEXUS, you upload documents to a Flask backend, I chunk the text and generate embeddings with Sentence Transformers, and store them in ChromaDB. When you ask a question, I run similarity search to grab the most relevant chunks and send them to Groq's LLM for a fast, grounded answer.",
      },
      "cybertech-ai": {
        whyBuilt:
          "I wanted to explore how modern AI startups present complex products online across different performance budgets—from immersive 3D WebGL to lightweight 2D.",
        howItWorks:
          "I built three separate editions: a 3D React Three Fiber experience with interactive WebGL lighting, a GSAP and Framer Motion 2D edition, and a clean glassmorphism landing page.",
        challengesSolved:
          "Balancing smooth 60fps animations and 3D canvas rendering with responsive layouts across mobile and desktop screens.",
        impact:
          "Demonstrated end-to-end frontend craft in TypeScript, React, Three.js, and motion choreography.",
        spokenScript:
          "CyberTech AI is my exploration of high-impact AI startup interfaces. I built three separate editions: an interactive 3D WebGL version using React Three Fiber, a choreographed 2D motion version with GSAP and Framer Motion, and a sleek glassmorphism landing page. The biggest challenge was keeping animations crisp at 60fps while staying responsive across devices.",
      },
      bhoomiq: {
        whyBuilt:
          "I built BhoomiQ, formerly Krishi Mitra, to give Indian farmers a simple, low-friction mobile app combining crop guidance with real-time local weather.",
        howItWorks:
          "The Flutter client starts with phone OTP onboarding, fetches live temperature, humidity, and rain forecasts from the Open-Meteo REST API, and pairs them with practical crop advisory modules.",
        challengesSolved:
          "Keeping the UI intuitive and lightweight on low-bandwidth connections while avoiding heavy paid weather API dependencies.",
        impact:
          "Streamlines weather checks and crop guidance into a fast, cross-platform mobile experience.",
        spokenScript:
          "BhoomiQ, formerly Krishi Mitra, is a cross-platform Flutter app I built for Indian farmers. It uses phone OTP login for simple onboarding, pulls live hyperlocal forecasts from the Open-Meteo API without heavy API overhead, and combines that weather data with practical crop guidance in just a few taps.",
      },
      "decodelabs-eda": {
        whyBuilt:
          "I completed the DecodeLabs Data Analytics projects to sharpen my core data hygiene and exploratory analysis skills on messy e-commerce transaction logs.",
        howItWorks:
          "I audited raw datasets for duplicates, nulls, and inconsistent dates, standardized schemas with derived columns, and built PivotTables and PivotCharts to surface revenue and seasonal trends.",
        challengesSolved:
          "Resolving inconsistent date formats and missing fields without distorting category-level aggregations.",
        impact:
          "Turned raw e-commerce spreadsheets into clear, decision-ready KPI dashboards.",
        spokenScript:
          "In DecodeLabs Data Analytics Projects 1 and 2, I tackled raw e-commerce transaction logs. I cleaned duplicate orders, missing values, and inconsistent dates in Excel, engineered derived segmentation columns, and built interactive PivotTables and PivotCharts to uncover top-performing categories and seasonal revenue trends.",
      },
    } as Record<
      string,
      {
        whyBuilt: string;
        howItWorks: string;
        challengesSolved: string;
        impact: string;
        spokenScript: string;
      }
    >,
  },

  analyticsLab: {
    title: "Live Analytics Lab",
    subtitle:
      "Interactive agriculture-themed dashboards demonstrating data cleaning, SQL aggregation, KPI tracking, and decision recommendations (using a bundled sample dataset aligned with Agri360).",
    dataset: [
      { crop: "Wheat", season: "Rabi", region: "North India", rainfallMm: 185, soilMoisturePct: 54, yieldTonsPerHa: 4.2 },
      { crop: "Wheat", season: "Rabi", region: "Central India", rainfallMm: 160, soilMoisturePct: 49, yieldTonsPerHa: 3.7 },
      { crop: "Rice", season: "Kharif", region: "South India", rainfallMm: 940, soilMoisturePct: 76, yieldTonsPerHa: 4.5 },
      { crop: "Rice", season: "Kharif", region: "North India", rainfallMm: 780, soilMoisturePct: 68, yieldTonsPerHa: 3.9 },
      { crop: "Soybean", season: "Kharif", region: "Central India", rainfallMm: 690, soilMoisturePct: 61, yieldTonsPerHa: 2.6 },
      { crop: "Maize", season: "Kharif", region: "South India", rainfallMm: 620, soilMoisturePct: 58, yieldTonsPerHa: 3.4 },
      { crop: "Chickpea", season: "Rabi", region: "Central India", rainfallMm: 140, soilMoisturePct: 44, yieldTonsPerHa: 1.9 },
      { crop: "Mustard", season: "Rabi", region: "North India", rainfallMm: 155, soilMoisturePct: 47, yieldTonsPerHa: 2.2 },
    ] satisfies AnalyticsSampleRow[],
    howIBuiltIt: {
      cleaningSteps:
        "Standardized crop & region labels, validated numeric bounds (rainfall > 0, moisture 0–100%), and removed duplicate season-region entries before aggregation.",
      sqlSnippet: `SELECT
  season,
  region,
  COUNT(*) AS crop_records,
  ROUND(AVG(yield_tons_per_ha), 2) AS avg_yield,
  ROUND(AVG(soil_moisture_pct), 1) AS avg_moisture
FROM agri_sample_observations
GROUP BY season, region
ORDER BY avg_yield DESC;`,
      insight:
        "Kharif crops (Rice, Maize) show higher yield sensitivity to soil moisture above 60%, whereas Rabi crops (Wheat, Chickpea, Mustard) maintain steady output under lower rainfall when moisture stays near 45–55%.",
      recommendation:
        "Segment irrigation alerts by season rather than a single global threshold—prioritizing pre-sowing moisture checks in Central India Rabi plots.",
    },
  },

  notes: [
    {
      slug: "sql-window-functions-outline",
      title: "SQL Window Functions for Data Analysts",
      tag: "SQL • Data Analytics",
      status: "Starter Outline • TODO(Siva): expand with examples",
      summary:
        "Practical reference outline on using OVER(), PARTITION BY, ranking functions, and rolling aggregations without collapsing row-level granularity.",
      outline: [
        "GROUP BY vs. OVER(PARTITION BY ...): preserving row-level detail while computing group metrics.",
        "Ranking functions: ROW_NUMBER() vs. RANK() vs. DENSE_RANK() for top-N per category.",
        "Time-series comparisons: LAG() and LEAD() for month-over-month or order-to-order deltas.",
        "Running totals & moving averages using ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.",
      ],
      codeSnippet: `SELECT
  category,
  order_month,
  monthly_revenue,
  DENSE_RANK() OVER (PARTITION BY order_month ORDER BY monthly_revenue DESC) AS category_rank,
  LAG(monthly_revenue) OVER (PARTITION BY category ORDER BY order_month) AS prev_month_revenue
FROM monthly_category_sales;`,
    },
  ] satisfies NoteItem[],

  chatbot: {
    title: "Siva AI Twin",
    subtitle: "First-person AI Twin • Voice & Chat",
    suggestedQuestions: [
      "Tell me about your education journey",
      "Walk me through NEXUS RAG",
      "Why should we hire you?",
    ],
  },
};
