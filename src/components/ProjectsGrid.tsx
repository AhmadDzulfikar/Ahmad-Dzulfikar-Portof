"use client";

import { ExternalLink, Info, Users } from "lucide-react";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { projects, type Project } from "@/data/projects";
import { ProjectModal } from "./ProjectModal";
import { ProjectThumbnail } from "./ProjectThumbnail";

export function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="glass-card group flex min-h-full cursor-pointer flex-col overflow-hidden rounded-[24px] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-cyan-300/30 hover:shadow-[0_0_42px_rgba(52,245,255,0.12)]"
            tabIndex={0}
            role="button"
            aria-label={`View details for ${project.title}`}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelectedProject(project);
              }
            }}
          >
            <div className="relative overflow-hidden border-b border-cyan-300/10">
              <ProjectThumbnail project={project} />
              <div className="absolute inset-0 grid place-items-center bg-slate-950/0 opacity-0 transition duration-300 group-hover:bg-slate-950/35 group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-slate-950/80 px-3 py-2 font-mono text-xs text-cyan-100">
                  <Info size={14} />
                  View details
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="mb-4 flex items-start justify-between gap-3">
                <h3 className="font-heading text-3xl leading-8 text-white">{project.title}</h3>
                <span className="shrink-0 rounded-full border border-orange-300/20 bg-orange-300/8 px-3 py-1 font-mono text-[10px] uppercase text-orange-100">
                  {project.category}
                </span>
              </div>
              <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/18 bg-cyan-300/8 px-3 py-1.5 font-mono text-[11px] text-cyan-100">
                <Users size={14} />
                <span>{project.teamSize} {project.teamSize === 1 ? "member" : "members"}</span>
              </div>
              <p className="text-sm leading-7 text-slate-300">{project.shortDescription}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-cyan-300/12 bg-cyan-300/7 px-3 py-1 font-mono text-[11px] text-cyan-100/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-5">
                {project.codeUrl ? (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-600/70 px-4 py-2 font-mono text-xs text-slate-100 transition hover:border-cyan-300/45 hover:bg-cyan-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <FaGithub className="h-[15px] w-[15px]" />
                    Code
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-300/35 px-4 py-2 font-mono text-xs text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <ExternalLink size={15} />
                    Live
                  </a>
                ) : null}
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/25 px-4 py-2 font-mono text-xs text-orange-100 transition group-hover:bg-orange-300/10">
                  <Info size={15} />
                  Details
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject ? <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} /> : null}
    </section>
  );
}
