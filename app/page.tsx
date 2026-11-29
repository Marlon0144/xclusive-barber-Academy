import type { Metadata } from "next";
import ApplicationModalProvider from "@/components/landing/ApplicationModalProvider";
import HeroSection from "@/components/landing/HeroSection";
import RoiCalculator from "@/components/landing/RoiCalculator";
import SkillTree from "@/components/landing/SkillTree";
import BentoGrid from "@/components/landing/BentoGrid";
import FounderTimeline from "@/components/landing/FounderTimeline";
import FinalCtaCyber from "@/components/landing/FinalCtaCyber";
import ScrollProgress from "@/components/landing/ScrollProgress";
import { buildPageMetadata } from "@/lib/seo/page-meta";

export const metadata: Metadata = buildPageMetadata("/");

/**
 * Landing Cyber-Editorial (SRS003 / PRD003).
 *
 * El árbol es RSC salvo las islas interactivas (ROI, tabs, before/after, quiz,
 * modal). `ApplicationModalProvider` es el único punto de conversión.
 */
export default function Home() {
  return (
    <ApplicationModalProvider>
      <ScrollProgress />
      <div className="cyber-shell flex min-h-screen flex-col overflow-x-hidden bg-cyber-bg text-cyber-text">
        <HeroSection />
        <RoiCalculator />
        <SkillTree />
        <BentoGrid />
        <FounderTimeline />
        <FinalCtaCyber />
      </div>
    </ApplicationModalProvider>
  );
}
