import type { ComponentType } from "react";
import {
  Bug,
  Crosshair,
  Database,
  FileText,
  Flag,
  Network,
  PlugZap,
  Radar,
  Search,
  ServerCog,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { FaAws, FaDatabase, FaJava, FaNetworkWired } from "react-icons/fa";
import {
  SiBurpsuite,
  SiDjango,
  SiDocker,
  SiGithubactions,
  SiGrafana,
  SiJavascript,
  SiKalilinux,
  SiLaravel,
  SiLinux,
  SiMetasploit,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiOwasp,
  SiPhp,
  SiPostgresql,
  SiPrometheus,
  SiPython,
  SiSentry,
  SiSpringboot,
  SiTypescript,
  SiWireshark,
} from "react-icons/si";
import { expertiseItems, expertiseSummary } from "@/data/skills";
import { tools, toolsSummary } from "@/data/tools";
import { MarqueeRow } from "./MarqueeRow";
import { SectionHeading } from "./SectionHeading";

type IconComponent = ComponentType<{ className?: string; size?: number }>;

const expertiseIconMap: Record<string, IconComponent> = {
  bug: Bug,
  crosshair: Crosshair,
  radar: Radar,
  server: ServerCog,
  flag: Flag,
  search: Search,
  workflow: Workflow,
  shield: ShieldCheck,
  plug: PlugZap,
  file: FileText,
};

const toolIconMap: Record<string, IconComponent> = {
  burpsuite: SiBurpsuite,
  owasp: SiOwasp,
  bandit: ShieldCheck,
  metasploit: SiMetasploit,
  nmap: FaNetworkWired,
  sqlmap: Database,
  wireshark: SiWireshark,
  wazuh: Network,
  kali: SiKalilinux,
  python: SiPython,
  javascript: SiJavascript,
  typescript: SiTypescript,
  django: SiDjango,
  nextjs: SiNextdotjs,
  laravel: SiLaravel,
  springboot: SiSpringboot,
  php: SiPhp,
  java: FaJava,
  sql: FaDatabase,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  docker: SiDocker,
  githubactions: SiGithubactions,
  prometheus: SiPrometheus,
  grafana: SiGrafana,
  sentry: SiSentry,
  n8n: SiN8N,
  linux: SiLinux,
  aws: FaAws,
};

export function ExpertiseSection() {
  const firstToolRow = tools.filter((_, index) => index % 2 === 0);
  const secondToolRow = tools.filter((_, index) => index % 2 === 1);

  return (
    <section id="expertise" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="02 / capabilities"
        title="Expertise & Tech Stack"
        description="A calm command-center view of the security, backend, and infrastructure tools I use to learn, build, test, and document."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <article className="glass-card rounded-[24px] p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/70">capability loop</p>
              <h3 className="mt-2 font-heading text-3xl text-white">My Expertise</h3>
            </div>
            <ShieldCheck className="text-orange-300" size={28} />
          </div>

          <MarqueeRow duration={36}>
            {expertiseItems.map((item) => {
              const Icon = expertiseIconMap[item.icon];

              return (
                <div
                  key={item.label}
                  className="flex h-16 w-56 items-center gap-3 rounded-2xl border border-cyan-300/12 bg-slate-950/55 px-4 text-sm text-slate-200"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/8 text-cyan-200">
                    <Icon size={18} />
                  </span>
                  <span className="font-semibold">{item.label}</span>
                </div>
              );
            })}
          </MarqueeRow>

          <p className="mt-6 text-sm leading-7 text-slate-300">{expertiseSummary}</p>
        </article>

        <article className="glass-card rounded-[24px] p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-200/75">tooling loop</p>
              <h3 className="mt-2 font-heading text-3xl text-white">My Tech Stack & Tools</h3>
            </div>
            <ServerCog className="text-cyan-200" size={28} />
          </div>

          <div className="space-y-3">
            {[firstToolRow, secondToolRow].map((row, rowIndex) => (
              <MarqueeRow key={rowIndex} duration={rowIndex === 0 ? 42 : 46} reverse={rowIndex === 1}>
                {row.map((tool) => {
                  const Icon = toolIconMap[tool.icon];

                  return (
                    <div
                      key={tool.name}
                      className="group relative grid h-16 w-16 place-items-center rounded-2xl border border-slate-700/70 bg-slate-950/60 text-slate-300 transition hover:border-cyan-300/45 hover:text-cyan-100"
                      aria-label={tool.name}
                      tabIndex={0}
                    >
                      <Icon className="h-6 w-6" />
                      <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg border border-cyan-300/15 bg-slate-950 px-2 py-1 font-mono text-[10px] text-cyan-100 opacity-0 shadow-xl transition group-hover:opacity-100 group-focus:opacity-100">
                        {tool.name}
                      </span>
                    </div>
                  );
                })}
              </MarqueeRow>
            ))}
          </div>

          <p className="mt-6 text-sm leading-7 text-slate-300">{toolsSummary}</p>
        </article>
      </div>
    </section>
  );
}
