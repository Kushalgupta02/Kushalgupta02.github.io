export const personalInfo = {
  name: "Kushal Gupta",
  role: "Software Engineer | Backend & Full-Stack Developer",
  location: "India",
  email: "kushalgupta20004@gmail.com",
  phone: "+91-6350154238",
  github: "https://github.com/Kushalgupta02",
  githubUsername: "Kushalgupta02",
  linkedin: "https://www.linkedin.com/in/kushalgupta2114",
  linkedinUsername: "kushalgupta2114",
  website: "https://kushalgupta02.github.io",
  resumeUrl: "/Kushal_Gupta_Resume.pdf",
  status: "Open to Software & AI Engineering Roles",
};

export const heroMetrics = [
  { value: "250+", label: "DSA Problems Solved", detail: "Java & Python · LeetCode" },
  { value: "12.95x", label: "PRM Query Speedup", detail: "MediRoute · <0.01s Refresh" },
  { value: "8.64", label: "UPES CGPA", detail: "B.Tech CSE (AIML) '27" },
  { value: "AIR 739", label: "Coding World Cup", detail: "Coding Ninja · 2023" },
];

export const heroTerminal = {
  command: "kushal.getProfile()",
  output: {
    status: "Open to SWE & Backend Roles",
    coreFocus: ["Backend APIs", "Full-Stack Web", "Applied AI", "Robotics Planning"],
    activeStack: ["Python", "Java", "TypeScript", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
    research: "ICT4SD 2026 Conference Paper Author",
  },
};

export const aboutContent = {
  headline: "Engineering Scalable Backend Systems, Full-Stack Platforms & Applied AI",
  paragraphs: [
    "I am a Computer Science Engineering (AIML) undergraduate at UPES, Dehradun (CGPA: 8.64/10.0) and a former Machine Learning Intern at IBM, specializing in backend development, RESTful API design, full-stack web engineering, and object-oriented programming in Python, Java, and TypeScript.",
    "I build containerized FastAPI and Flask microservices, Next.js and React interfaces, and normalized relational schemas in PostgreSQL and MySQL — spanning an asynchronous AI HR Shortlisting Agent, a 20+ endpoint multimodal governance platform (GrievSetu), an autonomous hospital robot motion planner (MediRoute), and a 26-class Java Swing library system.",
    "My work is backed by 250+ Data Structures and Algorithms problems solved across Java and Python, published conference research at ICT4SD 2026, and practical DevOps automation with Docker Compose and GitHub Actions CI/CD.",
  ],
  pillars: [
    {
      title: "Backend & REST APIs",
      desc: "FastAPI, Flask, async SQLAlchemy, Alembic migrations, Pydantic validation, JWT authentication, and RBAC.",
    },
    {
      title: "Full-Stack & Databases",
      desc: "Next.js, React.js (Vite/TypeScript), Tailwind CSS, PostgreSQL, MySQL, SQLite, and normalized schema design.",
    },
    {
      title: "Applied AI & Motion Planning",
      desc: "Hybrid deep learning, batch PDF/DOCX pipelines, Grad-CAM explainability, and PRM robotics path planning.",
    },
    {
      title: "CS Fundamentals & DevOps",
      desc: "250+ DSA problems solved, modular OOP in Java & Python, Docker Compose, GitHub Actions CI/CD, and unittest.",
    },
  ],
};

export interface Experience {
  organization: string;
  role: string;
  duration: string;
  period: string;
  location?: string;
  badge: string;
  summary: string;
  contributions: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    organization: "IBM",
    role: "Machine Learning Intern",
    duration: "8 Weeks",
    period: "Jun 2026 – Jul 2026",
    badge: "Internship",
    summary:
      "Engineered a Flask REST API and modular Python backend endpoints for automated MRI validation, multi-stage segmentation, and real-time explainable inference.",
    contributions: [
      "Engineered a Flask REST API and web application for automated MRI upload validation, OpenCV preprocessing, and real-time inference serving.",
      "Integrated a multi-stage image segmentation pipeline and Grad-CAM visual overlay generation into modular Python backend endpoints.",
      "Connected deep learning MRI classification workflows into a clean, interpretable web interface for end-to-end diagnostic visualization.",
    ],
    technologies: ["Python", "Flask", "REST API", "OpenCV", "Grad-CAM", "EfficientNet-B3", "Deep Learning"],
  },
];

