import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { SiteFrame } from "@/components/SiteFrame";

export const metadata: Metadata = {
  title: "Projects | Ahmad Dzulfikar As Shavy",
  description:
    "Selected projects by Ahmad Dzulfikar As Shavy across secure web development, backend systems, automation, and cybersecurity learning.",
};

export default function ProjectsPage() {
  return (
    <SiteFrame>
      <PageHero
        eyebrow="04 / BUILD LOGS"
        title="Selected Projects"
        description="Projects that reflect my experience in secure web development, backend systems, automation, and cybersecurity learning."
      />
      <ProjectsGrid />
    </SiteFrame>
  );
}
