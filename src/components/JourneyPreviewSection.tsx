import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { activeJourneyIds, journeyItems, journeyTypeLabels, type JourneyType } from "@/data/journey";
import { SectionHeading } from "./SectionHeading";

const badgeStyles: Record<JourneyType, string> = {
  work: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
  education: "border-teal-300/25 bg-teal-300/10 text-teal-100",
  organization: "border-orange-300/25 bg-orange-300/10 text-orange-100",
  training: "border-violet-300/25 bg-violet-300/10 text-violet-100",
};

export function JourneyPreviewSection() {
  const activeItems = activeJourneyIds
    .map((id) => journeyItems.find((item) => item.id === id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <section id="journey" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="03 / timeline"
        title="Professional Journey"
        description="A compact snapshot of the active work, study, organization, and training signals shaping my current cybersecurity path."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {activeItems.map((item) =>
          item ? (
            <article
              key={item.id}
              className="glass-card rounded-[24px] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-[0_0_34px_rgba(52,245,255,0.1)] sm:p-6"
            >
              <div className="mb-4 flex flex-wrap items-center gap-2">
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
              <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-300">
                {item.highlights.slice(0, 2).map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-300" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ) : null,
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/journey"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/35 px-5 py-3 font-mono text-sm text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          View Full Journey
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
