import { ProjectData } from '../types/portfolio';

export const projectsData: ProjectData[] = [
  {
    id: "wavea",
    name: "Wavea",
    category: "AI-Powered Healthcare Application",
    priorityLabel: "PRIMARY FEATURED PROJECT",
    shortDescription: "A portable home-based ultrasound screening concept designed to support early breast health monitoring through image capture, cloud-based analysis, and AI-assisted classification.",
    problemStatement: "Breast health screening faces accessibility barriers including transportation challenges, long appointment wait times, geographic distance from specialized clinics, and fear of invasive clinical environments.",
    solutionSummary: "Wavea delivers a structured home-based screening system combining mobile application workflows, FastAPI backend services, cloud storage, ultrasound image quality validation, and a ResNet50 deep learning model for AI-assisted image classification.",
    lamarContributions: [
      "Software architecture design & system workflow decomposition",
      "FastAPI backend router design & API endpoint structure",
      "Firebase ID token authentication & UID-based data access verification",
      "Inference pipeline integration connecting mobile client to cloud AI model",
      "Database schema planning & medical session session tracking"
    ],
    coreFeatures: [
      "User onboarding & profile management with secure authentication",
      "Medical intake questionnaire and session initialization",
      "Ultrasound device connectivity status & readiness checks",
      "High-resolution ultrasound image capture & cloud upload",
      "Automated image quality validation before AI inference",
      "Deep learning classification (Normal, Benign, Malignant)",
      "Confidence score output with clear rescan guidance when quality is insufficient",
      "Historical scan session timeline & PDF report generator",
      "Customizable reminder schedules for periodic self-checkups"
    ],
    technologyStack: [
      "Flutter",
      "FastAPI",
      "Firebase",
      "Python",
      "Keras",
      "ResNet50",
      "REST APIs",
      "Cloud Storage",
      "Authentication",
      "Medical Image Processing"
    ],
    status: "featured",
    githubUrl: null, // Null per instructions, UI will safely handle nulls
    demoUrl: null,
    caseStudyUrl: "#case-study-wavea",
    hasDetailsModal: true,
    architectureDiagram: {
      nodes: [
        { label: "Flutter Mobile App", sub: "UI, Scan Session & Quality Gate" },
        { label: "FastAPI Gateway", sub: "Token Auth & API Routing" },
        { label: "AI Inference Engine", sub: "ResNet50 / Keras Pipeline" },
        { label: "Firebase / Storage", sub: "Firestore DB & Secured Media Storage" }
      ],
      dataFlow: [
        "1. Patient authenticates via Firebase Auth and initiates a scan session.",
        "2. Ultrasound image captured and checked for resolution and exposure quality.",
        "3. Valid image payload uploaded securely to Cloud Storage via signed FastAPI request.",
        "4. ResNet50 classifier evaluates image feature vectors for 3-class Softmax prediction.",
        "5. Result record stored in Firestore with UID validation and returned to mobile app."
      ]
    }
  },
  {
    id: "selected-backend-project",
    name: "Selected Software Project",
    category: "Software Engineering & Architecture",
    priorityLabel: "ACTIVE DEVELOPMENT",
    shortDescription: "A backend service and API application demonstrating modular domain logic, database ORM integration, automated unit testing, and microservice integration pattern.",
    problemStatement: "Modern web applications require clean separation between API transport layers, business logic engines, and persistent database entities to enable maintainability.",
    solutionSummary: "A multi-layered RESTful service built with modern TypeScript and Python patterns, featuring strict input validation, token authorization, and structured error handling.",
    lamarContributions: [
      "RESTful API design and OpenAPI specification",
      "Database schema design and entity relationship modeling",
      "Middleware implementation for logging and error handling"
    ],
    coreFeatures: [
      "Domain-driven REST endpoints",
      "Structured data validation and sanitization",
      "Secure authentication and session management",
      "Comprehensive test coverage"
    ],
    technologyStack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "PyTest",
      "REST APIs"
    ],
    status: "in_progress",
    githubUrl: null,
    demoUrl: null,
    hasDetailsModal: false
  }
];
