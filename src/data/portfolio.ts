export type ProjectCategory =
  | "All"
  | "Edge AI & Embedded"
  | "Applied ML & Vision"
  | "Full-Stack & Systems"
  | "Data & Analytics";

export type ProjectStatus =
  | "Architecture & Prototype"
  | "Completed"
  | "Course Capstone"
  | "Hackathon Prototype"
  | "Internship Deliverable";

export interface ArchitectureNode {
  id: string;
  stage: string;
  label: string;
  detail: string;
  state: "designed" | "implemented" | "tested" | "planned";
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  year: string;
  context: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  intendedUsers: string;
  approach: string;
  architectureSummary: string;
  implementationDetails: string[];
  role: string;
  designDecisions: string[];
  challengesAndTradeoffs: string[];
  resultsAndEvidence: string[];
  whatWasLearned: string[];
  technologies: string[];
  architectureNodes?: ArchitectureNode[];
  visualTheme: "medical" | "dental" | "finance" | "rover" | "systems";
  /** Set verified URLs here; links are rendered only when non-null. */
  githubUrl: string | null;
  liveUrl: string | null;
  worldTag: "The Lab" | "The Missions" | "The Archive" | "The Operations Room";
}

export interface TimelineEntry {
  id: string;
  period: string;
  type: "education" | "experience" | "leadership";
  role: string;
  organization: string;
  location: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  relatedProjectSlugs: string[];
  note?: string;
}

export interface MissionEntry {
  id: string;
  title: string;
  event: string;
  year: string;
  status: string;
  teamContext: string;
  problemStatement: string;
  contributions: string[];
  challenges: string[];
  outcome: string;
  projectSlug?: string;
  hasRoverVisualization?: boolean;
  hasArchitectureVisualization?: boolean;
  note?: string;
}

export interface OperationsStage {
  id: string;
  step: string;
  title: string;
  involves: string;
  skills: string[];
  supportingExperience: string;
  lesson: string;
}

export interface SkillNode {
  id: string;
  name: string;
  category:
    | "Programming"
    | "Web & Backend"
    | "ML & Data"
    | "Embedded & Edge AI"
    | "Databases & Infrastructure"
    | "Product & Execution";
  projectSlugs: string[];
  contextNote: string;
}

export interface CredentialItem {
  id: string;
  kind: "achievement" | "certification";
  title: string;
  issuer: string;
  date: string | null;
  credentialUrl: string | null;
  verificationNote?: string;
}

export interface InterestItem {
  id: string;
  title: string;
  subtitle: string;
  reflection: string;
  tag: string;
  /** Drop real photos into public/interests/ and set path here when ready. */
  imageSrc: string | null;
  imageAlt: string;
  visualPattern: "topography" | "aperture" | "blueprint" | "orbit";
}

export interface FrontierItem {
  id: string;
  title: string;
  state: "Exploring" | "Building" | "On the horizon";
  theme: string;
  description: string;
}

export interface WorldNode {
  id: string;
  worldName: string;
  shortLabel: string;
  sectionId: string;
  coordinates: string;
  tagline: string;
  description: string;
  angleDeg: number;
  radiusPct: number;
}

export const siteConfig = {
  name: "Soham Awati",
  title: "SOHAM AWATI — THE DIGITAL UNIVERSE",
  description:
    "Personal digital universe and engineering portfolio of Soham Awati — Information Technology student at PCCOE Pune working across software systems, applied AI, embedded edge computing, and implementation operations.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sohamawati.dev",
  location: "Pune, Maharashtra, India",
  compactIdentity: "Pune, India · Information Technology · PCCOE",
  statusLabel: "ENGINEERING × SYSTEMS × OPERATIONS",
  tagline: "Building systems. Understanding people. Turning complexity into clarity.",
  altTagline: "Curious by nature. Builder by instinct. Strategist in progress.",
  email: "soham.chandan9b@gmail.com",
  githubUrl: "https://github.com/SohamAwati",
  linkedinUrl: "https://www.linkedin.com/in/soham-awati-18235632b/",
  /**
   * Place your PDF resume inside public/resume/Soham_Awati_Resume.pdf
   * and set resumePdfUrl to "/resume/Soham_Awati_Resume.pdf".
   * While null, the portfolio provides a structured, print-ready /resume view.
   */
  resumePdfUrl: null as string | null,
  /**
   * Optional endpoint (e.g. Formspree / Web3Forms) for direct form submissions.
   * When empty, the form validates input and guides the user through pre-filled mailto or copy fallback.
   */
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
};

export const universeWorlds: WorldNode[] = [
  {
    id: "core",
    worldName: "The Core",
    shortLabel: "CORE",
    sectionId: "about",
    coordinates: "01 // IDENTITY",
    tagline: "Mindset, principles & direction",
    description:
      "Understanding the problem before writing code, breaking complexity into systems, and connecting technical craft with human clarity.",
    angleDeg: -128,
    radiusPct: 37,
  },
  {
    id: "lab",
    worldName: "The Lab",
    shortLabel: "LAB",
    sectionId: "projects",
    coordinates: "02 // SYSTEMS",
    tagline: "Edge AI, ML pipelines & software",
    description:
      "Featured architectural builds across STM32 edge inference, computer vision diagnostics, financial pipelines, and full-stack tools.",
    angleDeg: -52,
    radiusPct: 39,
  },
  {
    id: "missions",
    worldName: "The Missions",
    shortLabel: "MISSIONS",
    sectionId: "missions",
    coordinates: "03 // FIELD",
    tagline: "Hackathons & multidisciplinary teams",
    description:
      "High-pressure engineering sprints from autonomous climate rovers to real-time intraoperative monitoring architectures.",
    angleDeg: 18,
    radiusPct: 40,
  },
  {
    id: "operations",
    worldName: "The Operations Room",
    shortLabel: "OPS ROOM",
    sectionId: "operations",
    coordinates: "04 // EXECUTION",
    tagline: "Implementation, coordination & outcomes",
    description:
      "Bridging technical systems, documentation, client communication, and structured execution toward business clarity.",
    angleDeg: 78,
    radiusPct: 38,
  },
  {
    id: "archive",
    worldName: "The Archive",
    shortLabel: "ARCHIVE",
    sectionId: "journey",
    coordinates: "05 // RECORD",
    tagline: "Timeline, capabilities & credentials",
    description:
      "Education at PCCOE, engineering internships, IEEE leadership, technical skill connections, and verified certifications.",
    angleDeg: 142,
    radiusPct: 39,
  },
  {
    id: "frontier",
    worldName: "The Next Frontier",
    shortLabel: "FRONTIER",
    sectionId: "frontier",
    coordinates: "06 // HORIZON",
    tagline: "Interests, experiments & collaboration",
    description:
      "Outdoor curiosity, personal AI concepts, business-operations ambitions, and building meaningful products together.",
    angleDeg: 202,
    radiusPct: 37,
  },
];

