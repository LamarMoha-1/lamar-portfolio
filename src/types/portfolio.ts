export interface ProfileData {
  displayName: string;
  fullName: string;
  professionalTitle: string;
  specializations: string[];
  university: string;
  degree: string;
  expectedGraduation: string;
  primaryStatement: string;
  secondaryStatement: string;
  aboutHeadline: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  availabilityStatus: {
    isOpen: boolean;
    text: string;
  };
  keyTraits: string[];
  quickFacts: Array<{
    label: string;
    value: string;
  }>;
}

export interface ProjectData {
  id: string;
  name: string;
  category: string;
  priorityLabel?: string;
  shortDescription: string;
  problemStatement?: string;
  solutionSummary?: string;
  lamarContributions?: string[];
  coreFeatures?: string[];
  technologyStack: string[];
  status: 'featured' | 'in_progress' | 'coming_soon';
  githubUrl: string | null;
  demoUrl: string | null;
  caseStudyUrl?: string | null;
  architectureDiagram?: {
    nodes: Array<{ label: string; sub: string }>;
    dataFlow: string[];
  };
  hasDetailsModal?: boolean;
  technicalMatrix?: Array<{ label: string; value: string; note: string }>;
}

export interface CurrentFocusItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  statusBadge?: string;
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: string[];
}

export interface TechnologyItem {
  name: string;
  category: string;
  iconName: string;
}

export interface EducationData {
  institution: string;
  degree: string;
  status: string;
  expectedGraduation: string;
  relevantAreas: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  completionDate: string;
  credentialUrl: string | null;
  relatedSkill: string;
}

export interface PhilosophyItem {
  title: string;
  description: string;
  iconName: string;
}

export interface ContactData {
  email: string | null;
  linkedInUrl: string | null;
  githubUrl: string | null;
  resumePath: string;
  resumeFileName: string;
  headline: string;
  description: string;
}
