export const personalInfo = {
  name: "Kushal Gupta",
  role: "AI & Machine Learning Engineer",
  location: "India",
  email: "kushalgupta20004@gmail.com",
  phone: "+91-6350154238",
  github: "https://github.com/Kushalgupta02",
  githubUsername: "Kushalgupta02",
  linkedin: "https://linkedin.com/in/kushalgupta2114",
  linkedinUsername: "kushalgupta2114",
  resumeUrl: "/Kushal_Gupta_Resume.pdf",
  status: "Available for AI/ML & Engineering Roles",
};

export const heroMetrics = [
  { value: "97.6%", label: "Vision Accuracy", detail: "GrievSetu Multimodal" },
  { value: "90.2%", label: "Test Accuracy", detail: "NeuroMap 4-Class MRI" },
  { value: "8.64", label: "UPES CGPA", detail: "B.Tech CSE (AIML)" },
  { value: "AIR 739", label: "Coding World Cup", detail: "By Coding Ninja" },
];

export const heroTerminal = {
  command: "kushal.getProfile()",
  output: {
    status: "Active & Building",
    coreFocus: ["Deep Learning", "Computer Vision", "Multimodal AI", "RAG & LLM Agents"],
    activeStack: ["Python", "TensorFlow", "PyTorch", "FastAPI", "React", "OpenCV"],
    currentGoal: "Building explainable, production-ready AI solutions",
  },
};

