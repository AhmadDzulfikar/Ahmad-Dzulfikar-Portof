"use client";

import { FolderCode } from "lucide-react";
import { ExploreCard } from "./ExploreCard";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
      <ExploreCard
        href="/projects"
        icon={FolderCode}
        eyebrow="04 / build logs"
        heading="Explore My Projects"
        description="A collection of secure web systems, full-stack applications, automation workflows, and cybersecurity-related builds."
        buttonLabel="View Projects"
      />
    </section>
  );
}
