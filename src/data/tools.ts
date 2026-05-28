export type ToolItem = {
  name: string;
  group: "Security Tools" | "Development" | "Infrastructure / Automation";
  icon: string;
};

export const tools: ToolItem[] = [
  { name: "Burp Suite", group: "Security Tools", icon: "burpsuite" },
  { name: "OWASP ZAP", group: "Security Tools", icon: "owasp" },
  { name: "Bandit SAST", group: "Security Tools", icon: "bandit" },
  { name: "Metasploit", group: "Security Tools", icon: "metasploit" },
  { name: "Nmap", group: "Security Tools", icon: "nmap" },
  { name: "SQLMap", group: "Security Tools", icon: "sqlmap" },
  { name: "Wireshark", group: "Security Tools", icon: "wireshark" },
  { name: "Wazuh SIEM", group: "Security Tools", icon: "wazuh" },
  { name: "Kali Linux", group: "Security Tools", icon: "kali" },
  { name: "Python", group: "Development", icon: "python" },
  { name: "JavaScript", group: "Development", icon: "javascript" },
  { name: "TypeScript", group: "Development", icon: "typescript" },
  { name: "Django", group: "Development", icon: "django" },
  { name: "Next.js", group: "Development", icon: "nextjs" },
  { name: "Laravel", group: "Development", icon: "laravel" },
  { name: "Spring Boot", group: "Development", icon: "springboot" },
  { name: "PHP", group: "Development", icon: "php" },
  { name: "Java", group: "Development", icon: "java" },
  { name: "SQL", group: "Development", icon: "sql" },
  { name: "MySQL", group: "Development", icon: "mysql" },
  { name: "PostgreSQL", group: "Development", icon: "postgresql" },
  { name: "Docker", group: "Infrastructure / Automation", icon: "docker" },
  { name: "GitHub Actions", group: "Infrastructure / Automation", icon: "githubactions" },
  { name: "Prometheus", group: "Infrastructure / Automation", icon: "prometheus" },
  { name: "Grafana", group: "Infrastructure / Automation", icon: "grafana" },
  { name: "Sentry", group: "Infrastructure / Automation", icon: "sentry" },
  { name: "n8n", group: "Infrastructure / Automation", icon: "n8n" },
  { name: "Linux", group: "Infrastructure / Automation", icon: "linux" },
  { name: "AWS", group: "Infrastructure / Automation", icon: "aws" },
];

export const toolsSummary =
  "I combine security tooling, backend frameworks, and infrastructure automation to build, test, monitor, and improve practical web systems.";