export const aboutContent = {
  headline: "Engineering Intelligent Systems from Mathematical Foundation to Deployed Reality",
  paragraphs: [
    "I am an AI and Machine Learning Engineer pursuing B.Tech in Computer Science Engineering (AIML) at UPES, Dehradun (CGPA: 8.64/10.0). My work centers on building end-to-end, high-precision AI systems that bridge deep learning research with production software architecture.",
    "During my Machine Learning Internship at IBM, I developed an AI-based brain tumor detection solution using a hybrid segmentation pipeline and an EfficientNet-B3 classifier achieving 90% accuracy, backed by Grad-CAM explainability and a Flask web service for real-time model inference.",
    "My engineering philosophy prioritizes precision, explainability, and clean modular code. Whether training multimodal neural networks with BiLSTM and CBAM attention mechanisms or architecting RAG pipelines with LangChain and LangGraph, I build systems designed to solve tangible problems.",
  ],
  pillars: [
    {
      title: "Deep Learning & Vision",
      desc: "5-stage image segmentation pipelines, CLAHE, watershed algorithms, and CNN architectures like EfficientNet-B3.",
    },
    {
      title: "Multimodal & NLP",
      desc: "Dual-stream classification architectures, BiLSTM, CBAM attention mechanisms, and feature fusion.",
    },
    {
      title: "Generative AI & Agents",
      desc: "Oracle OCI Certified Generative AI Professional; building LLM agents and RAG pipelines with LangChain & LangGraph.",
    },
    {
      title: "End-to-End Deployment",
      desc: "Turning research into scalable REST APIs with FastAPI, Flask microservices, and reactive user interfaces.",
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
    period: "June 2026 – July 2026",
    badge: "Internship",
    summary: "Engineered deep learning diagnostics with explainable AI for medical neuroimaging.",
    contributions: [
      "Architected an AI-based brain tumor detection system integrating a hybrid image segmentation pipeline with an EfficientNet-B3 classifier, achieving 90% classification accuracy across complex MRI scans.",
      "Implemented Grad-CAM (Gradient-weighted Class Activation Mapping) explainability to visually illuminate neural attention areas, giving clinicians interpretable diagnostic transparency.",
      "Built and deployed a Flask-based web application for automated model inference, handling image preprocessing, validation, and real-time visualization.",
      "Applied advanced data augmentation, adaptive histogram equalization, and evaluation workflows to prevent overfitting on clinical data.",
    ],
    technologies: ["Python", "TensorFlow", "EfficientNet-B3", "Grad-CAM", "Flask", "OpenCV", "NumPy"],
  },
];

export interface Project {
  name: string;
  tagline: string;
  category: "Computer Vision" | "Multimodal AI" | "Full-Stack AI";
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
    name: "GrievSetu",
    tagline: "AI-Powered Multimodal Grievance Management System",
    category: "Multimodal AI",
    metrics: [
      { label: "Image Classification", value: "97.6%" },
      { label: "Text Classification", value: "93.0%" },
      { label: "Architecture", value: "Multimodal" },
    ],
    description:
      "A comprehensive AI platform that classifies and routes citizen grievances by analyzing both text complaints and uploaded images through synchronized deep learning models.",
    problem:
      "Public grievance portals suffer from massive submission backlogs, inaccurate manual routing, and vague textual complaints that lead to delays and misallocation of administrative resources.",
    solution:
      "GrievSetu introduces a multimodal classification pipeline pairing BiLSTM with CBAM (Convolutional Block Attention Module) for text representation, alongside a vision model for photo evidence, achieving automated routing accuracy over 97%.",
    architecture: [
      "Multimodal Input Ingestion (Text + Image)",
      "BiLSTM + CBAM Text Analysis Pipeline",
      "Convolutional Feature Extractor for Images",
      "FastAPI Asynchronous Microservice",
      "React.js Interactive Citizen Dashboard",
    ],
    features: [
      "Dual-stream classification handling both descriptive text and visual evidence",
      "93% NLP accuracy with BiLSTM and CBAM attention mechanisms",
      "97.6% image accuracy for automated issue categorization",
      "Automated dataset generation and preprocessing pipeline",
      "FastAPI asynchronous REST backend with end-to-end evaluation metrics",
      "Modern React user interface for seamless citizen complaint filing and tracking",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React.js",
      "TensorFlow",
      "BiLSTM",
      "CBAM",
      "REST API",
      "JavaScript",
      "HTML5/CSS3",
    ],
    github: "https://github.com/Kushalgupta02/GrievSetu",
    featured: true,
  },
  {
    name: "NeuroMap",
    tagline: "Brain Tumor Detection & Explainable Diagnostic System",
    category: "Computer Vision",
    metrics: [
      { label: "4-Class Accuracy", value: "90.2%" },
      { label: "Segmentation", value: "5-Stage" },
      { label: "Explainability", value: "Grad-CAM" },
    ],
    description:
      "An advanced medical imaging system featuring a five-stage computer vision segmentation pipeline and fine-tuned EfficientNet-B3 classifier for 4-class brain tumor classification with visual explainability.",
    problem:
      "Interpreting brain MRI scans is time-critical and vulnerable to observer fatigue. Traditional deep learning classifiers function as 'black boxes', lacking the transparency required for clinical adoption.",
    solution:
      "NeuroMap combines a rigorous 5-stage mathematical segmentation pipeline to isolate regions of interest before feeding them into an EfficientNet-B3 network, layered with Grad-CAM heatmaps for verified clinical interpretability.",
    architecture: [
      "Stage 1: Contrast Limited Adaptive Histogram Equalization (CLAHE)",
      "Stage 2: Dual-Threshold Fusion for skull stripping",
      "Stage 3: Marker-Controlled Watershed Segmentation",
      "Stage 4: Convex Hull Contour Smoothing",
      "Stage 5: EfficientNet-B3 Fine-Tuning & Grad-CAM Visual Heatmaps",
    ],
    features: [
      "Five-stage vision pipeline: CLAHE, dual-threshold fusion, watershed, convex hull",
      "90.2% test accuracy across 4 distinct tumor classes on brain MRI datasets",
      "Fine-tuned EfficientNet-B3 architecture optimized for segmented medical imagery",
      "Grad-CAM heatmaps overlaying model attention directly onto MRI scans",
      "Preprocessing robustness designed to generalize across varied scanner contrasts",
    ],
    techStack: [
      "Python",
      "OpenCV",
      "TensorFlow",
      "EfficientNet-B3",
      "Grad-CAM",
      "Computer Vision",
      "Scikit-image",
    ],
    github: "https://github.com/Kushalgupta02/Brain-tumour",
    featured: true,
  },
];