export const workingPrinciples = [
  {
    index: "01",
    title: "Understand the problem before building.",
    detail:
      "Clarify who is affected, what constraints actually exist, and what outcome matters before choosing a framework or model.",
  },
  {
    index: "02",
    title: "Break complexity into manageable systems.",
    detail:
      "Decompose ambiguous challenges into layered modules, clear interfaces, and observable data flows.",
  },
  {
    index: "03",
    title: "Collaborate, document, and communicate clearly.",
    detail:
      "Write requirements, schemas, and handoff notes so technical and non-technical collaborators stay aligned.",
  },
  {
    index: "04",
    title: "Learn through experimentation and iteration.",
    detail:
      "Test assumptions early with prototypes, measure behavior honestly, and refine based on real feedback.",
  },
];

export const timelineEntries: TimelineEntry[] = [
  {
    id: "parentpay",
    period: "Current / Configurable (Expected ~3–6 months)",
    type: "experience",
    role: "Implementation Operations Intern",
    organization: "ParentPay",
    location: "Implementation & Operations",
    summary:
      "Working at the intersection of structured execution, client-facing coordination, analytical problem-solving, and technical documentation.",
    contributions: [
      "Supporting cross-functional implementation coordination and workflow tracking.",
      "Conducting structured analysis to surface bottlenecks and organize operational details.",
      "Preparing and maintaining clear documentation for processes and implementation tasks.",
      "Contributing to client-related communication and follow-through.",
    ],
    technologies: [
      "Implementation Coordination",
      "Documentation",
      "Structured Analysis",
      "Client Communication",
    ],
    relatedProjectSlugs: [],
    note: "Exact start date, client specifics, and quantified outcomes are intentionally omitted until confirmed.",
  },
  {
    id: "weintern",
    period: "June 2026 – August 2026",
    type: "experience",
    role: "Python Developer Intern",
    organization: "WeIntern",
    location: "Software Engineering",
    summary:
      "Engineered a modular Student Management System in Python with clean separation of concerns and reliable local data handling.",
    contributions: [
      "Designed and built a modular Student Management System using a layered architecture.",
      "Implemented atomic file persistence to protect record integrity during writes.",
      "Created a colorized terminal user interface for clear operator workflows.",
    ],
    technologies: ["Python", "Layered Architecture", "Atomic File Persistence", "Terminal UI"],
    relatedProjectSlugs: ["student-management-system"],
  },
  {
    id: "ieee-webmaster",
    period: "July 2025 – May 2026",
    type: "leadership",
    role: "Webmaster",
    organization: "PCCOE IEEE Student Branch",
    location: "Pune, India",
    summary:
      "Stewarded the student branch's digital presence, supporting both layout refinement and backend web maintenance.",
    contributions: [
      "Maintained and developed the organization's web presence for student chapter activities.",
      "Contributed to backend web development and CSS styling consistency.",
    ],
    technologies: ["HTML", "CSS", "Backend Web Development", "Web Maintenance"],
    relatedProjectSlugs: [],
  },
  {
    id: "inlighnx",
    period: "July 2025 – October 2025",
    type: "experience",
    role: "Web Development Intern",
    organization: "InLighnX Global Pvt Ltd",
    location: "Full-Stack Web",
    summary:
      "Built and deployed a full-stack real-time messaging application with secure authentication and responsive UI.",
    contributions: [
      "Developed a real-time chat application using React, Node.js, Express, MongoDB, and Socket.IO.",
      "Implemented JWT authentication and bcrypt password hashing.",
      "Built a responsive interface with Tailwind CSS and deployed the application on Vercel.",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT", "bcrypt", "Tailwind CSS", "Vercel"],
    relatedProjectSlugs: ["realtime-chat-app"],
  },
  {
    id: "growthlink",
    period: "March 2025 – April 2025",
    type: "experience",
    role: "Intern",
    organization: "GrowthLink",
    location: "Internship",
    summary:
      "Completed an early-career internship experience at GrowthLink between March and April 2025.",
    contributions: [
      "Verified role and internship dates recorded in academic/career timeline.",
    ],
    technologies: ["Early-Career Exploration"],
    relatedProjectSlugs: [],
    note: "Detailed responsibilities are omitted here to remain strictly aligned with documented records.",
  },
  {
    id: "pccoe-btech",
    period: "2024 – 2028",
    type: "education",
    role: "B.Tech in Information Technology",
    organization: "Pimpri Chinchwad College of Engineering (PCCOE)",
    location: "Pune, Maharashtra, India",
    summary:
      "Undergraduate engineering studies building foundations in software systems, data structures, machine learning, databases, and collaborative engineering.",
    contributions: [
      "Pursuing Bachelor of Technology in Information Technology (2024–2028).",
      "Applying coursework through capstone ML systems, embedded edge-AI competitions, and student technical leadership.",
    ],
    technologies: ["Java", "Python", "SQL", "Computer Vision", "Data Analytics", "Systems Design"],
    relatedProjectSlugs: ["dental-ai", "neuroguard-edge"],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "neuroguard-edge",
    title: "NeuroGuard-Edge — Edge-AI Intraoperative Multiparameter Monitor",
    shortTitle: "NeuroGuard-Edge",
    subtitle: "Offline, cloud-free intraoperative monitoring architecture for TRON Programming Contest 2026",
    category: "Edge AI & Embedded",
    featured: true,
    year: "2026",
    context: "TRON Programming Contest 2026",
    status: "Architecture & Prototype",
    summary:
      "Designed an offline, cloud-free surgical monitoring system architecture covering 11 physiological parameters with on-device edge AI inference and deterministic RTOS task coordination.",
    problem:
      "Intraoperative monitoring environments require deterministic, low-latency signal processing without relying on cloud connectivity or fragile external network links.",
    intendedUsers:
      "Surgical engineering researchers and embedded medical-instrumentation teams exploring cloud-free multiparameter monitoring concepts.",
    approach:
      "Structured a multi-stage edge architecture pairing high-resolution bio-signal acquisition (ADS1299) with STM32N6570-DK NPU acceleration under μT-Kernel 3.0 RTOS scheduling.",
    architectureSummary:
      "Conceptual end-to-end pipeline: bio-signal acquisition → deterministic preprocessing → specialized on-device inference models (ECG, pupil detection, vital-trend analysis) → model fusion → local monitoring output via defined UART schemas.",
    implementationDetails: [
      "Contributed to the architecture of an offline, cloud-free surgical monitoring system covering 11 parameters.",
      "Designed an edge AI pipeline spanning signal processing, ECG analysis, pupil detection, vital-trend analysis, and model fusion.",
      "Worked on real-time task coordination, NPU scheduling, and UART data schema specifications on STM32N6570-DK with STM32Cube.AI and μT-Kernel 3.0 RTOS.",
      "Authored product requirements (PRD) and technical test documentation to align hardware and software workstreams.",
    ],
    role: "Systems & Edge-AI Architecture Contributor — real-time pipeline design, task coordination, UART schema specs, and requirements/test documentation.",
    designDecisions: [
      "Kept all inference strictly on-device via STM32Cube.AI to eliminate cloud dependency and network latency.",
      "Separated acquisition, inference, and display serialization across deterministic RTOS tasks.",
      "Standardized UART frame schemas early so hardware, embedded firmware, and UI workstreams could integrate cleanly.",
    ],
    challengesAndTradeoffs: [
      "Balancing multi-model NPU scheduling budgets against real-time sampling cadence across 11 conceptual parameters.",
      "Ensuring strict distinction between conceptual monitoring design and clinically validated medical instrumentation.",
    ],
    resultsAndEvidence: [
      "Completed system architecture, multi-model fusion pipeline design, UART schema definitions, PRD, and technical test documentation for TRON Programming Contest 2026.",
      "Note: Presented strictly as an engineering competition architecture—not a clinically validated or regulatory-approved medical device.",
    ],
    whatWasLearned: [
      "How RTOS scheduling, hardware bus specs (SPI/UART), and quantized neural models constrain real-world edge AI.",
      "How clear PRDs and test plans accelerate multidisciplinary hardware/software collaboration.",
    ],
    technologies: [
      "STM32N6570-DK",
      "STM32Cube.AI",
      "μT-Kernel 3.0 RTOS",
      "ADS1299",
      "Python",
      "1D-CNN",
      "LSTM",
      "On-device AI Inference",
      "UART / SPI",
      "PRD & Test Docs",
    ],
    architectureNodes: [
      {
        id: "acq",
        stage: "01",
        label: "Signal Acquisition",
        detail: "ADS1299 analog front-end & multi-sensor sampling across 11 conceptual parameters.",
        state: "designed",
      },
      {
        id: "prep",
        stage: "02",
        label: "RTOS Preprocessing",
        detail: "μT-Kernel 3.0 deterministic buffering, filtering, and task scheduling.",
        state: "designed",
      },
      {
        id: "infer",
        stage: "03",
        label: "Edge AI Inference",
        detail: "STM32N6570-DK NPU running quantized 1D-CNN / LSTM models for ECG, pupil & vital trends.",
        state: "implemented",
      },
      {
        id: "fusion",
        stage: "04",
        label: "Model Fusion",
        detail: "Cross-signal synthesis combining temporal trends and discrete detector outputs.",
        state: "designed",
      },
      {
        id: "output",
        stage: "05",
        label: "UART Monitoring Output",
        detail: "Structured UART data schema transmitting local telemetry to monitoring interface.",
        state: "tested",
      },
    ],
    visualTheme: "medical",
    githubUrl: null,
    liveUrl: null,
    worldTag: "The Lab",
  },
  {
    slug: "dental-ai",
    title: "DentalAI — Dental Condition Detection from Phone Images",
    shortTitle: "DentalAI",
    subtitle: "Eight-stage ML & computer vision workflow with FastAPI backend and interactive React odontogram",
    category: "Applied ML & Vision",
    featured: true,
    year: "2025",
    context: "AI/ML Course Project · PCCOE",
    status: "Course Capstone",
    summary:
      "Built an eight-stage machine learning pipeline and full-stack diagnostic interface that evaluates phone-captured dental images and maps findings onto an interactive odontogram.",
    problem:
      "Everyday phone photographs vary wildly in lighting, framing, and sharpness, making naive single-model image classification brittle for structured dental screening exploration.",
    intendedUsers:
      "Academic reviewers and users exploring structured pre-screening workflows and visual tooth-chart mapping.",
    approach:
      "Decomposed the workflow into eight transparent analytical stages—from quality gating and tooth detection through classification, severity regression, dimensionality reduction, clustering, association-rule mining, and scheduling.",
    architectureSummary:
      "React interactive odontogram frontend → FastAPI inference & orchestration layer → 8-stage Scikit-learn & computer vision pipeline.",
    implementationDetails: [
      "Implemented an eight-stage ML pipeline: image quality checks, tooth detection, condition classification, severity regression, PCA, clustering, association-rule mining, and a constraint-based scheduler.",
      "Built a FastAPI backend exposing structured prediction and scheduling endpoints.",
      "Developed a React frontend featuring an interactive odontogram to inspect tooth-level outputs.",
    ],
    role: "ML Pipeline & Full-Stack Developer — designed the 8-stage analytical workflow, FastAPI service, and React odontogram interface.",
    designDecisions: [
      "Added an explicit image-quality gate before downstream inference so poor inputs are flagged early.",
      "Paired supervised classification/regression with unsupervised PCA, clustering, and association rules to explore co-occurring patterns.",
      "Translated model outputs into a visual tooth chart (odontogram) rather than a raw JSON dump.",
    ],
    challengesAndTradeoffs: [
      "Phone-camera lighting variability vs. dataset consistency.",
      "Keeping an 8-stage pipeline responsive behind a synchronous FastAPI request cycle.",
    ],
    resultsAndEvidence: [
      "Delivered a complete end-to-end academic prototype linking React odontogram UI, FastAPI, and Scikit-learn multi-stage analysis.",
      "Disclaimer: Academic course project using illustrative interface visuals; not a clinically certified diagnostic tool.",
    ],
    whatWasLearned: [
      "Designing multi-stage ML systems where pre-checks and post-processing matter as much as the classifier.",
      "Building domain-specific UI metaphors (odontograms) that make model outputs legible to non-ML users.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "Scikit-learn",
      "Computer Vision",
      "PCA",
      "Clustering",
      "Association Rules",
    ],
    visualTheme: "dental",
    githubUrl: null,
    liveUrl: null,
    worldTag: "The Lab",
  },
  {
    slug: "stock-market-predictor",
    title: "Automated Stock Market Tracker & Predictor",
    shortTitle: "Market Tracker & Predictor",
    subtitle: "Technical-indicator ML pipeline with Plotly Dash visualization and automated Google Sheets reporting",
    category: "Data & Analytics",
    featured: true,
    year: "2025",
    context: "Applied Data & Analytics Build",
    status: "Completed",
    summary:
      "Combined market data ingestion, technical feature engineering (RSI, MACD), Linear Regression and Random Forest models, interactive Plotly Dash analytics, and automated Google Sheets reporting.",
    problem:
      "Tracking equity indicators, evaluating baseline predictive models consistently, and sharing daily snapshots manually across spreadsheets is repetitive and error-prone.",
    intendedUsers:
      "Data-oriented learners and analysts comparing baseline regression/tree models alongside standard momentum indicators.",
    approach:
      "Engineered a reproducible Python pipeline pulling historical prices via Yahoo Finance API, deriving RSI and MACD features, training Linear Regression and Random Forest regressors, and logging MAE, RMSE, and R² metrics.",
    architectureSummary:
      "Yahoo Finance API ingestion → Feature Engineering (RSI, MACD) → Linear Regression & Random Forest evaluation (MAE, RMSE, R²) → Plotly Dash UI + automated Google Sheets sync.",
    implementationDetails: [
      "Built Linear Regression and Random Forest prediction pipelines in Scikit-learn.",
      "Engineered momentum and trend features including RSI and MACD.",
      "Evaluated model behavior systematically using MAE, RMSE, and R².",
      "Created an interactive Plotly Dash dashboard paired with automated Google Sheets reporting.",
    ],
    role: "Sole Builder — data ingestion, feature engineering, model evaluation, Plotly Dash interface, and Google Sheets automation.",
    designDecisions: [
      "Compared an interpretable linear baseline against a non-linear Random Forest ensemble using identical evaluation metrics.",
      "Automated export to Google Sheets so non-technical viewers can inspect updated tables without running Python locally.",
    ],
    challengesAndTradeoffs: [
      "Financial time series are noisy and non-stationary; historical fit does not imply future market certainty.",
      "Handling API rate/formatting edge cases cleanly in automated reporting runs.",
    ],
    resultsAndEvidence: [
      "Working end-to-end analytics pipeline with multi-metric evaluation (MAE, RMSE, R²), interactive Dash charts, and automated spreadsheet updates.",
      "Note: Visuals on this site are clearly labeled illustrative traces; models are for analytical exploration and do not guarantee investment returns.",
    ],
    whatWasLearned: [
      "Why proper time-series evaluation and honest metric reporting matter more than chasing overstated accuracy.",
      "Connecting analytical scripts to familiar operational tools like Google Sheets.",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Plotly Dash",
      "Yahoo Finance API",
      "Google Sheets",
      "Pandas",
      "NumPy",
      "Feature Engineering",
    ],
    visualTheme: "finance",
    githubUrl: null,
    liveUrl: null,
    worldTag: "The Lab",
  },
  {
    slug: "realtime-chat-app",
    title: "Real-Time Chat Application",
    shortTitle: "Real-Time Chat App",
    subtitle: "Authenticated full-stack messaging platform built with MERN + Socket.IO and deployed on Vercel",
    category: "Full-Stack & Systems",
    featured: false,
    year: "2025",
    context: "InLighnX Global Pvt Ltd Internship",
    status: "Internship Deliverable",
    summary:
      "Developed a responsive real-time messaging application supporting authenticated sessions, persistent message history, and instant bidirectional communication.",
    problem:
      "Delivering low-latency messaging requires synchronizing persistent database state with real-time WebSocket events while keeping user authentication secure.",
    intendedUsers: "Web users needing instant, authenticated real-time messaging across desktop and mobile viewports.",
    approach:
      "Paired a React + Tailwind CSS client with an Express/Node.js REST & Socket.IO server backed by MongoDB and JWT/bcrypt security.",
    architectureSummary:
      "React + Tailwind UI ↔ JWT-authenticated Express & Socket.IO server ↔ MongoDB persistence.",
    implementationDetails: [
      "Built bidirectional real-time messaging channels with Socket.IO.",
      "Implemented JWT-based session authentication and bcrypt password hashing.",
      "Designed a responsive UI in Tailwind CSS and deployed via Vercel.",
    ],
    role: "Web Development Intern — end-to-end frontend, backend API, authentication, WebSocket integration, and deployment.",
    designDecisions: [
      "Used bcrypt salting/hashing before storing credentials and JWT tokens for stateless route protection.",
      "Separated REST auth/history endpoints from Socket.IO live room events.",
    ],
    challengesAndTradeoffs: [
      "Keeping client message state synchronized during reconnects without duplicate entries.",
    ],
    resultsAndEvidence: [
      "Successfully built and deployed on Vercel during the July–October 2025 internship.",
    ],
    whatWasLearned: [
      "Managing WebSocket lifecycles alongside REST authentication and cloud deployment workflows.",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT", "bcrypt", "Tailwind CSS", "Vercel"],
    visualTheme: "systems",
    githubUrl: null,
    liveUrl: null,
    worldTag: "The Archive",
  },
  {
    slug: "student-management-system",
    title: "Modular Student Management System",
    shortTitle: "Student Management System",
    subtitle: "Layered Python CLI application featuring atomic file persistence and colorized terminal UI",
    category: "Full-Stack & Systems",
    featured: false,
    year: "2026",
    context: "WeIntern Python Developer Internship",
    status: "Internship Deliverable",
    summary:
      "Engineered a structured Python record-management system prioritizing clean layered separation, crash-safe file writes, and readable terminal UX.",
    problem:
      "Simple file-backed CLI tools often mix UI formatting with storage logic and risk corrupting data if interrupted mid-write.",
    intendedUsers: "Operators managing student records through a fast keyboard-driven terminal workflow.",
    approach:
      "Separated presentation, business validation, and persistence into distinct layers, using atomic write-and-replace file operations.",
    architectureSummary:
      "Colorized Terminal UI layer → Service / Validation layer → Atomic File Persistence engine.",
    implementationDetails: [
      "Organized codebase using a clean layered architecture.",
      "Implemented atomic file persistence to prevent partial or corrupted record writes.",
      "Built a colorized terminal user interface for clear visual scanning.",
    ],
    role: "Python Developer Intern — architecture, persistence layer, validation, and terminal UI.",
    designDecisions: [
      "Isolated file I/O behind a repository boundary so storage could later swap to SQL without touching UI code.",
      "Used temporary-file staging before rename to preserve atomicity.",
    ],
    challengesAndTradeoffs: [
      "Designing rich terminal clarity without heavy external framework lock-in.",
    ],
    resultsAndEvidence: [
      "Delivered modular system during the June–August 2026 WeIntern internship.",
    ],
    whatWasLearned: [
      "Why disciplined layering and safe persistence patterns matter even in compact CLI software.",
    ],
    technologies: ["Python", "Layered Architecture", "Atomic File Persistence", "Terminal UI"],
    visualTheme: "systems",
    githubUrl: null,
    liveUrl: null,
    worldTag: "The Archive",
  },
  {
    slug: "ai-for-farmers",
    title: "AI for Farmers — Rover Environmental Sensing & Crop Intelligence",
    shortTitle: "AI for Farmers",
    subtitle: "ESP32 rover with GPS waypoints, sensors, camera/servo payload, crop-related AI, and web telemetry view",
    category: "Edge AI & Embedded",
    featured: false,
    year: "2025",
    context: "AI Climate Change Hackathon 2025 · Team Trinetra",
    status: "Hackathon Prototype",
    summary:
      "Built with Team Trinetra for the AI Climate Change Hackathon 2025: an ESP32-powered field rover combining GPS waypoint navigation, environmental sensing, camera/servo actuation, crop-related AI, and a web monitoring interface.",
    problem:
      "Small-scale agricultural plots often lack localized, mobile ground-level environmental data connected to actionable crop insights.",
    intendedUsers: "Agricultural practitioners and climate-tech evaluators exploring autonomous field sensing.",
    approach:
      "Combined mobile ESP32 rover hardware with GPS waypoint navigation, multi-sensor telemetry, camera/servo capture, crop-related AI analysis, and a web dashboard.",
    architectureSummary:
      "ESP32 Rover (GPS + Environmental Sensors + Camera/Servo) → Telemetry & Crop AI Pipeline → Web Visualization Interface.",
    implementationDetails: [
      "Integrated ESP32-based rover control with GPS waypoint navigation.",
      "Connected environmental sensors alongside camera and servo actuation.",
      "Paired field data capture with crop-related AI and a web interface for viewing collected information.",
    ],
    role: "Team Trinetra Member — hardware/software integration, data flow, and web visualization workstream.",
    designDecisions: [
      "Used ESP32 for accessible microcontroller integration across sensors, actuators, and wireless telemetry.",
      "Exposed collected field data through a clean web interface for rapid inspection.",
    ],
    challengesAndTradeoffs: [
      "Coordinating power, sensor stability, GPS lock, and camera/servo timing under hackathon time constraints.",
    ],
    resultsAndEvidence: [
      "Team Trinetra reached Finalist (top 19 among more than 1,100 participants/teams as documented in project context).",
    ],
    whatWasLearned: [
      "How physical hardware constraints shape software and AI architecture in field robotics.",
    ],
    technologies: ["ESP32", "GPS Navigation", "Environmental Sensors", "Camera & Servo", "Crop AI", "Web Interface"],
    visualTheme: "rover",
    githubUrl: null,
    liveUrl: null,
    worldTag: "The Missions",
  },
  {
    slug: "smart-intersection-optimizer",
    title: "Smart Intersection Signal Timing Optimizer",
    shortTitle: "Signal Timing Optimizer",
    subtitle: "Adaptive urban intersection timing exploration focused on reducing idle congestion",
    category: "Data & Analytics",
    featured: false,
    year: "2025",
    context: "Systems & Optimization Project",
    status: "Completed",
    summary:
      "Explored algorithmic adjustment of traffic signal phase durations to respond dynamically to lane queue conditions rather than static fixed-time cycles.",
    problem:
      "Fixed-timer traffic signals waste green-light capacity on empty approaches while building queues on congested corridors.",
    intendedUsers: "Urban mobility planners and traffic simulation studies.",
    approach:
      "Modeled lane-wise demand and cycle constraints to compute balanced phase allocations while respecting minimum safe clearance intervals.",
    architectureSummary:
      "Approach demand inputs → Constraint-aware timing allocator → Phase schedule output.",
    implementationDetails: [
      "Formulated signal phase allocation logic balancing throughput against maximum wait-time bounds.",
      "Verified edge behavior under asymmetric lane loads.",
    ],
    role: "Project Contributor — optimization logic and system modeling.",
    designDecisions: [
      "Enforced strict minimum/maximum green bounds so minor lanes are never starved.",
    ],
    challengesAndTradeoffs: [
      "Balancing aggregate throughput against per-approach fairness.",
    ],
    resultsAndEvidence: [
      "Documented prototype included in portfolio engineering archive (detailed benchmark metrics omitted where unverified).",
    ],
    whatWasLearned: [
      "Translating physical constraints and fairness rules into deterministic optimization parameters.",
    ],
    technologies: ["Python", "Optimization Modeling", "Systems Thinking"],
    visualTheme: "finance",
    githubUrl: null,
    liveUrl: null,
    worldTag: "The Lab",
  },
  {
    slug: "cloud-file-storage",
    title: "Encrypted Cloud File Storage",
    shortTitle: "Cloud File Storage",
    subtitle: "Desktop file vault with JavaFX UI, MySQL metadata store, AES encryption, and SHA-256 verification",
    category: "Full-Stack & Systems",
    featured: false,
    year: "2025",
    context: "Software Engineering Project",
    status: "Completed",
    summary:
      "Built a desktop storage application pairing a JavaFX interface and MySQL relational backend with client-side AES encryption and SHA-256 integrity verification.",
    problem:
      "Storing user files in shared databases or remote storage without cryptographic confidentiality and integrity verification exposes sensitive assets.",
    intendedUsers: "Desktop users needing structured file storage with verifiable integrity checks.",
    approach:
      "Wrapped file uploads with AES encryption and SHA-256 checksum generation before indexing metadata in MySQL.",
    architectureSummary:
      "JavaFX Client → AES Encryption + SHA-256 Digest Module → MySQL Storage & Metadata Schema.",
    implementationDetails: [
      "Built desktop user flows in JavaFX.",
      "Integrated MySQL schema for user accounts, file records, and integrity hashes.",
      "Applied AES encryption for stored payloads and SHA-256 for tamper detection.",
    ],
    role: "Developer — JavaFX UI, cryptographic pipeline, and MySQL integration.",
    designDecisions: [
      "Computed SHA-256 digests so file integrity can be verified deterministically upon retrieval.",
    ],
    challengesAndTradeoffs: [
      "Managing key handling cleanly inside a desktop JavaFX lifecycle.",
    ],
    resultsAndEvidence: [
      "Completed functional JavaFX + MySQL encrypted storage application.",
    ],
    whatWasLearned: [
      "Integrating cryptographic primitives cleanly into relational desktop applications.",
    ],
    technologies: ["Java", "JavaFX", "MySQL", "AES", "SHA-256"],
    visualTheme: "systems",
    githubUrl: null,
    liveUrl: null,
    worldTag: "The Archive",
  },
  {
    slug: "everest-textile-erp",
    title: "Everest Textile Mills ERP",
    shortTitle: "Everest Textile ERP",
    subtitle: "Full-stack business operations & resource planning prototype using React, Vite, Express, Prisma & SQLite",
    category: "Full-Stack & Systems",
    featured: false,
    year: "2025",
    context: "Business Systems Build",
    status: "Completed",
    summary:
      "Developed an ERP web application tailored to textile mill operational workflows, combining a fast React/Vite interface with a type-safe Prisma and SQLite backend.",
    problem:
      "Traditional manufacturing operations often rely on disconnected spreadsheets for inventory, orders, and mill-floor tracking.",
    intendedUsers: "Operations coordinators and mill administrators needing unified relational record tracking.",
    approach:
      "Modeled core operational entities in Prisma over SQLite, exposed through an Express API and clean React + Vite dashboard.",
    architectureSummary:
      "React + Vite Frontend → Node.js & Express API → Prisma ORM → SQLite Relational Database.",
    implementationDetails: [
      "Built a responsive operational interface with React and Vite.",
      "Implemented REST API endpoints in Node.js and Express.",
      "Modeled relational data schemas with Prisma ORM and SQLite.",
    ],
    role: "Full-Stack Developer — schema modeling, API routes, and operational frontend.",
    designDecisions: [
      "Selected Prisma + SQLite for rapid schema iteration, strong query clarity, and zero-ops portability.",
    ],
    challengesAndTradeoffs: [
      "Translating messy real-world manufacturing workflows into normalized database tables.",
    ],
    resultsAndEvidence: [
      "Completed working full-stack ERP prototype bridging software engineering and business operations.",
    ],
    whatWasLearned: [
      "How operational domain modeling directly determines software usability.",
    ],
    technologies: ["React", "Vite", "Node.js", "Express", "Prisma", "SQLite"],
    visualTheme: "systems",
    githubUrl: null,
    liveUrl: null,
    worldTag: "The Operations Room",
  },
];

export const missions: MissionEntry[] = [
  {
    id: "trinetra-2025",
    title: "AI for Farmers — Team Trinetra",
    event: "AI Climate Change Hackathon 2025",
    year: "2025",
    status: "Finalist · Top 19 among 1,100+ participants/teams*",
    teamContext: "Multidisciplinary hackathon squad — Team Trinetra",
    problemStatement:
      "How can autonomous ground-level sensing and crop-related AI bring accessible environmental monitoring to agricultural workflows?",
    contributions: [
      "Contributed to the ESP32 rover system concept integrating GPS waypoint navigation, environmental sensors, and camera/servo control.",
      "Supported data flow from field sensors into crop-related AI analysis and a web viewing interface.",
    ],
    challenges: [
      "Coordinating hardware sensors, waypoint navigation, and software telemetry within tight hackathon deadlines.",
      "Translating raw sensor feeds into an understandable web interface for evaluation.",
    ],
    outcome:
      "Selected as a Finalist (top 19 among more than 1,100 participants/teams per project context; exact ranking category marked for final verification).",
    projectSlug: "ai-for-farmers",
    hasRoverVisualization: true,
    note: "*Confirm whether the 1,100+ denominator refers to registered individuals or teams before formal external publication.",
  },
  {
    id: "tron-2026",
    title: "NeuroGuard-Edge",
    event: "TRON Programming Contest 2026",
    year: "2026",
    status: "International Competition Architecture",
    teamContext: "Multidisciplinary hardware & software team (embedded, RTOS, edge AI, requirements)",
    problemStatement:
      "How can an offline, cloud-free intraoperative monitor process 11 physiological signals reliably on constrained embedded hardware?",
    contributions: [
      "Contributed to the multiparameter system architecture, edge AI multi-model pipeline, and model fusion strategy.",
      "Worked on real-time task coordination, NPU scheduling, and UART data schema specifications.",
      "Authored product requirements and technical test documentation for the team.",
    ],
    challenges: [
      "Coordinating RTOS determinism on μT-Kernel 3.0 with multi-model NPU inference on STM32N6570-DK.",
      "Aligning embedded firmware, AI modeling, and testing documentation across team members.",
    ],
    outcome:
      "Delivered a cohesive technical architecture, UART schema specification, PRD, and test plan for an international engineering competition.",
    projectSlug: "neuroguard-edge",
    hasArchitectureVisualization: true,
    note: "Individual team member roster omitted until final team roster confirmation.",
  },
  {
    id: "sinhagad-2026",
    title: "National Hackathon Finalist",
    event: "Sinhagad Hackathon 2026",
    year: "2026",
    status: "National Finalist",
    teamContext: "National hackathon team collaboration",
    problemStatement:
      "Editable placeholder: Add verified problem statement and project focus in src/data/portfolio.ts.",
    contributions: [
      "Verified resume credential: Finalist at Sinhagad Hackathon 2026.",
      "Additional project title, rank, and role details intentionally left configurable rather than invented.",
    ],
    challenges: [
      "Rapid problem scoping, team coordination, and solution delivery under national hackathon constraints.",
    ],
    outcome: "Achieved Finalist recognition at Sinhagad Hackathon 2026.",
    note: "Project name, exact award tier, and problem statement are left blank in config until supplied.",
  },
];

export const operationsStages: OperationsStage[] = [
  {
    id: "understand",
    step: "01",
    title: "Understand",
    involves:
      "Mapping user pain points, business context, technical constraints, and stakeholder expectations before proposing changes.",
    skills: ["Structured Analysis", "Requirements Discovery", "System Thinking"],
    supportingExperience:
      "Implementation Operations Intern at ParentPay & PRD authoring for NeuroGuard-Edge.",
    lesson:
      "Most downstream rework happens when teams jump to solutions before agreeing on the underlying problem.",
  },
  {
    id: "align",
    step: "02",
    title: "Align",
    involves:
      "Connecting technical teams, operational stakeholders, and client-facing needs through shared language and expectations.",
    skills: ["Client-Related Communication", "Cross-Functional Coordination", "Technical Translation"],
    supportingExperience:
      "Client-related coordination at ParentPay and multidisciplinary work across hardware/AI teams.",
    lesson:
      "Being fluent in both engineering detail and operational clarity prevents silent miscommunication.",
  },
  {
    id: "plan",
    step: "03",
    title: "Plan",
    involves:
      "Breaking ambiguous goals into PRDs, TRDs, interface schemas, milestones, and verifiable test criteria.",
    skills: ["PRDs & TRDs", "Documentation", "Workflow Architecture"],
    supportingExperience:
      "Authored PRD, technical test documentation, and UART schemas for NeuroGuard-Edge.",
    lesson:
      "Good documentation is an execution accelerator, not bureaucratic overhead.",
  },
  {
    id: "execute",
    step: "04",
    title: "Execute",
    involves:
      "Coordinating dependencies, unblocking implementation steps, and shipping clean software or operational deliverables.",
    skills: ["Implementation Coordination", "Full-Stack Delivery", "Agile Concepts"],
    supportingExperience:
      "Delivered production web apps (InLighnX), layered Python systems (WeIntern), and IEEE web stewardship.",
    lesson:
      "Reliability in small handoffs builds trust across the entire project lifecycle.",
  },
  {
    id: "measure",
    step: "05",
    title: "Measure",
    involves:
      "Evaluating outcomes against clear metrics—from MAE/RMSE/R² in ML to operational checklists and error diagnostics.",
    skills: ["Analytical Problem-Solving", "Data Analysis", "Model & Process Evaluation"],
    supportingExperience:
      "Stock Market Predictor evaluation suite and Deloitte Data Analytics Job Simulation.",
    lesson:
      "Honest measurement distinguishes real progress from surface-level activity.",
  },
  {
    id: "improve",
    step: "06",
    title: "Improve",
    involves:
      "Synthesizing lessons learned, tightening feedback loops, and refining workflows for the next iteration.",
    skills: ["Iterative Refinement", "Post-Implementation Review", "Process Thinking"],
    supportingExperience:
      "Iterative progression across internships, hackathons, and student branch operations.",
    lesson:
      "Systems get stronger when operational feedback flows directly back into design.",
  },
];

export const futureDirections = [
  "Business Operations",
  "Strategy & Operations",
  "Business Analytics",
  "Product Operations",
  "Implementation Consulting",
  "Technology-Enabled Problem-Solving",
];

export const skillNodes: SkillNode[] = [
  // Programming
  { id: "java", name: "Java", category: "Programming", projectSlugs: ["cloud-file-storage"], contextNote: "Object-oriented systems & desktop apps" },
  { id: "python", name: "Python", category: "Programming", projectSlugs: ["neuroguard-edge", "dental-ai", "stock-market-predictor", "student-management-system", "smart-intersection-optimizer"], contextNote: "ML pipelines, backend APIs & modular CLI systems" },
  { id: "javascript", name: "JavaScript", category: "Programming", projectSlugs: ["realtime-chat-app", "everest-textile-erp", "dental-ai"], contextNote: "Interactive web frontends & Node.js services" },
  { id: "sql", name: "SQL", category: "Programming", projectSlugs: ["cloud-file-storage", "everest-textile-erp"], contextNote: "Relational schemas & operational queries" },

  // Web & Backend
  { id: "react", name: "React.js", category: "Web & Backend", projectSlugs: ["dental-ai", "realtime-chat-app", "everest-textile-erp"], contextNote: "Interactive diagnostic & operational interfaces" },
  { id: "nodejs", name: "Node.js & Express.js", category: "Web & Backend", projectSlugs: ["realtime-chat-app", "everest-textile-erp"], contextNote: "REST services & real-time servers" },
  { id: "fastapi", name: "FastAPI", category: "Web & Backend", projectSlugs: ["dental-ai"], contextNote: "Serving multi-stage ML pipelines" },
  { id: "rest", name: "REST APIs & Socket.IO", category: "Web & Backend", projectSlugs: ["realtime-chat-app", "dental-ai", "everest-textile-erp"], contextNote: "Client-server & bidirectional messaging" },
  { id: "jwt", name: "JWT & Auth Flows", category: "Web & Backend", projectSlugs: ["realtime-chat-app"], contextNote: "Token auth & bcrypt credential security" },
  { id: "css", name: "HTML, CSS & Tailwind CSS", category: "Web & Backend", projectSlugs: ["realtime-chat-app", "everest-textile-erp", "dental-ai"], contextNote: "Responsive UI & IEEE webmaster maintenance" },

  // ML & Data
  { id: "sklearn", name: "Scikit-learn", category: "ML & Data", projectSlugs: ["dental-ai", "stock-market-predictor"], contextNote: "Regression, classification, PCA & clustering" },
  { id: "deeplearning", name: "1D-CNN, ResNet & LSTM", category: "ML & Data", projectSlugs: ["neuroguard-edge"], contextNote: "Temporal & signal-level edge AI architectures" },
  { id: "data-libs", name: "Pandas, NumPy & Matplotlib", category: "ML & Data", projectSlugs: ["stock-market-predictor", "dental-ai"], contextNote: "EDA, data prep & quantitative evaluation" },
  { id: "plotly", name: "Plotly Dash & Tableau", category: "ML & Data", projectSlugs: ["stock-market-predictor"], contextNote: "Interactive analytical dashboards" },
  { id: "timeseries", name: "EDA, Feature Engineering & Time-Series", category: "ML & Data", projectSlugs: ["stock-market-predictor"], contextNote: "RSI/MACD signals & MAE/RMSE/R² evaluation" },

  // Embedded & Edge AI
  { id: "stm32", name: "STM32 & STM32Cube.AI", category: "Embedded & Edge AI", projectSlugs: ["neuroguard-edge"], contextNote: "On-device NPU deployment on STM32N6570-DK" },
  { id: "rtos", name: "μT-Kernel 3.0 RTOS", category: "Embedded & Edge AI", projectSlugs: ["neuroguard-edge"], contextNote: "Real-time task scheduling & IPC" },
  { id: "interfaces", name: "SPI / UART & Task Scheduling", category: "Embedded & Edge AI", projectSlugs: ["neuroguard-edge", "ai-for-farmers"], contextNote: "Hardware data schemas & sensor buses" },
  { id: "edge-infer", name: "On-Device Inference & m2cgen", category: "Embedded & Edge AI", projectSlugs: ["neuroguard-edge", "ai-for-farmers"], contextNote: "Cloud-free model execution" },

  // Databases & Infrastructure
  { id: "databases", name: "MongoDB, MySQL & Firebase", category: "Databases & Infrastructure", projectSlugs: ["realtime-chat-app", "cloud-file-storage", "everest-textile-erp"], contextNote: "Document & relational persistence" },
  { id: "devtools", name: "Git, GitHub, Maven & VS Code", category: "Databases & Infrastructure", projectSlugs: ["neuroguard-edge", "cloud-file-storage", "realtime-chat-app"], contextNote: "Version control & build tooling" },
  { id: "cloud", name: "AWS Fundamentals & Vercel CI/CD", category: "Databases & Infrastructure", projectSlugs: ["realtime-chat-app"], contextNote: "Deployment pipelines & cloud fundamentals" },

  // Product & Execution
  { id: "docs", name: "Requirements, PRDs & TRDs", category: "Product & Execution", projectSlugs: ["neuroguard-edge"], contextNote: "Technical specifications & test plans" },
  { id: "ops", name: "Coordination, Analysis & Client Work", category: "Product & Execution", projectSlugs: ["everest-textile-erp"], contextNote: "ParentPay Implementation Operations internship" },
  { id: "agile", name: "Agile Concepts & Structured Problem-Solving", category: "Product & Execution", projectSlugs: ["neuroguard-edge", "dental-ai", "ai-for-farmers"], contextNote: "Team execution across sprints & hackathons" },
];

export const credentials: CredentialItem[] = [
  {
    id: "ach-climate-2025",
    kind: "achievement",
    title: "Finalist — AI Climate Change Hackathon 2025",
    issuer: "Team Trinetra · Top 19 among 1,100+ participants/teams (confirm category)",
    date: "2025",
    credentialUrl: null,
  },
  {
    id: "ach-sinhagad-2026",
    kind: "achievement",
    title: "Finalist — Sinhagad Hackathon 2026",
    issuer: "National Hackathon Recognition",
    date: "2026",
    credentialUrl: null,
  },
  {
    id: "cert-ai",
    kind: "certification",
    title: "Artificial Intelligence",
    issuer: "Programming Hub",
    date: null,
    credentialUrl: null,
  },
  {
    id: "cert-web",
    kind: "certification",
    title: "Web Development",
    issuer: "Udemy",
    date: null,
    credentialUrl: null,
  },
  {
    id: "cert-blockchain",
    kind: "certification",
    title: "Blockchain Development",
    issuer: "Udemy",
    date: null,
    credentialUrl: null,
  },
  {
    id: "cert-aws",
    kind: "certification",
    title: "Cloud Computing with AWS",
    issuer: "Internshala",
    date: null,
    credentialUrl: null,
  },
  {
    id: "cert-deloitte",
    kind: "certification",
    title: "Deloitte Australia Data Analytics Job Simulation",
    issuer: "Deloitte / Forage",
    date: "June 2025",
    credentialUrl: null,
  },
];

export const spokenLanguages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Spoken / Conversational" },
  { name: "Gujarati", level: "Spoken / Conversational" },
  { name: "Marathi", level: "Spoken / Conversational" },
];

export const interests: InterestItem[] = [
  {
    id: "trekking",
    title: "Trekking & Outdoor Exploration",
    subtitle: "Sahyadri ridges, endurance & perspective",
    reflection:
      "Getting away from screens onto trails teaches patience, pacing, and reading terrain—a quiet counterbalance to debugging systems.",
    tag: "FIELD",
    imageSrc: null,
    imageAlt: "Illustrative topographic elevation contours representing Sahyadri trekking",
    visualPattern: "topography",
  },
  {
    id: "photography",
    title: "Photography & Visual Storytelling",
    subtitle: "Framing light, geometry & quiet moments",
    reflection:
      "Training an eye for composition and restraint influences how I structure interfaces, spacing, and narrative flow.",
    tag: "VISUAL",
    imageSrc: null,
    imageAlt: "Illustrative camera aperture and framing grid graphic",
    visualPattern: "aperture",
  },
  {
    id: "product-ideas",
    title: "Exploring New Product & Personal AI Concepts",
    subtitle: "Sketches, workflows & human-centered tools",
    reflection:
      "Tinkering with ideas for personal AI assistants, calmer productivity systems, and tools that bridge technical depth with everyday usefulness.",
    tag: "CONCEPT",
    imageSrc: null,
    imageAlt: "Illustrative product architecture blueprint graphic",
    visualPattern: "blueprint",
  },
  {
    id: "design-tech",
    title: "Learning New Technologies & Digital Craft",
    subtitle: "Interaction experiments & systems curiosity",
    reflection:
      "Exploring emerging engineering patterns, interactive graphics, and how thoughtful design turns raw capability into clarity.",
    tag: "CRAFT",
    imageSrc: null,
    imageAlt: "Illustrative orbital motion diagram representing design experimentation",
    visualPattern: "orbit",
  },
];

export const frontierItems: FrontierItem[] = [
  {
    id: "useful-ai",
    title: "Building More Useful AI-Powered Products",
    state: "Building",
    theme: "Applied Intelligence",
    description:
      "Moving beyond standalone notebooks toward reliable, well-structured tools where AI components sit inside clear interfaces and real workflows.",
  },
  {
    id: "complex-implementation",
    title: "Understanding How Complex Products Are Implemented",
    state: "Building",
    theme: "Implementation & Execution",
    description:
      "Deepening hands-on experience in requirements, coordination, client communication, and operational delivery through implementation work.",
  },
  {
    id: "biz-ops",
    title: "Business & Operational Problem-Solving",
    state: "Exploring",
    theme: "Operations & Strategy",
    description:
      "Studying how analytics, process design, and technical literacy intersect in business operations, product operations, and strategy roles.",
  },
  {
    id: "user-systems",
    title: "Designing Systems That Connect Technology With Real Users",
    state: "Exploring",
    theme: "Product Systems",
    description:
      "Exploring human-centered interfaces and operational workflows that reduce cognitive load for both technical and non-technical teams.",
  },
  {
    id: "personal-ai",
    title: "Long-Term Personal AI Companion Concept",
    state: "On the horizon",
    theme: "Future Research Concept",
    description:
      "An ongoing exploratory concept for a thoughtful, privacy-conscious personal assistant that organizes context, notes, and learning over time.",
  },
];
