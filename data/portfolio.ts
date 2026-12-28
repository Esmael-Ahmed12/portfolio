export interface SocialLink {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  handle: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  tag: string;
  note: string;
}

export interface ArchitectureTier {
  tierLabel: string;
  nodes: ArchitectureNode[];
  connectorLabel?: string;
}

export interface ProductionSystem {
  id: string;
  index: string;
  name: string;
  domain: string;
  url: string;
  role: string;
  category: string;
  status: string;
  summary: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  overview: string;
  partnership?: {
    title: string;
    items: {
      label: string;
      highlight?: string;
      detail: string;
    }[];
  };
  challenges: { title: string; detail: string }[];
  impact: string[];
  architecture: {
    caption: string;
    tiers: ArchitectureTier[];
  };
}

export interface CertificationTrack {
  code: string;
  title: string;
  provider: string;
  focus: string;
}

export interface StackGroup {
  id: string;
  index: string;
  domain: string;
  description: string;
  items: string[];
}

export interface PublicArtifact {
  name: string;
  kind: string;
  description: string;
  url: string;
}

export type PublicationCategory =
  | "All"
  | "AI & NLP"
  | "Biomedical & Health"
  | "Food & Agri-AI"
  | "EdTech & Systems";

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  venueShort: string;
  year: string;
  status?: string;
  citations?: number;
  featured?: boolean;
  category: Exclude<PublicationCategory, "All">;
  bibtex: string;
}

export const PROFILE = {
  name: "Esmael Ahmed Abdu",
  shortName: "Esmael Ahmed",
  monogram: "EA",
  title: "Full-Stack Software Engineer · AI & ML Researcher · Head of App Factory Academy",
  headline: "Engineering production systems and advancing low-resource AI.",
  availability: "Open to Senior Full-Stack Engineering, AI/NLP Research & Consulting",
  bio: "Lecturer in Information Systems at Kombolcha Institute of Technology (KIoT), Wollo University, Ethiopia. I architect and deploy production web and mobile platforms while leading App Factory Academy—originally launched by Wollo University with Tulane University and Microsoft 4Afrika, and now powered by strategic partner DEMERA.",
  affiliation:
    "Lecturer, Department of Information Systems, College of Informatics, Kombolcha Institute of Technology (KIoT), Wollo University, Ethiopia.",
  location: "Kombolcha, Ethiopia",
  email: "esmael.ahmed@wu.edu.et",
  portfolioUrl: "https://esmaelahmed.appfactoryacademy.edu.et",
  cvUrl:
    "https://github.com/Esmael-Ahmed12/cv/releases/latest/download/Esmael_Ahmed_Abdu_CV.pdf",
};

export const NAV_ITEMS = [
  { id: "systems", label: "Systems", href: "#systems" },
  { id: "research", label: "Research", href: "#research" },
  { id: "leadership", label: "Leadership", href: "#leadership" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    shortLabel: "GH",
    href: "https://github.com/Esmael-Ahmed12",
    handle: "@Esmael-Ahmed12",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    shortLabel: "IN",
    href: "https://www.linkedin.com/in/esmael-ahmed-3725bb118/",
    handle: "in/esmael-ahmed-3725bb118",
  },
  {
    id: "scholar",
    label: "Google Scholar",
    shortLabel: "GS",
    href: "https://scholar.google.com/citations?user=vFmi7GYAAAAJ&hl=en&oi=ao",
    handle: "526+ citations",
  },
  {
    id: "orcid",
    label: "ORCID",
    shortLabel: "ID",
    href: "https://orcid.org/0000-0001-8144-1315",
    handle: "0000-0001-8144-1315",
  },
  {
    id: "researchgate",
    label: "ResearchGate",
    shortLabel: "RG",
    href: "https://www.researchgate.net/profile/Esmael-Abdu-3?ev=hdr_xprf",
    handle: "Esmael-Abdu-3",
  },
];

export const HERO_METRICS = [
  { value: "4", label: "Live Production Systems", detail: "Web & Mobile" },
  { value: "52+", label: "Active Trainees", detail: "App Factory Academy" },
  { value: "526+", label: "Scholar Citations", detail: "h-index 5 · i10 5" },
  { value: "71+", label: "Verified Peer Reviews", detail: "10 Intl. Journals" },
];

