export type Project = {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  thumbnailLines: string[];
  techStack: string[];
  teamSize: number;
  role?: string;
  securityNotes?: string[];
  codeUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "kayu-kalkulator-yudisium",
    title: "KAYU - Kalkulator Yudisium",
    category: "Secure Academic Workflow",
    shortDescription:
      "A Django-based academic workflow system for Fasilkom UI yudisium processes, focused on reviewer efficiency and secure development.",
    fullDescription:
      "KAYU is a Django-based academic workflow system for Fasilkom UI yudisium processes. The project focused on reviewer efficiency, performance optimization, observability, and secure development practices across a client-based course project.",
    image: "/images/projects/KAYU.png",
    thumbnailLines: ["latency: 20s -> 159ms", "reviewer_flow: optimized", "observability: online"],
    techStack: [
      "Django",
      "Python",
      "Database",
      "Prometheus",
      "Grafana",
      "Sentry",
      "OWASP ZAP",
      "Bandit",
      "Docker",
    ],
    teamSize: 8,
    role: "Product Owner & Software Engineer leading an 8-member team.",
    securityNotes: [
      "Applied OWASP Top 10 awareness during development and testing.",
      "Used Bandit SAST, Metasploit, and OWASP ZAP as part of security testing practice.",
      "Added observability with Prometheus, Grafana, and Sentry to monitor latency, errors, and external API performance.",
    ],
  },
  {
    id: "togean-voyages",
    title: "Togean Voyages",
    category: "Travel Web Platform",
    shortDescription:
      "A curated travel website for multi-day island journeys across the Togean Islands with responsive multilingual interfaces.",
    fullDescription:
      "Togean Voyages is a curated travel website for multi-day island journeys across the Togean Islands. The implementation emphasized responsive multilingual interfaces and automated package data processing for hotel, boat, image, and package data.",
    image: "/images/projects/Togean.png",
    thumbnailLines: ["locale: multi-language", "packages: synced", "route: island_journeys"],
    techStack: ["Next.js", "React", "TypeScript", "n8n", "Database", "Responsive Design"],
    teamSize: 1,
    role: "Full Stack Developer responsible for frontend implementation and automation workflows.",
    securityNotes: [
      "Kept data processing structured and repeatable through n8n automation.",
      "Built responsive interfaces for a broad device and browser surface.",
    ],
    liveUrl: "https://togeanvoyages.com",
  },
  {
    id: "academic-publishing-cms",
    title: "Academic Publishing CMS",
    category: "Production CMS",
    shortDescription:
      "A production-ready publishing CMS serving 500+ articles and 10K+ visitors with secured admin workflows.",
    fullDescription:
      "A production-ready publishing CMS for an academic personal brand, serving 500+ articles and 10K+ visitors with secured admin CRUD workflows and optimized content delivery.",
    image: "/images/projects/AkhmadShunhaji.png",
    thumbnailLines: ["articles: 500+", "visitors: 10K+", "admin: protected"],
    techStack: ["Next.js", "Authentication", "Docker", "GitHub Actions", "WebP", "Pagination"],
    teamSize: 1,
    role: "Full Stack Developer for a freelance client project.",
    securityNotes: [
      "Secured admin CRUD workflows with authentication checks and protected API routes.",
      "Used input validation and sanitized content handling.",
      "Improved scalability with pagination, image validation, WebP compression, Docker, and GitHub Actions.",
    ],
    liveUrl: "https://akhmadshunhaji.com",
  },
  {
    id: "mosque-finance-system",
    title: "Mosque Finance System",
    category: "Finance Web System",
    shortDescription:
      "A Laravel-based system for recording mosque income, expenses, and operational transactions.",
    fullDescription:
      "A Laravel-based finance system built during an internship for recording mosque income, expenses, and operational transactions while learning backend development fundamentals.",
    image: "",
    thumbnailLines: ["income: recorded", "expenses: recorded", "stack: laravel_mysql"],
    techStack: ["Laravel", "PHP", "MySQL", "CRUD"],
    teamSize: 2,
    role: "Web Developer Intern contributing CRUD workflows.",
    securityNotes: [
      "Practiced backend fundamentals around database-backed CRUD workflows.",
      "Worked with finance data flows where validation and clear transaction records matter.",
    ],
  },
  {
    id: "ctf-security-writeups-labs",
    title: "CTF / Security Writeups & Labs",
    category: "Security Learning",
    shortDescription:
      "Security learning notes and CTF problem-solving experience across Web Exploitation, Cryptography, OSINT, and Reverse Engineering.",
    fullDescription:
      "A growing collection of security learning notes and CTF problem-solving experience across Web Exploitation, Cryptography, OSINT, Reverse Engineering, and Miscellaneous categories.",
    image: "",
    thumbnailLines: ["challenge: web", "notes: structured", "mode: learn_build_break"],
    techStack: ["Web Exploitation", "RCE", "JWT", "RSA", "OSINT", "Reverse Engineering"],
    teamSize: 1,
    role: "Security learner and CTF player documenting patterns, exploit chains, and technical reasoning.",
    securityNotes: [
      "Focuses on exploit reasoning, clear notes, and practical vulnerability learning.",
      "Includes recurring patterns from web exploitation, cryptography, OSINT, and reversing practice.",
    ],
  },
];
