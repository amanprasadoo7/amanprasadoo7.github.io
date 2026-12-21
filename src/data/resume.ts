export interface ExperienceProject {
  id: string;
  name: string;
  subtitle?: string;
  badge?: string;
  highlights: string[];
  tech: string[];
  blogSlug?: string;
  blogLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface RecognitionItem {
  id: string;
  title: string;
  issuer: string;
  organization: string;
  date: string;
  summary: string;
  highlights: string[];
  linkUrl: string;
  linkLabel: string;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  current?: boolean;
  category: 'Enterprise' | 'Government';
  summary: string;
  projects: ExperienceProject[];
}

export interface VentureVertical {
  number: string;
  title: string;
  description: string;
}

export interface EntrepreneurialVenture {
  id: string;
  name: string;
  tagline: string;
  role: string;
  period: string;
  location: string;
  story: string;
  verticals: VentureVertical[];
  systems: ExperienceProject[];
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: 'Open Source';
  summary: string;
  highlights: string[];
  tech: string[];
  blogSlug?: string;
  blogLabel?: string;
  externalUrl?: string;
  externalLabel?: string;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  label: string;
  group: 'ai' | 'rag' | 'backend' | 'security' | 'frontend';
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export const PROFILE = {
  name: 'Aman Prasad',
  headline: 'Forward-Deployed Backend & AI Solutions Engineer',
  location: 'Gurugram, Haryana, India',
  email: 'amanprasad5455@gmail.com',
  phone: '+91 88407 09472',
  linkedin: 'https://linkedin.com/in/amanprasad',
  github: 'https://github.com/amanprasadoo7',
  resumePdf: '/Aman_Prasad_Resume.pdf',
  avatar: '/images/aman.jpg',
  summary:
    'Forward-deployed backend and AI solutions engineer with 5 years of experience translating ambiguous customer, operational, and regulatory requirements into production software—delivering end-to-end from discovery and data modeling to multi-system integrations and AI guardrails.',
  metrics: [
    { value: '5+', label: 'Years Production Engineering' },
    { value: '38K+', label: 'Deterministic RAG Chunks' },
    { value: '6', label: 'Parallel Growth Agents (MCP)' },
    { value: '6', label: 'Venture Verticals Built' },
  ],
};

export const ENTREPRENEURIAL_VENTURE: EntrepreneurialVenture = {
  id: 'tradeaura',
  name: 'Trade Aura',
  tagline: 'AI-First Financial Education, Asset Management & Digital Services Venture',
  role: 'Founding Engineer / Forward-Deployed AI Engineer',
  period: 'May 2026 – Dec 2026',
  location: 'Lucknow, India',
  story:
    'Joined Trade Aura Institute as Founding Engineer / Forward-Deployed AI Engineer to build an AI-first financial education and digital services platform from the ground up—owning technical discovery, architecture, 37-table CRM automation, bilingual AI tutoring products, edge OCR, and full-cycle growth engineering while leading a 4-developer engineering team.',
  verticals: [
    {
      number: '01',
      title: 'Stock, Forex & Crypto Training',
      description: 'Structured cohorts and practical mentorship across equities, forex, and digital asset markets.',
    },
    {
      number: '02',
      title: 'Asset Management',
      description: 'Research-driven portfolio strategies and disciplined risk-management frameworks.',
    },
    {
      number: '03',
      title: 'AI-First Approach',
      description: 'Embedding LLM guardrails, edge inference, and workflow automation into every internal and client operation.',
    },
    {
      number: '04',
      title: 'AI Products for Learning',
      description: 'Interactive bilingual AI tutoring, exam prep, flashcards, market replay, and trading dojo tools.',
    },
    {
      number: '05',
      title: 'AI, IT & SEO Services',
      description: 'End-to-end web engineering, custom AI integrations, technical SEO, and AI-search (GEO) readiness.',
    },
    {
      number: '06',
      title: 'Marketing Services',
      description: 'Performance funnels, CRM attribution, automated WhatsApp follow-ups, and conversion optimization.',
    },
  ],
  systems: [
    {
      id: 'taura-platform',
      name: 'tradeaurainstitute.com — Flagship Platform, Admissions & 3D WebGL Experience',
      subtitle: 'Next.js 14 · Postgres · Vercel Blob · Three.js / R3F',
      badge: 'Web & 3D Experience',
      liveUrl: 'https://tradeaurainstitute.com',
      highlights: [
        'Built the flagship marketing and admissions platform with Next.js 14 (App Router), TypeScript, PostgreSQL (37+ CRM tables), and direct browser-to-Vercel-Blob presigned uploads.',
        'Engineered a 3-role RBAC /admin operations panel protected by Edge Web Crypto session verification, private blob streaming, and before/after JSON audit logging.',
        'Shipped an interactive /experience 3D WebGL scroll journey (Three.js, React Three Fiber, Drei, Postprocessing, GSAP ScrollTrigger) with GPU-tiered quality budgets, plus a dynamic festive campaign & gamification engine.',
      ],
      tech: ['Next.js 14', 'TypeScript', 'PostgreSQL', 'Vercel Blob', 'Three.js', 'R3F', 'GSAP'],
    },
    {
      id: 'taura-tutor',
      name: 'taura.fyi — Bilingual AI Trading Tutor, Quant Labs & Practice Suite',
      subtitle: 'Next.js 15 · Neon Postgres · Vercel AI SDK · SEBI/FEMA Guardrails',
      badge: 'AI Learning Product',
      liveUrl: 'https://taura.fyi',
      highlights: [
        'Built a bilingual (en/hinglish) AI trading tutor and learning suite (Taura Academy, Chart Dojo, NISM/NCFM Mock Exams, SM-2 Flashcards, Bar Replay with risk-gate enforcement, and an AI-audited Trading Journal) on Next.js 15, React 19, Neon PostgreSQL (12 migrations), and Vercel AI SDK.',
        'Implemented a quota-aware multi-provider fallback router across Groq, Gemini, OpenRouter, and Ollama with Postgres-backed RPM/RPD/TPM cooldowns and per-student daily caps.',
        'Engineered a multi-layer SEBI/FEMA compliance fence (deterministic normalization, T1 LLM classification, streaming output scanning, and pedagogical reframing) alongside deterministic Quant Labs (Black-Scholes Options Lab, Indian statutory Risk Lab, Forex Position Sizing), an IPO allotment Hub, and Forex Pulse.',
      ],
      tech: ['Next.js 15', 'React 19', 'Neon Postgres', 'Vercel AI SDK', 'Gemini', 'Groq', 'GitHub Actions'],
    },
    {
      id: 'taura-growth',
      name: 'Autonomous Multi-Agent SEO, GEO & CRO Pipeline',
      subtitle: 'Published Engineering Case Study',
      badge: 'Published Article',
      blogSlug: 'autonomous-multi-agent-seo-geo-cro',
      blogLabel: 'Read Architecture Case Study',
      highlights: [
        'Designed a 3-phase Python asyncio orchestrator coordinating 6 parallel research agents (Technical SEO & GEO, Traffic & Attribution, Keyword Strategy, CRO & Funnel, Competitor Research, AI Search & Indexing).',
        'Connected Semrush MCP, Cloudflare MCP, Website Analytics MCP, GSC/GA4 snapshots, and PostgreSQL CRM with strict data minimization and structured output contracts.',
        'Enforced human-in-the-loop draft-only publishing gates, llms.txt / llms-full.txt, Markdown content negotiation, IndexNow, and Sprint #1 telemetry diagnostics.',
      ],
      tech: ['Python', 'MCP', 'PostgreSQL', 'Semrush MCP', 'Cloudflare MCP', 'IndexNow'],
    },
    {
      id: 'taura-ocr',
      name: 'Edge Document OCR, Interactive Scan Studio & CRM Ops Automation',
      subtitle: 'Web Worker · PP-OCRv6 · ONNX Runtime WebGPU/WASM · OpenCV.js · pdf-lib',
      badge: 'Edge AI & Ops',
      liveUrl:
        'https://trader-aura-git-feature-edge-ocr-263275-amanprasadoo7s-projects.vercel.app/edge-ocr',
      liveLabel: 'Try Live EdgeOCR',
      blogSlug: 'edge-document-ocr-web-workers',
      blogLabel: 'Read Edge OCR Deep Dive',
      highlights: [
        'Engineered a zero-server Web Worker OCR pipeline (PP-OCRv6 Tiny/Small via ONNX Runtime WebGPU & WASM SIMD, OpenCV.js, PDF.js) with adaptive edge-device profiling, 1-pass orientation fast-path, and Cache API persistence—digitizing student admission forms directly into CRM drafts.',
        'Shipped a public standalone EdgeOCR Lab (/edge-ocr & /edge-ocr/how-it-works) featuring OS-aware dark mode, plain-language UX with tooltips, lazy-loaded 135 kB initial JS, <5 ms custom JSON schema extraction, local PII redaction (Safe PNG), and real messy benchmark samples.',
        'Built an interactive Human-in-the-Loop canvas (Click to Fix, Draw Missing Field with zoomed micro-OCR re-scan, Link Label → Value) alongside a Clean Scan Studio (4-corner OpenCV perspective crop, Magic Color / Gray / B&W filters, and pure-browser multi-page PDF export via pdf-lib).',
        'Integrated lead-funnel webhooks (UTM/fbclid attribution), sanitized Google Sheets sync, WhatsApp follow-up workflows, EMI/finance tracking, automated PDF receipt generation (pdfkit), and RBAC.',
      ],
      tech: [
        'PP-OCRv6',
        'ONNX Runtime Web',
        'WebGPU / WASM',
        'OpenCV.js',
        'PDF.js',
        'pdf-lib',
        'Web Workers',
        'pdfkit',
      ],
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'augurs',
    company: 'Augurs Technologies',
    location: 'Lucknow, India',
    role: 'Senior Software Engineer – Python',
    period: 'Dec 2023 – May 2026',
    category: 'Enterprise',
    summary:
      'Led a 4-developer engineering team and mentored 5–7 AI interns while architecting and shipping multi-tenant enterprise platforms, permission-aware RAG systems, real-time conversational voice/text AI assistants, and PII security guardrails.',
    projects: [
      {
        id: 'illizeo',
        name: 'Illizeo (HRMS) & IllizeoAgent (Permission-Aware RAG)',
        subtitle: 'Enterprise Multi-Tenant Platform',
        badge: 'Flagship System',
        liveUrl: 'https://illizeo.com/en/home/',
        blogSlug: 'illizeo-agent-permission-aware-rag',
        blogLabel: 'Read RAG Architecture Post',
        highlights: [
          'Architected Illizeo, a multi-tenant HRMS with localized payroll, OAuth/SSO, RBAC, and self-service migration workflows.',
          'Built IllizeoAgent enforcing deny-by-default document-level RBAC before retrieval so unauthorized text never reaches the LLM.',
          'Integrated PostgreSQL, Qdrant, S3, and Redis with content hashing and idempotent re-ingestion; validated on a ~4M-word, 2,500-document corpus producing 38K deterministic chunks.',
          'Implemented BGE-M3 dense + sparse hybrid retrieval, RRF fusion, Qdrant RBAC pre-filtering, crossencoder reranking, parent-section expansion, and a LangGraph agent with query rewriting, multi-hop decomposition, citation verification, and abstention.',
          'Established evaluation & security gates: recall@10, faithfulness, citation validity, RBAC-leak, and prompt-injection tests.',
        ],
        tech: ['Python', 'FastAPI', 'LangGraph', 'Qdrant', 'PostgreSQL', 'Redis', 'S3', 'BGE-M3', 'Docker'],
      },
      {
        id: 'nele-ai',
        name: 'NeleAI: Real-Time Conversational Insurance Assistant',
        subtitle: 'WebSockets & Hybrid RAG',
        badge: 'Real-Time AI',
        liveUrl: 'https://www.nele.ai/en',
        highlights: [
          'Built and shipped a real-time conversational insurance assistant using FastAPI, WebSockets, LLM tool-calling, and async workflows for appointment scheduling.',
          'Designed structure-aware recursive chunking (600–900 tokens, 80–120 overlap), dense + BM25 hybrid retrieval, metadata filtering, and reranking.',
          'Built a RAG evaluation suite measuring Recall@5, nDCG@10, answer correctness, and faithfulness; reduced latency via token streaming, response caching, and lightweight model routing.',
        ],
        tech: ['Python', 'FastAPI', 'WebSockets', 'BM25', 'RAGAS', 'Tool Calling'],
      },
      {
        id: 'speech-interview',
        name: 'Speech-to-Speech AI Interview & ShafcoLink Platforms',
        subtitle: 'Voice Streaming & Analytics',
        badge: 'Voice & Data',
        highlights: [
          'Built a speech-to-speech interview platform using Whisper STT, LLM reasoning, and Edge TTS over WebSockets for low-latency audio streaming.',
          'Delivered ShafcoLink, a sales-insights platform transforming CSV inventory exports into queryable dashboards.',
        ],
        tech: ['Whisper STT', 'Edge TTS', 'WebSockets', 'FastAPI', 'CSV Pipelines'],
      },
      {
        id: 'cross-project-sec',
        name: 'Cross-Project PII Redaction & Docker Standardization',
        subtitle: 'Security & Infrastructure',
        badge: 'Governance',
        highlights: [
          'Implemented Microsoft Presidio PII detection and redaction across GenAI request paths (names, emails, phones, locations, dates, financial IDs, IPs) prior to model inference.',
          'Standardized Dockerized services using multi-stage builds, slim runtime images, dependency isolation, and layer optimization.',
        ],
        tech: ['Microsoft Presidio', 'Docker', 'Multi-Stage Builds', 'PII Redaction'],
      },
      {
        id: 'augurs-leadership-mentorship',
        name: 'Engineering Team Leadership & AI Intern Mentorship',
        subtitle: '4-Developer Team · 5–7 AI Interns',
        badge: 'Leadership & Teaching',
        highlights: [
          'Led a 4-developer engineering team across system architecture, code reviews, sprint planning, and production delivery.',
          'Trained and mentored 5–7 AI interns on AI fundamentals, RAG techniques, AI-assisted workflows, Git, machine learning concepts, and software engineering best practices.',
        ],
        tech: ['Team Leadership', 'AI Fundamentals', 'RAG Techniques', 'AI-Assisted Workflows', 'Git', 'ML', 'Mentorship'],
      },
      {
        id: 'kaushal-disha-recognition',
        name: 'Kaushal Disha Portal (Govt. of UP) — Ministerial Recognition',
        subtitle: 'Content & Training Video Creation Team · Social Impact',
        badge: 'GovTech Recognition',
        liveUrl: 'https://www.linkedin.com/posts/amanprasad_activity-7417903524254126081-CoQb',
        liveLabel: 'View LinkedIn Post',
        highlights: [
          'Honored as part of the Augurs Technologies team receiving a Letter of Appreciation from the Hon\'ble Minister of Skill Development and Entrepreneurship (Govt. of India) for impactful rural youth training, skill development, and placement.',
          'Contributed to the Content and Training Video Creation Team delivering structured training modules now live on the Kaushal Disha Portal (Government of Uttar Pradesh).',
        ],
        tech: ['Kaushal Disha Portal', 'Skill Development', 'Technical Training', 'GovTech'],
      },
    ],
  },
  {
    id: 'kellton',
    company: 'Kellton Tech Solutions Ltd.',
    location: 'Gurugram, India',
    role: 'Software Engineer',
    period: 'Mar 2021 – Dec 2022',
    category: 'Government',
    summary:
      'Delivered a full-stack government-sector HRMS for the Food Corporation of India with relational data modeling, RBAC, and external REST API integrations.',
    projects: [
      {
        id: 'fci-hrms',
        name: 'Food Corporation of India (FCI) HRMS',
        subtitle: 'Government-Sector Deployment',
        badge: 'Full-Stack',
        liveUrl: 'https://www.hrmsfci.in/',
        highlights: [
          'Delivered a government-sector HRMS for the Food Corporation of India using React, Redux, MySQL, and server-side workflows, owning schema design, business logic, and responsive UI.',
          'Modeled relational schemas with RBAC and integrated third-party REST APIs with secure request handling, validation, and error management for sensitive organizational data.',
        ],
        tech: ['React', 'Redux', 'MySQL', 'REST APIs', 'RBAC', 'Laravel', 'PHP'],
      },
    ],
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'local-ai-gateway',
    title: 'Local AI Gateway (Backend + Next.js Frontend)',
    category: 'Open Source',
    featured: true,
    blogSlug: 'local-ai-gateway-semantic-routing',
    blogLabel: 'Read Engineering Notes',
    summary:
      'OpenAI-compatible local inference gateway for Ollama with two-phase semantic routing, automatic LRU GPU VRAM eviction, MongoDB session persistence, and a Next.js 14 streaming UI.',
    highlights: [
      'Backend (Python/FastAPI): Two-phase routing via nomic-embed-text cosine similarity (dynamic 0.45–0.68 threshold) and qwen3.5:4b constrained JSON classifier fallback, plus vision routing to qwen3-vl:2b.',
      'Hardware & State: Real-time GPU VRAM tracker with LRU model eviction, server-side PDF-to-image conversion, <think> reasoning block separation, and MongoDB conversation persistence.',
      'Frontend (Next.js 14 + TypeScript): Tailwind, shadcn/ui, Radix UI, Framer Motion, SSE token streaming, semantic routing badges, live VRAM sidebar, and Docker support.',
    ],
    tech: ['Python', 'FastAPI', 'Ollama', 'MongoDB', 'Next.js 14', 'TypeScript', 'Framer Motion', 'shadcn/ui', 'Docker'],
  },
  {
    id: 'aman-llm',
    title: 'aman-llm: Multi-Provider AI CLI',
    category: 'Open Source',
    externalUrl: 'https://pypi.org/project/aman-llm/',
    externalLabel: 'View on PyPI',
    summary:
      'Published Python CLI assistant on PyPI for AI-assisted file editing, shell command execution, and agent-based task delegation with live markdown streaming.',
    highlights: [
      'Engineered a custom multi-provider LLM abstraction layer (Gemini, Ollama) without heavy third-party wrapper dependencies.',
      'Supports real-time streaming markdown output, safe file diffs, and delegated sub-tasks.',
    ],
    tech: ['Python', 'PyPI', 'Gemini', 'Ollama', 'CLI', 'Streaming'],
  },
  {
    id: 'nihongo-dojo',
    title: 'Nihongo Dojo: Speaking-First Japanese Learning App',
    category: 'Open Source',
    featured: true,
    externalUrl: 'https://github.com/amanprasadoo7/nihongo-dojo',
    externalLabel: 'View on GitHub',
    summary:
      'Full-stack Japanese speaking tutor (Zero → JLPT N3/N2 Business Japanese) with shadowing drills, push-to-talk WebSocket roleplay, pitch-accent contours, and FSRS-7 spaced repetition.',
    highlights: [
      'Pipeline: Push-to-talk WebSocket audio → kotoba-whisper-v2.0-faster STT → Gemini/Groq structured JSON grammar diff → local VOICEVOX TTS voice reply (0.8x/1.0x/1.15x).',
      'Linguistics & SRS: fugashi/UniDic Furigana and pitch-accent contour rendering, plus one-click phrase mining synced to SQLite (aiosqlite) and FSRS-7 (ts-fsrs v6).',
      'Full-Stack & Docker: Next.js 15, React 19, TypeScript, FastAPI, and Docker Compose (GPU/CPU VOICEVOX Engine container) with 12 seeded Stage 0–1 scenarios.',
    ],
    tech: ['Next.js 15', 'TypeScript', 'FastAPI', 'Whisper STT', 'VOICEVOX TTS', 'fugashi', 'FSRS-7', 'Docker'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'genai',
    label: 'GenAI & Agentic Systems',
    group: 'ai',
    skills: [
      'LangChain',
      'LangGraph',
      'Vercel AI SDK',
      'Model Context Protocol (MCP)',
      'Multi-Step Tool Calling',
      'Gemini / Groq / Ollama',
      'Prompt Versioning',
      'LLM-as-a-Judge',
      'RAGAS Evaluation',
    ],
  },
  {
    id: 'rag',
    label: 'RAG, Retrieval & Speech',
    group: 'rag',
    skills: [
      'Hybrid Retrieval (Dense + BM25)',
      'RRF Fusion & Reranking',
      'BGE-M3',
      'Sentence-Transformers',
      'Structure-Aware Chunking',
      'Whisper STT',
      'Edge TTS',
      'WebSocket Audio Streaming',
    ],
  },
  {
    id: 'backend',
    label: 'Backend, APIs & Databases',
    group: 'backend',
    skills: [
      'Python',
      'TypeScript',
      'FastAPI',
      'Next.js API Routes',
      'Node.js',
      'PostgreSQL (Neon)',
      'Qdrant / Milvus / ChromaDB',
      'Neo4j (Cypher)',
      'Redis',
      'MySQL / MongoDB / DuckDB',
      'S3 / MinIO',
      'Django / Laravel',
    ],
  },
  {
    id: 'security',
    label: 'Security, Governance & Edge AI',
    group: 'security',
    skills: [
      'Deny-by-Default RBAC',
      'Microsoft Presidio (PII)',
      'OAuth / SSO',
      'SEBI/FEMA Guardrails',
      'PaddleOCR (PP-OCRv6)',
      'ONNX Runtime Web (WebGPU/WASM)',
      'OpenCV.js, PDF.js & pdf-lib',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Infrastructure',
    group: 'frontend',
    skills: [
      'React / Next.js',
      'Tailwind CSS',
      'Three.js & GSAP',
      'Docker (Multi-Stage)',
      'CI/CD & Git',
      'Fly.io & Vercel',
      'Technical SEO & GEO (llms.txt)',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Technology (M.Tech), Computer Science – AI & ML Specialization',
    institution: 'University of Petroleum and Energy Studies',
    location: 'Dehradun, India',
    period: '2019 – 2021',
  },
  {
    degree: 'Bachelor of Technology (B.Tech), Computer Science',
    institution: 'MIT University of Meghalaya',
    location: 'Shillong, India',
    period: '2015 – 2019',
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    id: 'kaushal-disha-ministerial-recognition',
    title: 'Letter of Appreciation — Ministry of Skill Development & Entrepreneurship',
    issuer: 'Hon\'ble Minister of Skill Development & Entrepreneurship, Govt. of India',
    organization: 'Augurs Technologies · Content & Training Video Creation Team',
    date: 'Jan 2026',
    summary:
      'Recognized for impactful contribution as a Project Implementation Agency in training, skill development, and placement of rural youth—with training modules published on the Government of Uttar Pradesh\'s Kaushal Disha Portal.',
    highlights: [
      'Named in the Content and Training Video Creation Team for transforming technical knowledge into accessible learning experiences.',
      'Training content and video modules deployed on the Kaushal Disha Portal (Govt. of UP) to help youth build sustainable careers.',
    ],
    linkUrl: 'https://www.linkedin.com/posts/amanprasad_activity-7417903524254126081-CoQb',
    linkLabel: 'View LinkedIn Milestone',
    tags: ['Kaushal Disha Portal', 'Govt. of UP', 'Skill India', 'Technical Training', 'Social Impact'],
  },
];
