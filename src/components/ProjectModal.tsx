"use client";

import { ExternalLink, ShieldCheck, Users, X } from "lucide-react";
import { useEffect } from "react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/data/projects";
import { ProjectThumbnail } from "./ProjectThumbnail";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-center bg-[#020611]/82 px-4 py-6 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="glass-card max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[24px] p-4 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-200/70">project detail</p>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-700 bg-slate-950/70 text-slate-200 transition hover:border-cyan-300/45 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            aria-label="Close project modal"
            autoFocus
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <ProjectThumbnail project={project} large />
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-orange-300/20 bg-orange-300/8 px-3 py-1 font-mono text-[10px] uppercase text-orange-100">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-3 py-1 font-mono text-[10px] uppercase text-cyan-100">
                <Users size={13} />
                {project.teamSize} {project.teamSize === 1 ? "member" : "members"}
              </span>
            </div>
            <h3 className="mt-4 font-heading text-4xl leading-tight text-white">{project.title}</h3>
            <p className="mt-5 text-sm leading-7 text-slate-300">{project.fullDescription}</p>

            {project.role ? (
              <div className="mt-5 rounded-2xl border border-cyan-300/15 bg-cyan-300/7 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-200/70">role / contribution</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">{project.role}</p>
              </div>
            ) : null}

            {project.securityNotes?.length ? (
              <div className="mt-5 rounded-2xl border border-orange-300/15 bg-orange-300/7 p-4">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-orange-200/75">
                  <ShieldCheck size={14} />
                  security notes
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                  {project.securityNotes.map((note) => (
                    <li key={note}>- {note}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="rounded-full border border-slate-700 bg-slate-950/50 px-3 py-1 font-mono text-[11px] text-slate-300">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.codeUrl ? (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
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
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-300/35 px-4 py-2 font-mono text-xs text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <ExternalLink size={15} />
                  Live
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
