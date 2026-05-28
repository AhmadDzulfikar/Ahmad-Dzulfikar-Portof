"use client";

import { Trophy } from "lucide-react";
import { ExploreCard } from "./ExploreCard";

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
      <ExploreCard
        href="/achievements"
        icon={Trophy}
        eyebrow="05 / recognition"
        heading="Explore My Achievements"
        description="Competitions, certifications, CTF milestones, and recognitions from my cybersecurity and software engineering journey."
        buttonLabel="View Achievements"
        accent="ember"
      />
    </section>
  );
}
