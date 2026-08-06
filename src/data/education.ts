import { EducationData, CertificationItem } from '../types/portfolio';

export const educationData: EducationData = {
  institution: "Umm Al-Qura University",
  degree: "Bachelor of Software Engineering",
  status: "Current Student",
  expectedGraduation: "2027",
  relevantAreas: [
    "Software Design & Construction",
    "Requirements Engineering",
    "Software Testing & Quality",
    "Database Systems & Modeling",
    "Operating Systems Concepts",
    "Web Engineering",
    "Software Project Management",
    "Distributed Programming"
  ]
};

// Certifications are conditionally rendered when verified items exist
export const certificationsData: CertificationItem[] = [
  // Empty or verified list per instructions. When empty, section shows continuous growth statement or stays hidden.
];
