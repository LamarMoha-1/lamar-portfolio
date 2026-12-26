import { SkillCategory, TechnologyItem, CurrentFocusItem, PhilosophyItem } from '../types/portfolio';

export const skillCategoriesData: SkillCategory[] = [
  {
    category: "Backend Development",
    iconName: "Server",
    skills: [
      "REST API Development",
      "Backend Business Logic",
      "Authentication & JWT",
      "API Integration & Webhooks",
      "Cloud Functions & Serverless",
      "Data Validation & Sanitization",
      "Secure Data Access Policies"
    ]
  },
  {
    category: "Mobile Development",
    iconName: "Smartphone",
    skills: [
      "Swift (iOS)",
      "Flutter & Dart",
      "Responsive Mobile UI",
      "State Management",
      "Backend Service Integration",
      "Android Environment Configuration",
      "Local Storage & Caching"
    ]
  },
  {
    category: "Databases",
    iconName: "Database",
    skills: [
      "Supabase",
      "Firebase Firestore",
      "SQL (PostgreSQL & MySQL)",
      "Database Modeling",
      "Entity Relationships",
      "CRUD Operations",
      "Row Level Security (RLS)"
    ]
  },
  {
    category: "Software Engineering",
    iconName: "Cpu",
    skills: [
      "Software Architecture",
      "Requirements Analysis",
      "System Design & Flowcharts",
      "Software Testing Concepts",
      "Modular Code Organization",
      "Technical Documentation",
      "Git & Version Control"
    ]
  },
  {
    category: "Artificial Intelligence Integration",
    iconName: "Sparkles",
    skills: [
      "AI API Integration",
      "LLM Integration Concepts",
      "Speech-to-Text Workflows",
      "Text-to-Speech Workflows",
      "Image Classification Concepts",
      "Deep Learning Model Integration"
    ]
  },
  {
    category: "Tools & Collaboration",
    iconName: "Wrench",
    skills: [
      "Git & GitHub",
      "Figma UI/UX",
      "VS Code",
      "Android Studio",
      "Postman API Client",
      "Supabase Dashboard",
      "Firebase Console"
    ]
  }
];

export const techStackData: TechnologyItem[] = [
  { name: "Flutter", category: "Mobile Framework", iconName: "Smartphone" },
  { name: "Swift", category: "Language", iconName: "Smartphone" },
  { name: "Dart", category: "Language", iconName: "Code2" },
  { name: "Python", category: "Language", iconName: "Terminal" },
  { name: "Java", category: "Language", iconName: "Coffee" },
  { name: "FastAPI", category: "Backend Framework", iconName: "Zap" },
  { name: "Supabase", category: "BaaS / Postgres", iconName: "Database" },
  { name: "Firebase", category: "Cloud & Auth", iconName: "Flame" },
  { name: "SQL", category: "Database", iconName: "Table" },
  { name: "Git", category: "Version Control", iconName: "GitBranch" },
  { name: "GitHub", category: "Collaboration", iconName: "Github" },
  { name: "Figma", category: "UI/UX Design", iconName: "Figma" },
  { name: "Android Studio", category: "IDE", iconName: "LayoutGrid" },
  { name: "VS Code", category: "IDE", iconName: "Code" },
  { name: "Keras", category: "Machine Learning", iconName: "Brain" },
  { name: "REST APIs", category: "Architecture", iconName: "Globe" }
];

export const currentFocusData: CurrentFocusItem[] = [
  {
    id: "focus-backend",
    title: "Backend Architecture",
    description: "Designing structured RESTful APIs, modular router controllers, validation schemas, and database connections.",
    iconName: "Server",
    statusBadge: "Active Priority"
  },
  {
    id: "focus-ai",
    title: "AI Service Integration",
    description: "Integrating modern machine learning models and generative AI capabilities into end-user application workflows.",
    iconName: "Sparkles",
    statusBadge: "Active Priority"
  },
  {
    id: "focus-flutter",
    title: "Flutter Development",
    description: "Crafting cross-platform mobile user interfaces with clean state separation and asynchronous API fetching.",
    iconName: "Smartphone",
    statusBadge: "Active Priority"
  },
  {
    id: "focus-architecture",
    title: "Software System Design",
    description: "Studying design patterns, component decoupling, data flow diagrams, and long-term codebase maintainability.",
    iconName: "Network",
    statusBadge: "Active Priority"
  },
  {
    id: "focus-cloud",
    title: "Cloud & Database Security",
    description: "Configuring user token validation, Row Level Security policies, storage bucket rules, and secure cloud functions.",
    iconName: "ShieldCheck",
    statusBadge: "Active Priority"
  }
];

export const philosophiesData: PhilosophyItem[] = [
  {
    title: "Structured Thinking",
    description: "Deconstructing complex specifications into logical modules, explicit requirements, and step-by-step technical workflows.",
    iconName: "Layers"
  },
  {
    title: "Attention to Detail",
    description: "Prioritizing technical correctness, clean code formatting, edge-case handling, and cohesive UI typography.",
    iconName: "CheckCircle2"
  },
  {
    title: "Continuous Learning",
    description: "Actively acquiring new engineering concepts, studying emerging frameworks, and refining problem-solving strategies.",
    iconName: "GraduationCap"
  },
  {
    title: "Practical Solutions",
    description: "Building reliable, scalable software that solves genuine user needs without unnecessary complexity.",
    iconName: "Lightbulb"
  }
];
