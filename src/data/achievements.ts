export type AchievementCategory = "competition" | "certification" | "bug-bounty" | "award" | "recognition";

export type AchievementGroup = "primary" | "more";

export type Achievement = {
  id: string;
  title: string;
  organizer: string;
  date: string;
  year: string;
  sortDate: string;
  location?: string;
  scope: "Local" | "National" | "Global" | "Online";
  category: AchievementCategory;
  group: AchievementGroup;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  imageMode?: "landscape" | "portrait";
  visualLabels: string[];
  chips: string[];
  contribution?: string;
  accent: "cyan" | "ember" | "teal";
  link?: string;
  linkLabel?: string;
};

export const achievements: Achievement[] = [
  {
    id: "htb-project-nightfall-2026",
    title: "61st Place - Hack The Box Global Cyber Skills Benchmark CTF 2026: Project Nightfall",
    organizer: "Hack The Box",
    date: "May 2026",
    year: "2026",
    sortDate: "2026-05",
    scope: "Global",
    category: "competition",
    group: "primary",
    shortDescription:
      "Contributed to team ranking by solving an Insane Web Exploitation challenge involving path traversal, unsafe Ruby bytecode loading, and server-side RCE.",
    fullDescription:
      "Contributed to team ranking by solving an Insane Web Exploitation challenge involving path traversal, unsafe Ruby bytecode loading, and server-side RCE.",
    images: ["/images/achievements/htb_project_nightfall/certificate.png"],
    visualLabels: ["HTB", "PROJECT NIGHTFALL", "WEB / RCE"],
    chips: ["Web Exploitation", "Path Traversal", "Ruby", "RCE", "CTF"],
    contribution:
      "Solved an Insane Web Exploitation challenge through path traversal analysis, unsafe Ruby bytecode loading abuse, and server-side RCE reasoning.",
    accent: "cyan",
  },
  {
    id: "find-it-ctf-finalist-2026",
    title: "Finalist - Find IT CTF Competition 2026",
    organizer: "Find IT",
    date: "May 2026",
    year: "2026",
    sortDate: "2026-05",
    scope: "National",
    category: "competition",
    group: "primary",
    shortDescription:
      "Solved multi-category CTF challenges across Cryptography, OSINT, Reverse Engineering, Miscellaneous, and Web Exploitation.",
    fullDescription:
      "Solved multi-category CTF challenges across Cryptography, OSINT, Reverse Engineering, Miscellaneous, and Web Exploitation, including RSA attacks, binary analysis, blockchain investigation, and JWT-based web exploitation.",
    images: ["/images/achievements/FindIT_2026/Leaderboard.jpg"],
    visualLabels: ["FIND IT", "FINALIST", "MULTI-CATEGORY"],
    chips: ["Cryptography", "OSINT", "Reverse Engineering", "Web Exploitation", "JWT", "Blockchain"],
    contribution:
      "Worked across categories including RSA attacks, binary analysis, blockchain investigation, and JWT-based web exploitation.",
    accent: "teal",
  },
  {
    id: "pekan-ristek-ctf-winner-2025",
    title: "1st Winner - RISTEK Fasilkom UI's Pekan RISTEK 2025 CTF Competition",
    organizer: "RISTEK Fasilkom UI",
    date: "Okt 2025",
    year: "2025",
    sortDate: "2025-10",
    scope: "Local",
    category: "competition",
    group: "primary",
    shortDescription:
      "Solved all 6 Web Exploitation challenges with chained vulnerabilities including RCE, XSS, SSTI, SQL injection, and insecure file upload.",
    fullDescription:
      "Solved all 6 Web Exploitation challenges, exploiting chained vulnerabilities including Flask session forgery, command injection/RCE, XSS, CBC bit-flipping, SSTI WAF bypass, SQL injection, and insecure file upload.",
    images: [
      "/images/achievements/CTF_Pekris_2025/orang.png",
      "/images/achievements/CTF_Pekris_2025/leaderboard.jpg",
      "/images/achievements/CTF_Pekris_2025/Screenshot%202026-05-15%20011932.png",
    ],
    imageMode: "portrait",
    visualLabels: ["PEKAN RISTEK", "1ST WINNER", "6/6 WEB"],
    chips: ["Web Exploitation", "RCE", "XSS", "SSTI", "SQL Injection", "File Upload", "CBC Bit-Flipping"],
    contribution:
      "Completed all Web Exploitation challenges and chained multiple vulnerability classes into working solutions.",
    accent: "ember",
  },
  {
    id: "tni-ad-lomba-siber-pentest-2026",
    title: "4th Place - Dinas Penelitian dan Pengembangan TNI AD's Lomba Siber Pentest 2026",
    organizer: "Dinas Penelitian dan Pengembangan TNI AD",
    date: "Jan 2026",
    year: "2026",
    sortDate: "2026-01",
    scope: "National",
    category: "competition",
    group: "primary",
    shortDescription:
      "Conducted vulnerability discovery and security testing on the competition target web application through structured manual testing.",
    fullDescription:
      "Conducted vulnerability discovery and security testing on the competition target web application through structured manual testing.",
    images: ["/images/achievements/pentest_dislitbangad/BuktiPosisi.png"],
    visualLabels: ["LOMBA SIBER", "4TH PLACE", "PENTEST"],
    chips: ["Pentest", "Vulnerability Assessment", "Web Security"],
    contribution:
      "Performed structured manual testing to identify potential weaknesses in the target web application.",
    accent: "cyan",
  },
  {
    id: "best-group-project-application-2025",
    title: "Best Group Project Application Award",
    organizer: "Academic Project Cohort",
    date: "Apr 2025",
    year: "2025",
    sortDate: "2025-04",
    scope: "Local",
    category: "award",
    group: "more",
    shortDescription:
      "Developed a Django-based website that earned Best-in-Cohort honors and was registered for intellectual property protection.",
    fullDescription:
      "Developed a Django-based website that earned Best-in-Cohort honors and was registered for intellectual property protection through HKI documentation.",
    images: [
      "/images/achievements/Best-Project-Django/Sertifikat_HKI_Ngandung_page-0001.jpg",
      "/images/achievements/Best-Project-Django/Sertifikat_HKI_Ngandung_page-0002.jpg",
    ],
    imageMode: "portrait",
    visualLabels: ["BEST PROJECT", "DJANGO", "HKI"],
    chips: ["Django", "Web Development", "Team Project", "HKI"],
    contribution:
      "Built as part of a team project recognized for application quality within the cohort.",
    accent: "teal",
    link: "https://youtu.be/3tlhqNTbYyA?si=zW-HZKsjgJLY-GjM",
    linkLabel: "Watch Product Demo",
  },
  {
    id: "kkni-level-ii-rpl-2022",
    title: "KKNI Level II - Rekayasa Perangkat Lunak",
    organizer: "National Professional Certification Agency (BNSP)",
    date: "Jan 2023",
    year: "2023",
    sortDate: "2023-01",
    scope: "National",
    category: "certification",
    group: "more",
    shortDescription:
      "Passed the vocational competency certification test issued by the National Professional Certification Agency.",
    fullDescription:
      "Passed the vocational competency certification test conducted for vocational high schools and earned a certificate issued by the National Professional Certification Agency.",
    images: [
      "/images/achievements/Sertif_BNSP/Sertifikat%20Prestasi_page-0003.jpg",
      "/images/achievements/Sertif_BNSP/Sertifikat%20Prestasi_page-0004.jpg",
    ],
    imageMode: "portrait",
    visualLabels: ["KKNI LEVEL II", "BNSP", "RPL"],
    chips: ["Software Engineering", "Certification"],
    contribution:
      "Demonstrated vocational competency in Software Engineering fundamentals.",
    accent: "ember",
  },
  {
    id: "best-member-uiux-pekris-2024",
    title: "Best Member at RISTEK Fasilkom UI's Pekan RISTEK 2024",
    organizer: "RISTEK Fasilkom UI",
    date: "Jan 2024",
    year: "2024",
    sortDate: "2024-01",
    scope: "Local",
    category: "award",
    group: "more",
    shortDescription:
      "Recognized as Best Member in the Digital Product Design Division at Pekan RISTEK 2024.",
    fullDescription:
      "Recognized as Best Member at RISTEK Fasilkom UI's Pekan RISTEK 2024 in the Digital Product Design Division.",
    images: ["/images/achievements/BestMember_UIUX_Pekris_2024/IMG_2709.png"],
    visualLabels: ["BEST MEMBER", "PEKAN RISTEK", "DPD"],
    chips: ["UI/UX", "Digital Product Design", "Team Contribution"],
    contribution:
      "Contributed actively within the Digital Product Design Division and was recognized for team impact.",
    accent: "teal",
  },
  {
    id: "uiux-pekris-2024-third-place",
    title: "3rd Place Winner - UI/UX Competition at Pekan RISTEK 2024",
    organizer: "RISTEK Fasilkom UI",
    date: "Jan 2024",
    year: "2024",
    sortDate: "2024-01",
    scope: "Local",
    category: "competition",
    group: "more",
    shortDescription:
      "Earned 3rd place in Pekan RISTEK 2024's UI/UX Competition.",
    fullDescription:
      "Earned 3rd Place Winner in the UI/UX Competition at Pekan RISTEK 2024, organized by RISTEK Fasilkom UI.",
    images: [
      "/images/achievements/UI-UX_Pekris_2024/orang.png",
      "/images/achievements/UI-UX_Pekris_2024/sertifikat.jpg",
      "/images/achievements/UI-UX_Pekris_2024/Bukti_Design.png",
    ],
    visualLabels: ["UI/UX", "3RD PLACE", "PEKAN RISTEK"],
    chips: ["UI/UX", "Product Design", "Competition"],
    contribution:
      "Created a UI/UX competition submission and placed third in the final result.",
    accent: "ember",
  },
  {
    id: "the-ace-undip-uiux-finalist-2025",
    title: "Finalist - THE ACE 2025 National UI/UX Competition",
    organizer: "Department of Computer Engineering, Diponegoro University",
    date: "Jan 2025",
    year: "2025",
    sortDate: "2025-01",
    scope: "National",
    category: "competition",
    group: "more",
    shortDescription:
      "Selected as a finalist in THE ACE 2025 National UI/UX Competition by Diponegoro University.",
    fullDescription:
      "Selected as a finalist at Department of Computer Engineering, Diponegoro University's THE ACE 2025 National UI/UX Competition.",
    images: [
      "/images/achievements/UI-UX_TheAce_UNDIP_2025/Sertifikat%20NenPacil.png",
      "/images/achievements/UI-UX_TheAce_UNDIP_2025/TAMPILAN_AWAL_PULIH.png",
      "/images/achievements/UI-UX_TheAce_UNDIP_2025/TAMPILAN_AWAL_PULIH2.png",
    ],
    visualLabels: ["THE ACE", "FINALIST", "UI/UX"],
    chips: ["UI/UX", "Product Design", "National Competition"],
    contribution:
      "Designed and presented a UI/UX competition concept that reached finalist stage.",
    accent: "cyan",
  },
  {
    id: "itcc-udayana-uiux-finalist-2025",
    title: "Finalist - ITCC UDAYANA UI/UX Competition",
    organizer: "Udayana University",
    date: "Jun 2025",
    year: "2025",
    sortDate: "2025-06",
    scope: "National",
    category: "competition",
    group: "more",
    shortDescription:
      "Selected as a finalist in Udayana University's ITCC UDAYANA UI/UX Competition for the university student category.",
    fullDescription:
      "Selected as a finalist at Udayana University's ITCC UDAYANA UI/UX Competition in the University Student Category.",
    images: [
      "/images/achievements/UI-UX_ITCC_Udayana_2025/Bukti_Final.png",
      "/images/achievements/UI-UX_ITCC_Udayana_2025/BuktiDesign.png",
    ],
    visualLabels: ["ITCC UDAYANA", "FINALIST", "UI/UX"],
    chips: ["UI/UX", "Product Design", "University Student Category"],
    contribution:
      "Competed in a national university-student UI/UX competition and reached finalist stage.",
    accent: "teal",
  },
  {
    id: "pyc-scholarship-awardee-2026",
    title: "Awardee - Dato' Dr. Low Tuck Kwong PYC Scholarship 25/26",
    organizer: "Purnomo Yusgiantoro Center",
    date: "Feb 2026",
    year: "2026",
    sortDate: "2026-02",
    scope: "National",
    category: "award",
    group: "more",
    shortDescription:
      "Selected as an awardee for the Science & Technology Achievement Category of the PYC Scholarship 25/26.",
    fullDescription:
      "Selected as an awardee for Dato' Dr. Low Tuck Kwong PYC Scholarship 25/26 in the Science & Technology Achievement Category, issued by Purnomo Yusgiantoro Center.",
    images: ["/images/achievements/Awardee_PYC/BuktiIG.jpg"],
    imageMode: "portrait",
    visualLabels: ["PYC", "AWARDEE", "SCIENCE & TECH"],
    chips: ["Scholarship", "Science & Technology", "Awardee"],
    contribution:
      "Recognized through a scholarship category focused on science and technology achievement.",
    accent: "ember",
  },
  {
    id: "best-lead-netsos-ristek-2026-q1",
    title: "Best Lead of Network, Security, and OS SIG for RISTEK 2026 Quarter 1",
    organizer: "RISTEK Fasilkom UI",
    date: "May 2026",
    year: "2026",
    sortDate: "2026-05",
    scope: "Local",
    category: "award",
    group: "more",
    shortDescription:
      "Recognized as Best Lead of Network, Security, and OS SIG for RISTEK 2026 Quarter 1.",
    fullDescription:
      "Recognized as Best Lead of Network, Security, and OS SIG for RISTEK 2026 Quarter 1, issued by RISTEK Fasilkom UI.",
    images: [
      "/images/achievements/BestMember_NetSOS_RISTEK_2026/orang.jpg",
      "/images/achievements/BestMember_NetSOS_RISTEK_2026/Certificate.jpg",
    ],
    visualLabels: ["BEST LEAD", "NETSOS", "RISTEK Q1"],
    chips: ["Leadership", "Network Security", "Operating System", "RISTEK"],
    contribution:
      "Led Network, Security, and OS SIG activities and was recognized for Quarter 1 contribution.",
    accent: "cyan",
  },
];

export const achievementCategoryLabels: Record<AchievementCategory, string> = {
  competition: "Competition",
  certification: "Certification",
  "bug-bounty": "Bug Bounty",
  award: "Award",
  recognition: "Recognition",
};

export const sortAchievementsByDateDesc = (items: Achievement[]) =>
  [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
