"use client";

import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Achievement } from "@/data/achievements";
import { achievementCategoryLabels } from "@/data/achievements";

type AchievementModalProps = {
  achievement: Achievement;
  onClose: () => void;
};

const accentMap: Record<Achievement["accent"], string> = {
  cyan: "from-cyan-300/28 to-blue-500/10 text-cyan-100",
  ember: "from-orange-300/28 to-red-500/10 text-orange-100",
  teal: "from-teal-300/28 to-cyan-500/10 text-teal-100",
};

export function AchievementVisual({ achievement, large = false }: { achievement: Achievement; large?: boolean }) {
  const image = achievement.images[0];
  const isPortrait = achievement.imageMode === "portrait";

  if (image) {
    return (
      <div
        className={`relative overflow-hidden rounded-[20px] border border-cyan-300/12 bg-slate-950 ${
          large
            ? isPortrait
              ? "mx-auto aspect-[3/4] max-h-[72vh] w-full max-w-sm"
              : "min-h-72"
            : "min-h-44"
        }`}
      >
        <Image
          src={image}
          alt={`${achievement.title} evidence`}
          fill
          sizes={large ? "(min-width: 1024px) 40vw, 90vw" : "(min-width: 1280px) 30vw, 90vw"}
          className={`transition duration-300 group-hover:scale-105 ${large ? "object-contain" : "object-cover"}`}
        />
        {!large ? (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-100/80">
              {achievement.visualLabels[0]}
            </p>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[20px] border border-cyan-300/12 bg-gradient-to-br ${accentMap[achievement.accent]} ${
        large ? "min-h-72 p-8" : "min-h-44 p-5"
      }`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px] transition duration-300 group-hover:scale-105" />
      <div className="absolute right-6 top-6 h-20 w-20 rounded-full border border-current/20" />
      <div className="absolute bottom-6 left-6 h-14 w-14 rounded-full border border-current/20" />
      <div className="relative z-10 flex h-full min-h-[inherit] flex-col justify-between">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-current/70">achievement packet</div>
        <div className="mt-8 space-y-2 font-mono">
          {achievement.visualLabels.map((line) => (
            <p key={line} className={large ? "text-3xl font-bold" : "text-xl font-bold"}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AchievementModal({ achievement, onClose }: AchievementModalProps) {
  const fallbackVisuals = achievement.visualLabels;
  const visualItems = achievement.images.length > 0 ? achievement.images : fallbackVisuals;
  const [visualIndex, setVisualIndex] = useState(0);
  const isPortrait = achievement.imageMode === "portrait";

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") setVisualIndex((index) => (index + 1) % visualItems.length);
      if (event.key === "ArrowLeft") setVisualIndex((index) => (index - 1 + visualItems.length) % visualItems.length);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, visualItems.length]);

  const modalAchievement: Achievement = {
    ...achievement,
    images: achievement.images.length > 0 ? [achievement.images[visualIndex]] : [],
    visualLabels:
      achievement.images.length > 0
        ? [achievement.visualLabels[visualIndex] ?? achievement.visualLabels[0] ?? achievement.title]
        : [fallbackVisuals[visualIndex]],
  };

  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-center bg-[#020611]/82 px-4 py-6 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={achievement.title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="glass-card max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[24px] p-4 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-200/70">achievement detail</p>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-700 bg-slate-950/70 text-slate-200 transition hover:border-cyan-300/45 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            aria-label="Close achievement modal"
            autoFocus
          >
            <X size={18} />
          </button>
        </div>

        <div className={`grid gap-6 ${isPortrait ? "lg:grid-cols-[0.78fr_1.22fr]" : "lg:grid-cols-[0.95fr_1.05fr]"}`}>
          <div>
            <AchievementVisual achievement={modalAchievement} large />
            {visualItems.length > 1 ? (
              <div className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setVisualIndex((index) => (index - 1 + visualItems.length) % visualItems.length)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-cyan-300/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <ChevronLeft size={15} />
                  prev
                </button>
                <span className="font-mono text-xs text-slate-500">
                  {visualIndex + 1} / {visualItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setVisualIndex((index) => (index + 1) % visualItems.length)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-cyan-300/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  next
                  <ChevronRight size={15} />
                </button>
              </div>
            ) : null}
          </div>

          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 font-mono text-xs text-cyan-100">
                {achievement.scope}
              </span>
              <span className="rounded-full border border-orange-300/25 bg-orange-300/10 px-3 py-1 font-mono text-xs text-orange-100">
                {achievement.date}
              </span>
              <span className="rounded-full border border-slate-600/80 bg-slate-950/50 px-3 py-1 font-mono text-xs text-slate-300">
                {achievementCategoryLabels[achievement.category]}
              </span>
            </div>
            <h3 className="font-heading text-4xl leading-tight text-white">{achievement.title}</h3>
            <p className="mt-3 font-semibold text-cyan-100/90">{achievement.organizer}</p>
            {achievement.location ? <p className="mt-2 text-sm text-slate-400">{achievement.location}</p> : null}
            <p className="mt-5 text-sm leading-7 text-slate-300">{achievement.fullDescription}</p>

            {achievement.contribution ? (
              <div className="mt-5 rounded-2xl border border-cyan-300/15 bg-cyan-300/7 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-200/70">contribution</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">{achievement.contribution}</p>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-2">
              {achievement.chips.map((chip) => (
                <span key={chip} className="rounded-full border border-slate-700 bg-slate-950/50 px-3 py-1 font-mono text-[11px] text-slate-300">
                  {chip}
                </span>
              ))}
            </div>

            {achievement.link ? (
              <a
                href={achievement.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/35 px-4 py-2 font-mono text-xs text-cyan-100 transition hover:bg-cyan-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                {achievement.linkLabel ?? "External link"}
                <ExternalLink size={15} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
