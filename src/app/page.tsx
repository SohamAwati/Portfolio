import { Navigation } from "@/components/Navigation";
import { ConstellationHero } from "@/components/ConstellationHero";
import { AboutSection } from "@/components/AboutSection";
import { JourneySection } from "@/components/JourneySection";
import { ProjectLabSection } from "@/components/ProjectLabSection";
import { MissionsSection } from "@/components/MissionsSection";
import { OperationsSection } from "@/components/OperationsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { InterestsSection } from "@/components/InterestsSection";
import { FrontierSection } from "@/components/FrontierSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#080A0F] text-[#F2F5FA]">
      <Navigation />
      <main id="main-content">
        <ConstellationHero />
        <AboutSection />
        <JourneySection />
        <ProjectLabSection />
        <MissionsSection />
        <OperationsSection />
        <SkillsSection />
        <CredentialsSection />
        <InterestsSection />
        <FrontierSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