export interface SkillGroup {
  title: string;
  iconName: string;
  skills: { name: string; highlight?: boolean }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Machine Learning",
    iconName: "Brain",
    skills: [
      { name: "Machine Learning", highlight: true },
      { name: "Deep Learning", highlight: true },
      { name: "Computer Vision", highlight: true },
      { name: "Natural Language Processing", highlight: true },
      { name: "Generative AI", highlight: true },
      { name: "Retrieval-Augmented Generation (RAG)", highlight: true },
      { name: "Prompt Engineering" },
      { name: "Explainable AI (Grad-CAM)" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    iconName: "Cpu",
    skills: [
      { name: "TensorFlow", highlight: true },
      { name: "PyTorch", highlight: true },
      { name: "Keras" },
      { name: "OpenCV", highlight: true },
      { name: "Scikit-learn" },
      { name: "LangChain", highlight: true },
      { name: "LangGraph", highlight: true },
      { name: "EfficientNet" },
      { name: "BiLSTM & CBAM" },
    ],
  },
  {
    title: "Full-Stack & Web Services",
    iconName: "Layers",
    skills: [
      { name: "FastAPI", highlight: true },
      { name: "Flask", highlight: true },
      { name: "React.js", highlight: true },
      { name: "REST APIs", highlight: true },
      { name: "HTML5 & CSS3" },
      { name: "JavaScript" },
      { name: "TypeScript" },
    ],
  },
  {
    title: "Languages & Databases",
    iconName: "Code",
    skills: [
      { name: "Python", highlight: true },
      { name: "Java", highlight: true },
      { name: "MySQL", highlight: true },
      { name: "SQL Data Modeling" },
    ],
  },
  {
    title: "Tools, Systems & Workflows",
    iconName: "Wrench",
    skills: [
      { name: "Git", highlight: true },
      { name: "GitHub", highlight: true },
      { name: "Dataset Pipelines" },
      { name: "Model Evaluation" },
      { name: "Data Preprocessing" },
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
    degree: "B.Tech in Computer Science & Engineering (AIML)",
    location: "Dehradun, Uttarakhand, India",
    period: "2023 – 2027",
    grade: "CGPA: 8.64 / 10.0",
    highlights: [
      "Specialization in Artificial Intelligence and Machine Learning",
      "Hands-on research in Computer Vision, Medical Imaging, and Deep Learning pipelines",
      "Active participant in hackathons, sustainability summits, and competitive programming",
    ],
  },
  {
    institution: "Prince Uch Madhyamik Vidhyalaya",
    degree: "Senior Secondary Education (Class XII – CBSE)",
    location: "Sikar, Rajasthan, India",
    period: "April 2021 – July 2022",
    grade: "Percentage: 87.6%",
    highlights: ["Strong foundation in Mathematics, Physics, and Computer Science"],
  },
];

export interface Achievement {
  title: string;
  issuer: string;
  year: string;
  category: "Certification" | "Competition" | "Hackathon" | "Academic";
  description: string;
}

export const achievementsList: Achievement[] = [
  {
    title: "OCI Generative AI Professional",
    issuer: "Oracle",
    year: "2025",
    category: "Certification",
    description: "Industry-standard certification validating expertise in LLM architectures, fine-tuning, RAG, and OCI GenAI services.",
  },
  {
    title: "OCI AI Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    category: "Certification",
    description: "Comprehensive credential covering AI concepts, machine learning fundamentals, and cloud AI infrastructure.",
  },
  {
    title: "Advanced Learning Algorithms",
    issuer: "Stanford University (Coursera)",
    year: "2024",
    category: "Certification",
    description: "In-depth coursework taught by Andrew Ng covering neural networks, decision trees, ensemble learning, and model optimization.",
  },
  {
    title: "Deloitte Data Analytics Job Simulation",
    issuer: "Forage",
    year: "2024",
    category: "Academic",
    description: "Applied data classification logic, analytical reasoning, and Excel-based processing to solve enterprise business scenarios.",
  },
  {
    title: "All India Rank (AIR) 739 — Coding World Cup",
    issuer: "Coding Ninja",
    year: "2023",
    category: "Competition",
    description: "Ranked 739 nationwide among tens of thousands of competitive programmers across data structures and algorithmic challenges.",
  },
  {
    title: "Smart India Hackathon (SIH) 2025 — External Round Selection",
    issuer: "Government of India / SIH",
    year: "2025",
    category: "Hackathon",
    description: "Selected for the external idea submission round of India's premier national hackathon after clearing university internal rounds.",
  },
  {
    title: "Third Place — Living Lab Documentary",
    issuer: "Sustainability Cluster, UPES",
    year: "2024",
    category: "Academic",
    description: "Recognized at the Living Lab Summit 2024 for technical documentation and multimedia storytelling on sustainable systems.",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Honours", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];