export interface Project {
  name: string;
  tagline: string;
  period: string;
  category: "Full-Stack AI" | "Backend & ML" | "Robotics & Algorithms" | "Computer Vision" | "Java & OOP";
  metrics: { label: string; value: string }[];
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  features: string[];
  techStack: string[];
  github: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    name: "AI HR Resume & LinkedIn Shortlisting Agent",
    tagline: "Containerized Asynchronous Recruitment & Candidate Scoring Platform",
    period: "May 2026",
    category: "Full-Stack AI",
    metrics: [
      { label: "Backend", value: "Async FastAPI" },
      { label: "Ingestion", value: "PDF / DOCX" },
      { label: "Stack", value: "Dockerized" },
    ],
    description:
      "A containerized full-stack web application connecting an asynchronous FastAPI and PostgreSQL (asyncpg, Alembic) REST backend to a Next.js TypeScript frontend via Docker Compose for automated candidate evaluation and shortlisting.",
    problem:
      "High-volume hiring pipelines rely on manual resume screening that is slow, inconsistent across formats, and lacks transparent auditability when recruiters adjust candidate scores.",
    solution:
      "Architected an async FastAPI + PostgreSQL service paired with a Next.js TypeScript dashboard, supporting JWT security, batch PDF/DOCX ingestion, score-override audit logging, and ReportLab PDF/JSON shortlist exports.",
    architecture: [
      "Next.js & TypeScript Recruiter Dashboard",
      "Asynchronous FastAPI REST Backend + Pydantic Validation",
      "PostgreSQL + Async SQLAlchemy (asyncpg) & Alembic Migrations",
      "JWT Authentication (python-jose, bcrypt) & Audit Logging",
      "Batch PDF/DOCX Ingestion (PyMuPDF, pdfplumber, python-docx) & ReportLab Exports",
    ],
    features: [
      "Containerized multi-service orchestration via Docker Compose",
      "JWT authentication (python-jose, bcrypt) and score-override audit trail logging",
      "Batch PDF & DOCX ingestion with PyMuPDF, pdfplumber, and python-docx",
      "Automated ReportLab PDF and structured JSON shortlist report generation",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Async SQLAlchemy",
      "Alembic",
      "Next.js",
      "TypeScript",
      "Docker Compose",
    ],
    github: "https://github.com/Kushalgupta02/AI-HR-Agent",
    featured: true,
  },
  {
    name: "GrievSetu",
    tagline: "Multimodal Grievance Management Platform",
    period: "Jun 2026",
    category: "Backend & ML",
    metrics: [
      { label: "REST API", value: "20+ Endpoints" },
      { label: "Conflict Flag", value: ">0.80 Conf." },
      { label: "Architecture", value: "Dual Portal" },
    ],
    description:
      "Dual React (Vite) portals for citizens and administrators backed by 20+ FastAPI REST endpoints, SQLAlchemy ORM (MySQL/SQLite), PyJWT token-version invalidation, and multimodal deep learning routing.",
    problem:
      "Civic grievance portals face massive complaint backlogs, slow manual department routing, and a lack of confidence validation and SLA escalation workflows.",
    solution:
      "Developed citizen and admin React portals powered by 20+ FastAPI endpoints with automated department routing, SLA/priority rules, confidence conflict flagging (>0.80), paginated date filtering, 24-hour scheduled deletion, and streaming .xlsx exports.",
    architecture: [
      "Dual React (Vite) Portals — Citizen Submission & Admin Console",
      "20+ FastAPI REST Endpoints with PyJWT Token-Version Invalidation",
      "SQLAlchemy ORM (MySQL / SQLite) + 24-Hour Scheduled Deletion",
      "Automated Department Routing, SLA Rules & Conflict Flagging (>0.80)",
      "Paginated Date Filtering & Streaming .xlsx Exports (Pandas, OpenPyXL)",
    ],
    features: [
      "20+ FastAPI REST endpoints backed by SQLAlchemy ORM (MySQL/SQLite)",
      "PyJWT token-version invalidation and automated 24-hour scheduled deletion",
      "Automated department routing, SLA/priority rules, and confidence conflict flagging (>0.80)",
      "Paginated date filtering and streaming .xlsx exports via Pandas and OpenPyXL",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React.js (Vite)",
      "MySQL",
      "SQLAlchemy",
      "PyJWT",
      "Pandas",
      "OpenPyXL",
    ],
    github: "https://github.com/Kushalgupta02/Grievsetu",
    featured: true,
  },
  {
    name: "MediRoute",
    tagline: "Autonomous Hospital Delivery Robot Planner",
    period: "Oct 2026",
    category: "Robotics & Algorithms",
    metrics: [
      { label: "Multi-Query", value: "12.95x Speedup" },
      { label: "Doorway Width", value: "100% @ 0.65m" },
      { label: "Graph Refresh", value: "<0.01s" },
    ],
    description:
      "Autonomous hospital delivery robot motion planner implementing Probabilistic Roadmap (PRM) graph construction, cKDTree spatial indexing, Dijkstra shortest-path queries, visibility shortcutting, and a dual 2D/CoppeliaSim planner.",
    problem:
      "Conventional PRM planners struggle with narrow hospital doorways and incur expensive full-graph rebuild penalties whenever dynamic obstacles appear or move.",
    solution:
      "Engineered door-biased PRM sampling and non-destructive dynamic obstacle graph refresh (<0.01s), achieving 100% planning success down to 0.65m doorways and 12.95x speedup across 60 multi-query runs, verified with unittest.",
    architecture: [
      "Probabilistic Roadmap (PRM) with Door-Biased Sampling",
      "SciPy cKDTree Spatial Indexing & NetworkX Graph Representation",
      "Non-Destructive Dynamic Obstacle Edge Refresh (<0.01s)",
      "Dijkstra Shortest-Path Search + Visibility Shortcutting",
      "Dual 2D Simulator & CoppeliaSim ZeroMQ API / OMPL Backend",
    ],
    features: [
      "Non-destructive dynamic obstacle graph refresh in under 0.01 seconds",
      "100% planning success down to 0.65m narrow doorways",
      "12.95x multi-query speedup across 60 benchmarked runs",
      "Dual 2D/CoppeliaSim planner verified with Python unittest suite",
    ],
    techStack: [
      "Python",
      "SciPy (cKDTree)",
      "NetworkX",
      "CoppeliaSim ZeroMQ API",
      "OMPL",
      "unittest",
    ],
    github: "https://github.com/Kushalgupta02/Hospital-Delivery-Robot-PRM",
    featured: true,
  },
  {
    name: "NeuroMap",
    tagline: "Brain Tumor Detection & Explainable Diagnostic System",
    period: "Jun – Jul 2026",
    category: "Computer Vision",
    metrics: [
      { label: "Pipeline", value: "5-Stage Seg." },
      { label: "Explainability", value: "Grad-CAM" },
      { label: "Deployment", value: "Live App" },
    ],
    description:
      "Full-stack medical imaging web application pairing a 5-stage OpenCV MRI segmentation pipeline (CLAHE, dual-threshold fusion, watershed, convex hull) with EfficientNet-B3 classification and real-time Grad-CAM overlays.",
    problem:
      "Brain MRI classification demands isolated regions of interest and transparent visual attention overlays rather than opaque neural network predictions.",
    solution:
      "Built a Flask REST API and interactive diagnostic frontend integrating 5-stage NeuroSeg preprocessing, 4-class tumor classification, severity scoring, and Grad-CAM heatmaps deployed live on Vercel.",
    architecture: [
      "MRI Upload Validation & CLAHE Contrast Normalization",
      "Dual-Threshold Fusion & Marker-Controlled Watershed",
      "Convex Hull Smoothing & EfficientNet-B3 Inference",
      "Grad-CAM Visual Overlay Generation via Flask REST API",
    ],
    features: [
      "5-stage hybrid NeuroSeg segmentation pipeline in OpenCV",
      "4-class classification (Glioma, Meningioma, Pituitary, No Tumor)",
      "Real-time Grad-CAM attention overlays and severity estimation",
    ],
    techStack: [
      "Python",
      "Flask",
      "OpenCV",
      "EfficientNet-B3",
      "Grad-CAM",
      "REST API",
    ],
    github: "https://github.com/Kushalgupta02/Brain-tumour",
    liveUrl: "https://brain-tumour-neuro.vercel.app/",
    featured: false,
  },
  {
    name: "Smart Library Management System",
    tagline: "Modular Java OOP & Normalized MySQL Desktop Application",
    period: "Jun – Dec 2025",
    category: "Java & OOP",
    metrics: [
      { label: "Codebase", value: "26 OOP Classes" },
      { label: "Database", value: "4-Table MySQL" },
      { label: "Security", value: "3-Role RBAC" },
    ],
    description:
      "Multi-role Java Swing desktop application architected across 26 modular OOP classes supporting Role-Based Access Control (Admin, Librarian, Student), borrow/return/reissue workflows, and MySQL persistence via JDBC.",
    problem:
      "Institutional library workflows require strict role boundaries, accurate overdue fine tracking, and resilient SQL database access.",
    solution:
      "Designed a normalized 4-table MySQL relational schema accessed via a singleton JDBC manager featuring connection retry logic, automated schema creation, fine tracking, and SQL JOIN analytical reports.",
    architecture: [
      "26 Modular Java OOP Classes & Custom Swing UI Components",
      "Role-Based Access Control (Admin, Librarian, Student)",
      "Singleton JDBC Manager with Connection Retry & Auto-Schema",
      "Normalized 4-Table MySQL Schema & SQL JOIN Reports",
    ],
    features: [
      "Role-Based Access Control across Admin, Librarian, and Student dashboards",
      "Borrow, return, reissue, book request, and overdue fine tracking workflows",
      "Singleton JDBC connection manager with retry logic and automated schema creation",
    ],
    techStack: [
      "Java",
      "Java Swing",
      "OOP",
      "JDBC",
      "MySQL",
    ],
    github: "https://github.com/Kushalgupta02/Smart-Library-Management-System",
    featured: false,
  },
];

