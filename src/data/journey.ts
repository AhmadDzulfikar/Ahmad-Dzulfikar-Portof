export type JourneyType = "work" | "education" | "organization" | "training";

export type JourneyItem = {
  id: string;
  type: JourneyType;
  title: string;
  organization: string;
  location?: string;
  startDate: string;
  endDate: string;
  isCurrent?: boolean;
  highlights: string[];
};

export const journeyItems: JourneyItem[] = [
  {
    id: "kayu-product-owner-software-engineer",
    type: "work",
    title: "Product Owner & Software Engineer",
    organization: "Faculty of Computer Science, Universitas Indonesia",
    location: "Universitas Indonesia",
    startDate: "Feb 2026",
    endDate: "Jun 2026",
    isCurrent: true,
    highlights: [
      "Led an 8-member team building KAYU, a Django-based yudisium workflow system.",
      "Reduced detail page latency from 20s to 159ms and candidate list latency from 40s to 161ms.",
      "Implemented observability using Prometheus, Grafana, and Sentry.",
      "Applied OWASP Top 10, Bandit SAST, Metasploit, and OWASP ZAP.",
    ],
  },
  {
    id: "canardmoney-togean-full-stack",
    type: "work",
    title: "Full Stack Developer",
    organization: "PT Canardmoney Indonesia",
    location: "Graha STR Ampera",
    startDate: "Jan 2026",
    endDate: "Feb 2026",
    highlights: [
      "Developed the frontend for Togean Voyages.",
      "Built responsive multilingual interfaces across desktop and mobile browsers.",
      "Automated travel package data processing with n8n.",
    ],
  },
  {
    id: "freelance-academic-publishing-cms",
    type: "work",
    title: "Full Stack Developer",
    organization: "Freelance Academic Publishing CMS",
    location: "Remote",
    startDate: "Nov 2025",
    endDate: "Dec 2025",
    highlights: [
      "Built a production-ready publishing CMS with 500+ articles and 10K+ visitors.",
      "Secured admin CRUD workflows with authentication checks, validation, and protected routes.",
      "Optimized scalability with pagination, WebP compression, Docker, and GitHub Actions.",
    ],
  },
  {
    id: "solusi-intek-web-developer-intern",
    type: "work",
    title: "Web Developer Intern",
    organization: "PT Solusi Intek Indonesia",
    location: "Jakarta, Indonesia",
    startDate: "Jan 2022",
    endDate: "Jun 2022",
    highlights: [
      "Contributed to a Laravel-based mosque finance system.",
      "Implemented CRUD workflows with Laravel and MySQL.",
    ],
  },
  {
    id: "universitas-indonesia-computer-science",
    type: "education",
    title: "Computer Science Student",
    organization: "Universitas Indonesia",
    location: "Indonesia",
    startDate: "Aug 2023",
    endDate: "Present",
    isCurrent: true,
    highlights: [
      "Relevant coursework: Ethical Hacking, Cryptography & Security, Software Security Project, Database Systems, Data Structures & Algorithms.",
      "Focused on secure web development, CTF practice, and practical software engineering.",
    ],
  },
  {
    id: "smkn-10-jakarta-software-engineering",
    type: "education",
    title: "Software Engineering Major",
    organization: "SMKN 10 Jakarta",
    location: "Jakarta Timur",
    startDate: "Jun 2020",
    endDate: "May 2023",
    highlights: [
      "Studied programming fundamentals, web development, database management, software testing, project management, and IT ethics.",
      "Graduated with a final score of 90 and ranked 3rd among Software Engineering graduates.",
    ],
  },
  {
    id: "ristek-netsos-lead",
    type: "organization",
    title: "Lead Network, Security, and Operation System",
    organization: "RISTEK Fasilkom UI",
    location: "Universitas Indonesia",
    startDate: "Feb 2026",
    endDate: "Present",
    isCurrent: true,
    highlights: [
      "Participated in regular CTF Jam sessions and cybersecurity competition preparation.",
      "Facilitated an internal Pwn class for 10+ members.",
      "Designed a custom Reverse Engineering challenge for NetSOS recruitment.",
    ],
  },
  {
    id: "pesta-rakyat-visual-design-pic",
    type: "organization",
    title: "PIC Visual Design",
    organization: "Pesta Rakyat Fasilkom 2025",
    location: "Indonesia",
    startDate: "Dec 2024",
    endDate: "Jan 2026",
    highlights: [
      "Led a 10-member Visual Design team and coordinated with 20+ cross-functional members.",
      "Delivered 85+ design requests across social media, posters, merchandise, decks, and event assets.",
    ],
  },
  {
    id: "it-club-smkn-10-vice-chairman",
    type: "organization",
    title: "Vice Chairman",
    organization: "IT Club SMKN 10 Jakarta",
    startDate: "Jan 2022",
    endDate: "Sep 2022",
    highlights: [
      "Taught basic web development to 20+ members covering PHP, Laravel, Figma, and UI design.",
      "Prepared learning materials, mentored members, and proposed creative project ideas.",
    ],
  },
  {
    id: "merdeka-siber-cyber-security-engineer",
    type: "training",
    title: "Cyber Security Engineer Batch #26",
    organization: "Merdeka Siber",
    startDate: "May 2026",
    endDate: "Present",
    isCurrent: true,
    highlights: [
      "Studying web, network, mobile, and infrastructure penetration testing.",
      "Learning Wazuh SIEM, Wireshark, threat intelligence, digital forensics, DevSecOps, and pentest reporting.",
    ],
  },
  {
    id: "meta4sec-academy-redlimit",
    type: "training",
    title: "Academy Redlimit Batch #15",
    organization: "Meta4Sec",
    startDate: "Mar 2026",
    endDate: "Apr 2026",
    highlights: [
      "Learned penetration testing fundamentals, reconnaissance, scanning, exploitation, vulnerability assessment, and reporting.",
      "Practiced with Burp Suite, Nmap, SQLMap, Nuclei, and Metasploit.",
    ],
  },
];

export const journeyTypeLabels: Record<JourneyType, string> = {
  work: "Work",
  education: "Education",
  organization: "Organization",
  training: "Training",
};

export const activeJourneyIds = [
  "kayu-product-owner-software-engineer",
  "universitas-indonesia-computer-science",
  "ristek-netsos-lead",
  "merdeka-siber-cyber-security-engineer",
];
