"use client";

import { Award, BadgeCheck, Bug, Flag, Images, Sparkles, Target, Trophy } from "lucide-react";
import { useMemo, useState } from "react";
import {
  achievements,
  sortAchievementsByDateDesc,
  type Achievement,
  type AchievementCategory,
} from "@/data/achievements";
import { achievementStats, type AchievementStat } from "@/data/stats";
import { AchievementModal, AchievementVisual } from "./AchievementModal";

type Filter = "all" | AchievementCategory | "awards-recognition";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "competition", label: "Competitions" },
  { id: "certification", label: "Certifications" },
  { id: "bug-bounty", label: "Bug Bounty" },
  { id: "awards-recognition", label: "Awards / Recognition" },
];

const statIconMap: Record<AchievementStat["icon"], typeof Trophy> = {
  trophy: Trophy,
  target: Target,
  badge: BadgeCheck,
  bug: Bug,
  star: Sparkles,
};

const categoryLabel = (category: Achievement["category"]) => {
  if (category === "bug-bounty") return "Bug Bounty";
  return category.charAt(0).toUpperCase() + category.slice(1);
};

type AchievementCardProps = {
  achievement: Achievement;
  onSelect: (achievement: Achievement) => void;
};

function AchievementCard({ achievement, onSelect }: AchievementCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(achievement)}
      className="glass-card group flex h-full cursor-pointer flex-col rounded-[24px] p-4 text-left transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-cyan-300/30 hover:shadow-[0_0_42px_rgba(249,115,22,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
    >
      <div className="relative overflow-hidden rounded-[20px]">
        <AchievementVisual achievement={achievement} />
        {achievement.images.length > 1 ? (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-cyan-100 shadow-[0_0_18px_rgba(52,245,255,0.12)] backdrop-blur-md">
            <Images size={13} />
            {achievement.images.length}
          </span>
        ) : null}
        <div className="absolute inset-0 grid place-items-center bg-slate-950/0 opacity-0 transition duration-300 group-hover:bg-slate-950/35 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-slate-950/80 px-3 py-2 font-mono text-xs text-cyan-100">
            <Award size={14} />
            View details
          </span>
        </div>
      </div>
      <div className="mt-5 flex flex-1 flex-col">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-3 py-1 font-mono text-[11px] text-cyan-100">
            <Flag size={13} />
            {achievement.scope}
          </span>
          <span className="rounded-full border border-orange-300/20 bg-orange-300/8 px-3 py-1 font-mono text-[11px] text-orange-100">
            {achievement.date}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-950/45 px-3 py-1 font-mono text-[11px] text-slate-300">
            {categoryLabel(achievement.category)}
          </span>
        </div>
        <h3 className="font-heading text-2xl leading-7 text-white">{achievement.title}</h3>
        <p className="mt-2 font-semibold text-cyan-100/85">{achievement.organizer}</p>
        <p className="line-clamp-3 mt-3 text-sm leading-7 text-slate-300">{achievement.shortDescription}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {achievement.chips.slice(0, 5).map((chip) => (
            <span key={chip} className="rounded-full border border-slate-700 bg-slate-950/45 px-2.5 py-1 font-mono text-[10px] text-slate-300">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

export function AchievementsExplorer() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  const filteredAchievements = useMemo(() => {
    const sortedAchievements = sortAchievementsByDateDesc(achievements);

    if (activeFilter === "all") return sortedAchievements;
    if (activeFilter === "awards-recognition") {
      return sortedAchievements.filter((achievement) => ["award", "recognition"].includes(achievement.category));
    }
    return sortedAchievements.filter((achievement) => achievement.category === activeFilter);
  }, [activeFilter]);

  const primaryAchievements = filteredAchievements.filter((achievement) => achievement.group === "primary");
  const moreAchievements = filteredAchievements.filter((achievement) => achievement.group === "more");

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {achievementStats.map((stat) => {
          const Icon = statIconMap[stat.icon];

          return (
            <div key={stat.id} className="glass-card rounded-[22px] p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/8 text-cyan-100">
                  <Icon size={18} />
                </span>
                <span className="font-heading text-4xl text-white">{stat.value}</span>
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Achievement filters">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full border px-4 py-2 font-mono text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                activeFilter === filter.id
                  ? "border-orange-300/45 bg-orange-300/12 text-orange-100"
                  : "border-slate-700/80 bg-slate-950/40 text-slate-400 hover:border-slate-500 hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <p className="font-mono text-xs text-slate-500">Showing {filteredAchievements.length} achievements</p>
      </div>

      {activeFilter === "all" ? (
        <div className="mt-8 space-y-12">
          <div>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-200/70">primary signal</p>
                <h2 className="mt-1 font-heading text-3xl text-white">Main Highlights</h2>
              </div>
              <p className="font-mono text-xs text-slate-500">{primaryAchievements.length} featured</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {primaryAchievements.map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} onSelect={setSelectedAchievement} />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/70">additional records</p>
                <h2 className="mt-1 font-heading text-3xl text-white">More Awards</h2>
              </div>
              <p className="font-mono text-xs text-slate-500">{moreAchievements.length} entries</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {moreAchievements.map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} onSelect={setSelectedAchievement} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredAchievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} onSelect={setSelectedAchievement} />
          ))}
        </div>
      )}

      {filteredAchievements.length === 0 ? (
        <div className="glass-card mt-8 rounded-[24px] p-8 text-center text-sm text-slate-400">
          No achievements in this category yet. The data model is ready for future entries.
        </div>
      ) : null}

      {selectedAchievement ? (
        <AchievementModal achievement={selectedAchievement} onClose={() => setSelectedAchievement(null)} />
      ) : null}
    </section>
  );
}
