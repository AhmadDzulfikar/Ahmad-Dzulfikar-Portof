import { AchievementsSection } from "@/components/AchievementsSection";
import { ContactSection } from "@/components/ContactSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { Hero } from "@/components/Hero";
import { JourneyPreviewSection } from "@/components/JourneyPreviewSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SiteFrame } from "@/components/SiteFrame";

export default function Home() {
  return (
    <SiteFrame>
      <Hero />
      <ExpertiseSection />
      <JourneyPreviewSection />
      <ProjectsSection />
      <AchievementsSection />
      <ContactSection />
    </SiteFrame>
  );
}
