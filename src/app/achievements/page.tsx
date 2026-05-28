import type { Metadata } from "next";
import { AchievementsExplorer } from "@/components/AchievementsExplorer";
import { PageHero } from "@/components/PageHero";
import { SiteFrame } from "@/components/SiteFrame";

export const metadata: Metadata = {
  title: "Achievements | Ahmad Dzulfikar As Shavy",
  description:
    "Awards, achievements, certifications, and cybersecurity competition recognition for Ahmad Dzulfikar As Shavy.",
};

export default function AchievementsPage() {
  return (
    <SiteFrame>
      <PageHero
        eyebrow="05 / RECOGNITION"
        title="Awards & Achievements"
        description="Recognition from competitions, certifications, cybersecurity events, software projects, and academic or organizational milestones."
      />
      <AchievementsExplorer />
    </SiteFrame>
  );
}
