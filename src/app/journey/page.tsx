import type { Metadata } from "next";
import { JourneySection } from "@/components/JourneySection";
import { PageHero } from "@/components/PageHero";
import { SiteFrame } from "@/components/SiteFrame";

export const metadata: Metadata = {
  title: "Journey | Ahmad Dzulfikar As Shavy",
  description:
    "Work, education, organizations, and training that shaped Ahmad Dzulfikar As Shavy's path toward application security and resilient backend systems.",
};

export default function JourneyPage() {
  return (
    <SiteFrame>
      <PageHero
        eyebrow="03 / TIMELINE"
        title="Professional Journey"
        description="Work, education, organizations, and training that shaped my path toward application security and resilient backend systems."
      />
      <JourneySection />
    </SiteFrame>
  );
}