export interface ResearchPaper {
  title: string;
  venue: string;
  type: string;
  year: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export const researchWork: ResearchPaper[] = [
  {
    title: "A Hybrid Deep Learning Approach for Grievance Classification in Digital Governance Systems",
    venue: "ICT4SD 2026",
    type: "Conference Paper",
    year: "2026",
    description:
      "Co-authored and presented conference research applying hybrid deep learning architectures to automated citizen grievance classification for digital governance systems.",
    highlights: [
      "Investigated hybrid deep learning classification pipelines for multi-category civic grievance routing",
      "Presented research methodology and empirical evaluation at ICT4SD 2026",
    ],
    tags: ["Hybrid Deep Learning", "Digital Governance", "Automated Classification", "ICT4SD 2026"],
  },
];

export interface SkillGroup {
  title: string;
  iconName: string;
  skills: { name: string; highlight?: boolean }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    iconName: "Code",
    skills: [
      { name: "Python", highlight: true },
      { name: "Java", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "JavaScript", highlight: true },
      { name: "SQL", highlight: true },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    title: "Backend & Web Frameworks",
    iconName: "Server",
    skills: [
      { name: "FastAPI", highlight: true },
      { name: "Flask", highlight: true },
      { name: "Next.js", highlight: true },
      { name: "React.js", highlight: true },
      { name: "Tailwind CSS" },
      { name: "Pydantic" },
      { name: "RESTful APIs", highlight: true },
      { name: "Microservices" },
    ],
  },
  {
    title: "Databases & ORMs",
    iconName: "Database",
    skills: [
      { name: "PostgreSQL", highlight: true },
      { name: "MySQL", highlight: true },
      { name: "SQLite" },
      { name: "SQLAlchemy (Sync & Async)", highlight: true },
      { name: "Alembic", highlight: true },
      { name: "PyMySQL" },
      { name: "JDBC" },
      { name: "Schema Design" },
    ],
  },
  {
    title: "CS Fundamentals & Security",
    iconName: "Shield",
    skills: [
      { name: "DSA (250+ Solved)", highlight: true },
      { name: "OOP", highlight: true },
      { name: "JWT Authentication", highlight: true },
      { name: "bcrypt" },
      { name: "RBAC", highlight: true },
      { name: "Unit Testing (unittest)" },
    ],
  },
  {
    title: "DevOps & Developer Tools",
    iconName: "Wrench",
    skills: [
      { name: "Docker", highlight: true },
      { name: "Docker Compose", highlight: true },
      { name: "GitHub Actions (CI/CD)", highlight: true },
      { name: "Git & GitHub" },
      { name: "Gunicorn" },
      { name: "ONNX Runtime" },
      { name: "OpenAPI (Swagger)" },
    ],
  },
  {
    title: "Applied AI & Scientific Stack",
    iconName: "Brain",
    skills: [
      { name: "OpenCV", highlight: true },
      { name: "Grad-CAM", highlight: true },
      { name: "SciPy (cKDTree)", highlight: true },
      { name: "NetworkX" },
      { name: "OMPL" },
      { name: "Pandas & OpenPyXL" },
      { name: "PyMuPDF / pdfplumber" },
      { name: "ReportLab" },
    ],
  },
];

export interface Education {
  institution: string;
  degree: string;
  location: string;
  period: string;
  grade?: string;
  highlights?: string[];
}

export const educationList: Education[] = [
  {
    institution: "UPES (University of Petroleum and Energy Studies)",
    degree: "B.Tech CSE (Artificial Intelligence & Machine Learning)",
    location: "Dehradun, Uttarakhand, India",
    period: "2023 – 2027",
    grade: "CGPA: 8.64 / 10.0",
    highlights: [
      "Core coursework in Data Structures, Algorithms, OOP, Database Management Systems, and AI/ML",
      "Co-authored and presented ICT4SD 2026 conference research on hybrid deep learning",
      "Active in national hackathons (SIH 2025) and competitive programming",
    ],
  },
  {
    institution: "Prince Uch Madhyamik Vidhyalaya",
    degree: "Senior Secondary Education (Class XII – CBSE)",
    location: "Sikar, Rajasthan, India",
    period: "Apr 2021 – Jul 2022",
    grade: "87.6%",
    highlights: ["Foundation in Mathematics, Physics, and Computer Science"],
  },
];

export interface Achievement {
  title: string;
  issuer: string;
  year: string;
  category: "Certification" | "Competition" | "Hackathon" | "Academic";
  description: string;
  link?: string;
}

export const achievementsList: Achievement[] = [
  {
    title: "250+ DSA Problems Solved (Java & Python)",
    issuer: "LeetCode & GitHub DSA Repository",
    year: "2026",
    category: "Competition",
    description:
      "Solved 250+ algorithmic and data structure problems across arrays, trees, graphs, dynamic programming, and spatial algorithms.",
    link: "https://github.com/Kushalgupta02/DSA",
  },
  {
    title: "All India Rank (AIR) 739 — Coding World Cup",
    issuer: "Coding Ninja",
    year: "2023",
    category: "Competition",
    description:
      "Achieved All India Rank 739 nationwide in the Coding World Cup 2023 algorithmic programming competition.",
  },
  {
    title: "Smart India Hackathon (SIH) 2025 — External Round Qualifier",
    issuer: "Government of India / SIH",
    year: "2025",
    category: "Hackathon",
    description:
      "Cleared the university internal selection round to qualify for the external round of Smart India Hackathon 2025.",
  },
  {
    title: "OCI Generative AI Professional",
    issuer: "Oracle",
    year: "2025",
    category: "Certification",
    description:
      "Professional certification validating LLM engineering, RAG pipelines, prompt design, and Oracle Cloud Generative AI services.",
  },
  {
    title: "OCI AI Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    category: "Certification",
    description:
      "Credential covering core AI concepts, machine learning workflows, deep learning, and cloud AI foundations.",
  },
  {
    title: "Advanced Learning Algorithms",
    issuer: "Stanford University (Coursera)",
    year: "2024",
    category: "Certification",
    description:
      "Stanford coursework covering neural networks, decision trees, ensemble methods, and model evaluation.",
  },
  {
    title: "Deloitte Data Analytics Job Simulation",
    issuer: "Forage",
    year: "2024",
    category: "Academic",
    description:
      "Applied data classification logic, analytical reasoning, and structured data workflows to business scenarios.",
  },
  {
    title: "Third Place — Living Lab Documentary",
    issuer: "Sustainability Cluster, UPES",
    year: "2024",
    category: "Academic",
    description:
      "Secured 3rd place at the Living Lab Summit 2024 organized by the Sustainability Cluster at UPES.",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
