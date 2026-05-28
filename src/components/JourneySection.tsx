"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import { journeyItems, journeyTypeLabels, type JourneyType } from "@/data/journey";

const filters = ["all", "work", "education", "organization", "training"] as const;
type Filter = (typeof filters)[number];

const filterLabels: Record<Filter, string> = {
  all: "All",
  work: "Work",
  education: "Education",
  organization: "Organization",
  training: "Training",
};

const badgeStyles: Record<JourneyType, string> = {
  work: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
  education: "border-teal-300/25 bg-teal-300/10 text-teal-100",
  organization: "border-orange-300/25 bg-orange-300/10 text-orange-100",
  training: "border-violet-300/25 bg-violet-300/10 text-violet-100",
};

export function JourneySection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const prefersReducedMotion = useReducedMotion();
  const filteredItems = useMemo(
    () => journeyItems.filter((item) => activeFilter === "all" || item.type === activeFilter),
    [activeFilter],
  );

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Journey filters">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-4 py-2 font-mono text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
              activeFilter === filter
                ? "border-orange-300/45 bg-orange-300/12 text-orange-100"
                : "border-slate-700/80 bg-slate-950/40 text-slate-400 hover:border-slate-500 hover:text-white"
            }`}
          >
            {filterLabels[filter]}
          </button>
        ))}
      </div>

      <div className="relative">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300/0 via-cyan-300/30 to-orange-300/0 md:block" />
        <div className="space-y-5">
          {filteredItems.map((item, index) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.24) }}
              className="glass-card relative rounded-[24px] p-5 md:ml-12 md:p-6"
            >
              <span className="absolute -left-[42px] top-8 hidden h-4 w-4 rounded-full border border-cyan-200/60 bg-[#06101b] shadow-[0_0_22px_rgba(52,245,255,0.45)] md:block" />
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${badgeStyles[item.type]}`}>
                      {journeyTypeLabels[item.type]}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                      <CalendarDays size={13} />
                      {item.startDate} - {item.endDate}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl leading-tight text-white">{item.title}</h3>
                  <p className="mt-1 font-semibold text-cyan-100/90">{item.organization}</p>
                  {item.location ? (
                    <p className="mt-2 inline-flex items-center gap-1 text-sm text-slate-400">
                      <MapPin size={14} />
                      {item.location}
                    </p>
                  ) : null}
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-300" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
