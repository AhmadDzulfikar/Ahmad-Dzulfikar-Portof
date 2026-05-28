import type { Project } from "@/data/projects";
import Image from "next/image";

export function ProjectThumbnail({ project, large = false }: { project: Project; large?: boolean }) {
  if (project.image) {
    return (
      <div
        className={`relative overflow-hidden rounded-[20px] border border-cyan-300/12 bg-slate-950 ${
          large ? "aspect-[16/9] min-h-72" : "aspect-[16/9]"
        }`}
      >
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          sizes={large ? "(min-width: 1024px) 42vw, 92vw" : "(min-width: 1280px) 30vw, 90vw"}
          className={`transition duration-300 group-hover:scale-105 ${large ? "object-contain" : "object-cover"}`}
          priority={project.id === "kayu-kalkulator-yudisium"}
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-transparent p-4">
          <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="text-cyan-100/85">{project.category}</span>
            <span className="text-orange-100/80">preview</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-[20px] border border-cyan-300/12 bg-slate-950 ${large ? "min-h-72" : "min-h-48"}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(52,245,255,0.22),transparent_30%),radial-gradient(circle_at_76%_66%,rgba(249,115,22,0.18),transparent_30%)] transition duration-300 group-hover:scale-105" />
      <div className={`${large ? "inset-7" : "inset-6"} absolute rounded-2xl border border-cyan-300/15 bg-slate-950/45 p-4 font-mono text-xs text-slate-300`}>
        <div className="mb-4 flex items-center justify-between text-slate-500">
          <span>project.trace</span>
          <span className="text-cyan-200">active</span>
        </div>
        <div className="space-y-2">
          {project.thumbnailLines.map((line) => (
            <p key={line}>
              <span className="text-orange-300">&gt;</span> {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