export const PRODUCTION_SYSTEMS: ProductionSystem[] = [
  {
    id: "app-factory-academy",
    index: "01",
    name: "App Factory Academy",
    domain: "appfactoryacademy.edu.et",
    url: "https://appfactoryacademy.edu.et/",
    role: "Head & Lead Architect",
    category: "Institutional Portal & Ecosystem",
    status: "Production",
    summary:
      "Official portal and Android ecosystem for Wollo University's intensive six-month technical residency—originally launched with Tulane University and Microsoft 4Afrika, and now powered by DEMERA to bridge Ethiopian CS graduates with global cloud and AI careers.",
    stack: ["React", "Node.js", "Android", "cPanel"],
    metrics: [
      { label: "Trainees", value: "52+ active" },
      { label: "Tracks", value: "4 cert paths" },
    ],
    overview:
      "App Factory Academy is Wollo University's intensive six-month technical residency designed to bridge Ethiopian computer science graduates with global cloud and AI careers. As Head and Lead Architect, I led both the institutional web portal and its supporting Android ecosystem to centralize cohort coordination, certification pathways, and program communications.",
    partnership: {
      title: "Institutional & Strategic Partnership",
      items: [
        {
          label: "Origin",
          detail:
            "Launched by Wollo University in partnership with Tulane University and Microsoft 4Afrika.",
        },
        {
          label: "Powered By",
          highlight: "DEMERA",
          detail:
            "(Digital Enlightenment for Modern Ethiopian Reforms and Aspirations)—a nonprofit organization dedicated to advancing digital education and empowering Ethiopian youth through technology-driven learning initiatives and strategic global partnerships.",
        },
        {
          label: "Program Model",
          detail:
            "Intensive six-month technical residency coordinating 52+ active trainees across AI, Cloud, DevOps, and Security certification tracks (AI-200, AZ-400, AZ-104, AWS SAA-C03).",
        },
      ],
    },
    challenges: [
      {
        title: "Multi-Track Cohort Coordination",
        detail:
          "Structured program resources, schedules, and cohort milestones across four distinct certification tracks (AI-200, AZ-400, AZ-104, AWS SAA-C03) without fragmented spreadsheets or manual notices.",
      },
      {
        title: "Resilient University-Grade Hosting",
        detail:
          "Engineered lightweight production bundles and predictable Node.js services tuned for institutional cPanel hosting with reliable uptime over variable campus bandwidth.",
      },
      {
        title: "Cross-Platform Accessibility",
        detail:
          "Paired the responsive React web portal with an Android companion surface so trainees can access academy updates and learning resources directly from mobile devices.",
      },
    ],
    impact: [
      "Serves as the single digital front door for Wollo University's Tulane & Microsoft 4Afrika partnership hub.",
      "Actively coordinates 52+ trainees pursuing industry-recognized AI, Cloud, DevOps, and Security certifications.",
      "Hosts linked sub-platforms across the academy subdomain ecosystem, including campus workflow tooling.",
    ],
    architecture: {
      caption: "Web Portal & Android APK → REST API → Track & Trainee Engine",
      tiers: [
        {
          tierLabel: "Client Layer",
          connectorLabel: "HTTPS / JSON",
          nodes: [
            {
              id: "af-web",
              label: "Web Portal",
              sublabel: "React institutional UI",
              tag: "SPA",
              note: "Code-split React bundles keep initial payloads lean for variable university campus bandwidth.",
            },
            {
              id: "af-android",
              label: "Android APK",
              sublabel: "Trainee mobile client",
              tag: "APK",
              note: "Companion Android build surfaces cohort notices and track resources directly on mobile devices.",
            },
          ],
        },
        {
          tierLabel: "API Layer",
          connectorLabel: "Normalized cohort contracts",
          nodes: [
            {
              id: "af-rest",
              label: "REST API",
              sublabel: "Node.js service layer",
              tag: "REST",
              note: "Shared REST endpoints serve both web and Android clients from a single versioned payload contract.",
            },
            {
              id: "af-edge",
              label: "cPanel Edge",
              sublabel: "TLS & subdomain proxy",
              tag: "Infra",
              note: "Isolated subdomain routing cleanly hosts the portal alongside linked KIoT operational apps.",
            },
          ],
        },
        {
          tierLabel: "Core Engine",
          nodes: [
            {
              id: "af-engine",
              label: "Track & Trainee Engine",
              sublabel: "52+ active trainees",
              tag: "52+",
              note: "Centralizes enrollment state, cohort milestones, and readiness across all 52+ active trainees.",
            },
            {
              id: "af-tracks",
              label: "Certification Tracks",
              sublabel: "AI-200 · AZ · AWS",
              tag: "4×",
              note: "Maps curriculum links and exam targets cleanly across AI-200, AZ-400, AZ-104, and AWS SAA-C03.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "ethiolight-lms",
    index: "02",
    name: "EthioLight LMS",
    domain: "ethiolightacademy.net",
    url: "https://ethiolightacademy.net/",
    role: "Full-Stack Engineer",
    category: "Commercial EdTech & Payments",
    status: "Production",
    summary:
      "Custom e-learning platform featuring email/OTP authentication, Chapa payment gating, and automated Moodle middleware enrollment.",
    stack: ["Next.js", "React", "Node.js", "MySQL", "Chapa API", "Moodle Middleware"],
    metrics: [
      { label: "Auth", value: "Email + OTP" },
      { label: "Payments", value: "Chapa Webhooks" },
    ],
    overview:
      "EthioLight LMS bridges a modern Next.js commercial storefront and learner onboarding experience with a Moodle learning backend. I engineered the full-stack architecture covering identity verification, local Ethiopian digital payment processing via Chapa, webhook-verified entitlement gating, and automated Moodle account and course provisioning.",
    challenges: [
      {
        title: "Payment-Gated Access Integrity",
        detail:
          "Built server-side verification and webhook reconciliation with Chapa so course entitlements only unlock after cryptographically confirmed payment settlement—preventing client-side bypass or duplicate charges.",
      },
      {
        title: "Zero-Touch Moodle Provisioning",
        detail:
          "Implemented custom Moodle middleware that maps verified learners into MySQL records and automatically creates/enrolls accounts in target LMS courses with idempotent retry handling.",
      },
      {
        title: "Low-Friction Email & OTP Onboarding",
        detail:
          "Replaced complex registration barriers with verified email and one-time passcode flows tailored for mobile-first students across Ethiopia.",
      },
    ],
    impact: [
      "Eliminated manual spreadsheet reconciliation and admin-driven Moodle enrollment bottlenecks.",
      "Unified checkout, OTP identity verification, and course activation into one automated pipeline.",
      "Delivers fast, responsive course discovery through a Next.js App Router frontend backed by MySQL.",
    ],
    architecture: {
      caption: "Next.js Client → Auth/OTP & Chapa Webhook → Node.js Middleware → Moodle & MySQL",
      tiers: [
        {
          tierLabel: "Client & Auth",
          connectorLabel: "Verified session token",
          nodes: [
            {
              id: "el-next",
              label: "Next.js Client",
              sublabel: "Course catalog & checkout",
              tag: "SSR",
              note: "App Router storefront delivers SEO-ready course discovery with fast hydration on mobile networks.",
            },
            {
              id: "el-otp",
              label: "Auth / OTP Service",
              sublabel: "Email verification flow",
              tag: "OTP",
              note: "Short-lived email OTP tokens verify learner identity before checkout without password-reset friction.",
            },
          ],
        },
        {
          tierLabel: "Payment & Sync",
          connectorLabel: "Idempotent enrollment job",
          nodes: [
            {
              id: "el-chapa",
              label: "Chapa Webhook",
              sublabel: "Signed payment callback",
              tag: "Pay",
              note: "Event-driven webhook verification prevents duplicate course enrollments and client-side bypasses.",
            },
            {
              id: "el-middleware",
              label: "Node.js Middleware",
              sublabel: "Entitlement & sync layer",
              tag: "API",
              note: "Decouples payment settlement from Moodle provisioning with retry-safe, idempotent transaction logs.",
            },
          ],
        },
        {
          tierLabel: "LMS & Storage",
          nodes: [
            {
              id: "el-moodle",
              label: "Moodle API",
              sublabel: "Auto-account & enrollment",
              tag: "LMS",
              note: "Automatically creates learner accounts and binds paid enrollments to target Moodle course IDs.",
            },
            {
              id: "el-mysql",
              label: "MySQL Database",
              sublabel: "Users, orders & audits",
              tag: "SQL",
              note: "Normalized relational schema preserves an immutable audit trail across OTP events and Chapa receipts.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "kiot-feedback",
    index: "03",
    name: "KIoT Feedback & Digital Workflow",
    domain: "kiotfeedback.appfactoryacademy.edu.et",
    url: "https://kiotfeedback.appfactoryacademy.edu.et/",
    role: "Full-Stack Engineer",
    category: "University Operations Engine",
    status: "Production",
    summary:
      "University-wide digital clearance and administrative feedback workflow engine deployed for campus operations at KIoT.",
    stack: ["React", "TypeScript", "Node.js", "Phusion Passenger"],
    metrics: [
      { label: "Scope", value: "Campus-wide" },
      { label: "Runtime", value: "Passenger" },
    ],
    overview:
      "Built to digitize paper-heavy administrative feedback and clearance processes across Kombolcha Institute of Technology (Wollo University), this full-stack TypeScript workflow engine provides structured submissions, transparent routing, and traceable resolution states for university offices.",
    challenges: [
      {
        title: "Digitizing Multi-Office Clearances",
        detail:
          "Modeled real institutional approval rules and status transitions so requests move cleanly between stakeholders with clear accountability and auditability.",
      },
      {
        title: "Type-Safe End-to-End Contracts",
        detail:
          "Adopted TypeScript across the React frontend and Node.js backend to prevent form-schema drift and streamline iteration with administrative feedback.",
      },
      {
        title: "Shared-Hosting Node.js Operations",
        detail:
          "Configured reliable process lifecycle management, static asset routing, and zero-drama deployments using Phusion Passenger in the university's existing infrastructure.",
      },
    ],
    impact: [
      "Replaces slow, paper-based feedback and clearance routing with structured digital records.",
      "Deployed directly on the App Factory Academy institutional subdomain infrastructure.",
      "Improves operational visibility for administrative reviews and campus service quality.",
    ],
    architecture: {
      caption: "React + TS Client → Node.js Engine & Passenger → Records & Audit Trail",
      tiers: [
        {
          tierLabel: "Client Layer",
          connectorLabel: "Typed REST payloads",
          nodes: [
            {
              id: "kf-ui",
              label: "React + TS Client",
              sublabel: "Forms & status tracker",
              tag: "TS",
              note: "Shared TypeScript interfaces keep student submission schemas tightly aligned with backend validation.",
            },
            {
              id: "kf-admin",
              label: "Office Console",
              sublabel: "Review & clearance queues",
              tag: "Role",
              note: "Role-scoped queues let each administrative unit review, approve, or return requests with context.",
            },
          ],
        },
        {
          tierLabel: "API / Runtime",
          connectorLabel: "State machine guards",
          nodes: [
            {
              id: "kf-node",
              label: "Node.js Engine",
              sublabel: "Workflow & validation",
              tag: "API",
              note: "Deterministic transition rules enforce valid clearance ordering so approvals cannot skip required offices.",
            },
            {
              id: "kf-pass",
              label: "Phusion Passenger",
              sublabel: "Process & HTTP gateway",
              tag: "Ops",
              note: "Manages automatic worker restarts and reverse proxying inside KIoT's existing cPanel environment.",
            },
          ],
        },
        {
          tierLabel: "Workflow State",
          nodes: [
            {
              id: "kf-store",
              label: "Submission Store",
              sublabel: "Structured records",
              tag: "DB",
              note: "Indexed request records enable fast status lookups across cohorts without scanning paper folders.",
            },
            {
              id: "kf-audit",
              label: "Clearance Trail",
              sublabel: "Routing & decisions",
              tag: "Audit",
              note: "Append-only timestamps capture every office action for transparent institutional reporting.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "sevenstar-enterprise",
    index: "04",
    name: "Seven Star Enterprise Platform",
    domain: "sevenstargeneraltrading.com",
    url: "https://sevenstargeneraltrading.com/",
    role: "Full-Stack Developer",
    category: "Commercial Enterprise Web",
    status: "Production",
    summary:
      "Commercial enterprise web platform engineered for 7 Star General Trading PLC with responsive architecture and managed cPanel deployment.",
    stack: ["Responsive Web", "TypeScript", "cPanel"],
    metrics: [
      { label: "Client", value: "7 Star PLC" },
      { label: "Delivery", value: "Production" },
    ],
    overview:
      "A bespoke commercial web presence engineered for 7 Star General Trading PLC, translating business lines, corporate credibility, and inquiry pathways into a fast, mobile-responsive enterprise platform deployed on managed cPanel infrastructure.",
    challenges: [
      {
        title: "Enterprise Information Architecture",
        detail:
          "Organized commercial trading divisions, corporate profile details, and customer contact journeys into a clear, scannable layout suited for B2B partners and procurement teams.",
      },
      {
        title: "Cross-Device Performance & SEO",
        detail:
          "Prioritized semantic markup, lightweight assets, and responsive breakpoints so pages render swiftly across desktop monitors and lower-bandwidth mobile networks.",
      },
      {
        title: "Turnkey Client Maintainability",
        detail:
          "Streamlined deployment, TLS provisioning, and domain configuration on standard cPanel hosting for straightforward long-term ownership.",
      },
    ],
    impact: [
      "Established a reliable, modern digital presence for 7 Star General Trading PLC.",
      "Delivered responsive B2B presentation across mobile, tablet, and desktop viewports.",
      "Maintained cleanly in production with minimal operational overhead.",
    ],
    architecture: {
      caption: "Responsive Clients → Enterprise Web & cPanel TLS → Catalog & B2B Leads",
      tiers: [
        {
          tierLabel: "Client Layer",
          connectorLabel: "HTTPS / Static assets",
          nodes: [
            {
              id: "ss-desktop",
              label: "Desktop Browsers",
              sublabel: "B2B & partner traffic",
              tag: "Web",
              note: "Semantic document hierarchy and clean grid geometry accelerate scanning for procurement reviewers.",
            },
            {
              id: "ss-mobile",
              label: "Mobile Clients",
              sublabel: "Responsive breakpoints",
              tag: "MWeb",
              note: "Optimized imagery and zero-bloat CSS ensure swift rendering on mobile data connections.",
            },
          ],
        },
        {
          tierLabel: "Web Delivery",
          connectorLabel: "Validated form routes",
          nodes: [
            {
              id: "ss-app",
              label: "Enterprise Frontend",
              sublabel: "TypeScript UI & SEO",
              tag: "TS",
              note: "Structured metadata and modular TypeScript components simplify future product-line expansions.",
            },
            {
              id: "ss-tls",
              label: "cPanel Web Server",
              sublabel: "TLS, DNS & caching",
              tag: "Host",
              note: "Automated HTTPS and cache headers keep operational maintenance minimal for client IT staff.",
            },
          ],
        },
        {
          tierLabel: "Business Operations",
          nodes: [
            {
              id: "ss-catalog",
              label: "Corporate Catalog",
              sublabel: "Trading divisions",
              tag: "Core",
              note: "Clearly segments 7 Star General Trading PLC business verticals and partnership capabilities.",
            },
            {
              id: "ss-contact",
              label: "Inquiry Channel",
              sublabel: "Direct B2B leads",
              tag: "Mail",
              note: "Routes verified trade and quotation inquiries directly to the commercial team inbox.",
            },
          ],
        },
      ],
    },
  },
];

export const LEADERSHIP_INFO = {
  role: "Head & Coordinator",
  organization: "App Factory Academy",
  partners: ["Wollo University (KIoT)", "Tulane University", "Microsoft 4Afrika"],
  summary:
    "Launched by Wollo University in partnership with Tulane University and Microsoft 4Afrika, App Factory Academy bridges academic instruction with production software engineering and cloud readiness. I direct program operations, mentor engineering cohorts, and coordinate 52+ active trainees across four certification pathways.",
  tracks: [
    {
      code: "AI-200",
      title: "Artificial Intelligence",
      provider: "Microsoft",
      focus: "Applied ML, AI workloads & intelligent app engineering",
    },
    {
      code: "AZ-400",
      title: "DevOps Engineering",
      provider: "Microsoft",
      focus: "CI/CD pipelines, infrastructure automation & release discipline",
    },
    {
      code: "AZ-104",
      title: "Azure Administration",
      provider: "Microsoft",
      focus: "Cloud governance, networking, compute & identity operations",
    },
    {
      code: "SAA-C03",
      title: "AWS Solutions Architect",
      provider: "Amazon Web Services",
      focus: "Resilient, secure & cost-optimized cloud system design",
    },
  ] as CertificationTrack[],
};

export const RESEARCH_DATA = {
  citations: "526+",
  hIndex: "5",
  i10Index: "5",
  indexedWorks: "17+",
  venueHighlight: {
    badge: "ACL 2027 · Accepted",
    title: "Sing Me Amharic LLM",
    domain: "Low-Resource NLP",
    summary:
      "Co-authored research advancing large language modeling for Amharic—a morphologically rich, underrepresented language—expanding evaluation and generation capabilities beyond high-resource English corpora.",
  },
  peerReviews: {
    count: "71+",
    journalCount: "10",
    journals: [
      "PLOS Digital Health",
      "Applied Soft Computing",
      "Interactive Learning Environments",
      "Digital Health",
      "Computer Applications in Engineering Education",
    ],
  },
  editorial: {
    role: "Associate Editor",
    journal: "Abyssinia Journal of Engineering and Computing (AJEC)",
    institution: "Wollo University",
    summary:
      "Guiding peer-review quality, methodological rigor, and editorial standards for engineering and computing manuscripts.",
  },
  themes: [
    {
      title: "Low-Resource Amharic LLMs",
      description: "Tokenization, generation quality, and evaluation for Ge'ez-script NLP.",
    },
    {
      title: "Agentic RAG for LMS Ecosystems",
      description: "Retrieval-augmented tutoring and curriculum-aware AI workflows.",
    },
    {
      title: "Biomedical & Hyperspectral AI",
      description: "Applied deep learning for diagnostics, imaging, and agricultural sensing.",
    },
    {
      title: "Digital Health",
      description: "Reliable clinical decision support and health informatics systems.",
    },
  ],
};

export const PUBLICATION_CATEGORIES: PublicationCategory[] = [
  "All",
  "AI & NLP",
  "Biomedical & Health",
  "Food & Agri-AI",
  "EdTech & Systems",
];

export const SELECTED_PUBLICATIONS: Publication[] = [
  // Featured (Top 6 shown by default)
  {
    id: "student-performance-2024",
    title: "Student performance prediction using machine learning algorithms",
    authors: "E. Ahmed",
    venue: "Applied Computational Intelligence and Soft Computing, 2024 (1), 4067721",
    venueShort: "Appl. Comput. Intell. Soft Comput.",
    year: "2024",
    citations: 327,
    featured: true,
    category: "EdTech & Systems",
    bibtex: `@article{ahmed2024student,
  title   = {Student performance prediction using machine learning algorithms},
  author  = {Ahmed, Esmael},
  journal = {Applied Computational Intelligence and Soft Computing},
  volume  = {2024},
  number  = {1},
  pages   = {4067721},
  year    = {2024}
}`,
  },
  {
    id: "sing-me-amharic-llm-2027",
    title: "Sing Me Amharic LLM",
    authors: "E. Ahmed et al.",
    venue: "Accepted at ACL 2027 (Low-Resource NLP)",
    venueShort: "ACL",
    year: "2027",
    status: "Accepted",
    featured: true,
    category: "AI & NLP",
    bibtex: `@inproceedings{ahmed2027singmeamharic,
  title     = {Sing Me Amharic LLM},
  author    = {Ahmed, Esmael and others},
  booktitle = {Proceedings of the Association for Computational Linguistics (ACL)},
  year      = {2027},
  note      = {Accepted, Low-Resource NLP}
}`,
  },
  {
    id: "honey-adulteration-2024",
    title: "Detection of honey adulteration using machine learning",
    authors: "E. Ahmed",
    venue: "PLOS Digital Health, 3(6), e0000536",
    venueShort: "PLOS Digital Health",
    year: "2024",
    citations: 78,
    featured: true,
    category: "Food & Agri-AI",
    bibtex: `@article{ahmed2024honey,
  title   = {Detection of honey adulteration using machine learning},
  author  = {Ahmed, Esmael},
  journal = {PLOS Digital Health},
  volume  = {3},
  number  = {6},
  pages   = {e0000536},
  year    = {2024}
}`,
  },
  {
    id: "book-recommendation-2023",
    title: "Book recommendation using collaborative filtering algorithm",
    authors: "E. Ahmed, A. Letta",
    venue: "Applied Computational Intelligence and Soft Computing, 2023 (1), 1514801",
    venueShort: "Appl. Comput. Intell. Soft Comput.",
    year: "2023",
    citations: 70,
    featured: true,
    category: "EdTech & Systems",
    bibtex: `@article{ahmed2023book,
  title   = {Book recommendation using collaborative filtering algorithm},
  author  = {Ahmed, Esmael and Letta, A.},
  journal = {Applied Computational Intelligence and Soft Computing},
  volume  = {2023},
  number  = {1},
  pages   = {1514801},
  year    = {2023}
}`,
  },
  {
    id: "pax3-melanogenesis-2027",
    title: "Beyond Melanogenesis: Does PAX3 Control Reversible Melanocyte Stem-Cell States?",
    authors: "D. Bose, M. Debnath, R. Patil, R. Kapoor, D. Shome, E. Ahmed",
    venue: "Stem Cell Reviews and Reports, 23(1), 1",
    venueShort: "Stem Cell Rev. Rep.",
    year: "2027",
    featured: true,
    category: "Biomedical & Health",
    bibtex: `@article{bose2027pax3,
  title   = {Beyond Melanogenesis: Does PAX3 Control Reversible Melanocyte Stem-Cell States?},
  author  = {Bose, D. and Debnath, M. and Patil, R. and Kapoor, R. and Shome, D. and Ahmed, Esmael},
  journal = {Stem Cell Reviews and Reports},
  volume  = {23},
  number  = {1},
  pages   = {1},
  year    = {2027}
}`,
  },
  {
    id: "hyperspectral-terahertz-2026",
    title:
      "Emerging non-invasive tools for hair follicle assessment: a narrative review on hyperspectral and terahertz imaging",
    authors: "D. Bose, R. Kapoor, D. Das, D. Shome, E. Ahmed",
    venue: "Lasers in Medical Science, 41(1), 190",
    venueShort: "Lasers Med. Sci.",
    year: "2026",
    featured: true,
    category: "Biomedical & Health",
    bibtex: `@article{bose2026hyperspectral,
  title   = {Emerging non-invasive tools for hair follicle assessment: a narrative review on hyperspectral and terahertz imaging},
  author  = {Bose, D. and Kapoor, R. and Das, D. and Shome, D. and Ahmed, Esmael},
  journal = {Lasers in Medical Science},
  volume  = {41},
  number  = {1},
  pages   = {190},
  year    = {2026}
}`,
  },

  // Additional Publications (Revealed via expand toggle or category filter)
  {
    id: "fphl-ai-diagnostics-2026",
    title:
      "Hair Follicle Biology and Signaling in Female Pattern Hair Loss: A Neuroendocrine Biomarker Perspective Integrated With Artificial Intelligence–Driven Precision Diagnostics",
    authors: "D. Shome, D. Bose, R. Patil, R. Kapoor, E. Ahmed, D. Bellani, R. Shahare",
    venue: "Dermatologic Therapy, 2026 (1), 7777500",
    venueShort: "Dermatol. Ther.",
    year: "2026",
    category: "Biomedical & Health",
    bibtex: `@article{shome2026fphl,
  title   = {Hair Follicle Biology and Signaling in Female Pattern Hair Loss: A Neuroendocrine Biomarker Perspective Integrated With Artificial Intelligence--Driven Precision Diagnostics},
  author  = {Shome, D. and Bose, D. and Patil, R. and Kapoor, R. and Ahmed, Esmael and Bellani, D. and Shahare, R.},
  journal = {Dermatologic Therapy},
  volume  = {2026},
  number  = {1},
  pages   = {7777500},
  year    = {2026}
}`,
  },
  {
    id: "fungi-fermentation-2026",
    title:
      "Fungi and fermentation: unlocking novel flavors and functional potential in food systems",
    authors: "D. Bose, E. Ahmed",
    venue: "Dietary, Sensory and Gastronomic Applications, pp. 563–577",
    venueShort: "Dietary, Sensory & Gastron. Appl.",
    year: "2026",
    citations: 1,
    category: "Food & Agri-AI",
    bibtex: `@incollection{bose2026fungi,
  title     = {Fungi and fermentation: unlocking novel flavors and functional potential in food systems},
  author    = {Bose, D. and Ahmed, Esmael},
  booktitle = {Dietary, Sensory and Gastronomic Applications},
  pages     = {563--577},
  year      = {2026}
}`,
  },
  {
    id: "cereal-processing-ml-2026",
    title: "Application of Machine Learning in Process Optimization for Cereal Processing",
    authors: "D. Bose, E. Ahmed",
    venue: "Cereal and Millet-Based Foods: Innovative Processing and Analytical Approaches",
    venueShort: "Cereal & Millet-Based Foods",
    year: "2026",
    category: "Food & Agri-AI",
    bibtex: `@incollection{bose2026cereal,
  title     = {Application of Machine Learning in Process Optimization for Cereal Processing},
  author    = {Bose, D. and Ahmed, Esmael},
  booktitle = {Cereal and Millet-Based Foods: Innovative Processing and Analytical Approaches},
  year      = {2026}
}`,
  },
  {
    id: "medical-image-gan-2025",
    title: "Efficient Compression of Medical Images Using Generative Adversarial Networks",
    authors: "K. Abdu, E. Ahmed, Z. Ali, M. Oumer, T. Mintesnot",
    venue: "Abyssinia Journal of Engineering and Computing, 5(1), 15–24",
    venueShort: "AJEC",
    year: "2025",
    category: "Biomedical & Health",
    bibtex: `@article{abdu2025medicalgan,
  title   = {Efficient Compression of Medical Images Using Generative Adversarial Networks},
  author  = {Abdu, K. and Ahmed, Esmael and Ali, Z. and Oumer, M. and Mintesnot, T.},
  journal = {Abyssinia Journal of Engineering and Computing},
  volume  = {5},
  number  = {1},
  pages   = {15--24},
  year    = {2025}
}`,
  },
  {
    id: "moodle-engagement-2025",
    title: "Enhanced Predictive Model for Student Engagement in The Moodle E-Learning System",
    authors: "E. Ahmed, F. Tegegn, K. Abdu, A. Kebede",
    venue: "Abyssinia Journal of Engineering and Computing, 5(1), 1–14",
    venueShort: "AJEC",
    year: "2025",
    category: "EdTech & Systems",
    bibtex: `@article{ahmed2025moodle,
  title   = {Enhanced Predictive Model for Student Engagement in The Moodle E-Learning System},
  author  = {Ahmed, Esmael and Tegegn, F. and Abdu, K. and Kebede, A.},
  journal = {Abyssinia Journal of Engineering and Computing},
  volume  = {5},
  number  = {1},
  pages   = {1--14},
  year    = {2025}
}`,
  },
  {
    id: "employee-attrition-icis-2025",
    title:
      "An Intelligent ANN-Based Framework for Predicting Employee Attrition in Imbalanced Data Scenarios",
    authors: "E. Ahmed, K. Abdu, M. Omer, T. Mintesnot",
    venue: "Proceedings of International Conference on Intelligent Systems",
    venueShort: "Int. Conf. Intell. Syst.",
    year: "2025",
    category: "AI & NLP",
    bibtex: `@inproceedings{ahmed2025attritionann,
  title     = {An Intelligent ANN-Based Framework for Predicting Employee Attrition in Imbalanced Data Scenarios},
  author    = {Ahmed, Esmael and Abdu, K. and Omer, M. and Mintesnot, T.},
  booktitle = {Proceedings of International Conference on Intelligent Systems},
  year      = {2025}
}`,
  },
  {
    id: "early-warning-patient-2025",
    title:
      "Early warning model for patient deterioration: a machine learning approach for nurse-led monitoring",
    authors: "E. Ahmed, M. Omer, N. Endris",
    venue: "medRxiv, 2025.06.20.25329978",
    venueShort: "medRxiv",
    year: "2025",
    status: "Preprint",
    citations: 1,
    category: "Biomedical & Health",
    bibtex: `@article{ahmed2025earlywarning,
  title   = {Early warning model for patient deterioration: a machine learning approach for nurse-led monitoring},
  author  = {Ahmed, Esmael and Omer, M. and Endris, N.},
  journal = {medRxiv},
  pages   = {2025.06.20.25329978},
  year    = {2025}
}`,
  },
  {
    id: "maize-disease-2023",
    title: "Maize disease detection using color cooccurrence features",
    authors: "E. Ahmed, K. Abdu",
    venue: "Int. J. Sci. Res. Comput. Sci. Eng. Inf. Technol., 9(2), 01–10",
    venueShort: "IJSRCSEIT",
    year: "2023",
    citations: 5,
    category: "Food & Agri-AI",
    bibtex: `@article{ahmed2023maize,
  title   = {Maize disease detection using color cooccurrence features},
  author  = {Ahmed, Esmael and Abdu, K.},
  journal = {International Journal of Scientific Research in Computer Science, Engineering and Information Technology},
  volume  = {9},
  number  = {2},
  pages   = {01--10},
  year    = {2023}
}`,
  },
  {
    id: "employee-attrition-ssrn-2025",
    title:
      "Predicting employee attrition using artificial neural networks: A comparative study of machine learning models and imbalanced data handling techniques",
    authors: "E. Ahmed, M. Omer",
    venue: "SSRN 5105905",
    venueShort: "SSRN",
    year: "2025",
    status: "Preprint",
    citations: 3,
    category: "AI & NLP",
    bibtex: `@article{ahmed2025attritionssrn,
  title   = {Predicting employee attrition using artificial neural networks: A comparative study of machine learning models and imbalanced data handling techniques},
  author  = {Ahmed, Esmael and Omer, M.},
  journal = {SSRN Electronic Journal},
  number  = {5105905},
  year    = {2025}
}`,
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "frontend",
    index: "01",
    domain: "Frontend",
    description: "Design systems, App Router applications, and responsive interfaces.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript"],
  },
  {
    id: "backend",
    index: "02",
    domain: "Backend & Data",
    description: "API design, payment webhooks, middleware, and relational storage.",
    items: ["Node.js", "Laravel", "Python", "MySQL", "REST & Webhooks"],
  },
  {
    id: "mobile",
    index: "03",
    domain: "Mobile & Systems",
    description: "Native Android development and typed systems programming.",
    items: ["Kotlin", "Java", "C#", "C++"],
  },
  {
    id: "ai",
    index: "04",
    domain: "AI, NLP & Analytics",
    description: "Low-resource language modeling, applied ML, and scientific publishing.",
    items: ["Machine Learning", "Low-Resource LLMs", "RAG", "R", "LaTeX"],
  },
  {
    id: "cloud",
    index: "05",
    domain: "Cloud & DevOps",
    description: "Cloud architecture, automated builds, and institutional production hosting.",
    items: ["Azure", "AWS", "GitHub Actions", "cPanel / Phusion Passenger"],
  },
];

export const PUBLIC_ARTIFACTS: PublicArtifact[] = [
  {
    name: "Wheat-Disease-Detection-Using-CNN",
    kind: "ML · CV",
    description: "Convolutional neural network workflow for agricultural plant pathology classification.",
    url: "https://github.com/Esmael-Ahmed12/Wheat-Disease-Detection-Using-CNN",
  },
  {
    name: "HealthInsuranceData",
    kind: "Dataset",
    description: "8,028-entry Ministry of Health data center dataset covering expenses and demographic covariates.",
    url: "https://github.com/Esmael-Ahmed12/HealthInsuranceData",
  },
  {
    name: "Tourism-Information-Management-System",
    kind: "PHP · Laravel",
    description: "Public template implementing tourism information workflows with the Laravel framework.",
    url: "https://github.com/Esmael-Ahmed12/Tourism-Information-Management-System-using-Laravel-Framework",
  },
  {
    name: "Book-Recommendation-Dataset",
    kind: "RecSys",
    description: "Dataset for evaluating collaborative filtering recommendation algorithms.",
    url: "https://github.com/Esmael-Ahmed12/Book-Recommendation-Using-Collaborative-Filtering-Algorithm-Dataset",
  },
];

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: PROFILE.portfolioUrl,
    email: `mailto:${PROFILE.email}`,
    jobTitle:
      "Full-Stack Software Engineer, AI & ML Researcher, Lecturer & Head of App Factory Academy",
    description: PROFILE.bio,
    affiliation: [
      {
        "@type": "CollegeOrUniversity",
        name: "Wollo University — Kombolcha Institute of Technology (KIoT)",
        department: "Department of Information Systems, College of Informatics",
      },
      {
        "@type": "EducationalOrganization",
        name: "App Factory Academy",
        url: "https://appfactoryacademy.edu.et/",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kombolcha",
      addressCountry: "ET",
    },
    knowsAbout: [
      "Full-Stack Software Engineering",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Low-Resource NLP",
      "Amharic Large Language Models",
      "Retrieval-Augmented Generation",
      "Cloud Architecture",
      "Digital Health",
    ],
    sameAs: [
      "https://github.com/Esmael-Ahmed12",
      "https://www.linkedin.com/in/esmael-ahmed-3725bb118/",
      "https://scholar.google.com/citations?user=vFmi7GYAAAAJ&hl=en&oi=ao",
      "https://orcid.org/0000-0001-8144-1315",
      "https://www.researchgate.net/profile/Esmael-Abdu-3?ev=hdr_xprf",
      "https://appfactoryacademy.edu.et/",
    ],
  };
}
