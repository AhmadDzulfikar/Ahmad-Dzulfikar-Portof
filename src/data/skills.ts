export type ExpertiseItem = {
  icon: string;
  label: string;
};

export const expertiseItems: ExpertiseItem[] = [
  { icon: "bug", label: "Web Exploitation" },
  { icon: "crosshair", label: "Penetration Testing" },
  { icon: "radar", label: "Vulnerability Assessment" },
  { icon: "server", label: "Secure Backend Engineering" },
  { icon: "flag", label: "CTF Problem Solving" },
  { icon: "search", label: "OSINT Basics" },
  { icon: "workflow", label: "DevSecOps Basics" },
  { icon: "shield", label: "Security Testing" },
  { icon: "plug", label: "API Security" },
  { icon: "file", label: "Incident Documentation Basics" },
];

export const expertiseSummary =
  "I focus on understanding how web applications break, how to secure them, and how to document findings clearly through structured testing and practical development experience.";
