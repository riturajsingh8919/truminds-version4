import {
  AboutSection,
  GivingBackSection,
  HeroSection,
  HomeResourcesSection,
  PlatformSection,
  ServicesSection,
  TherapeuticSection,
} from "@/components/home/HomeContent";
import { ConsultationJourney } from "@/components/home/ConsultationJourney";
import { GlobalPresenceSection } from "@/components/home/GlobalPresenceSection";
import { LeadershipSection } from "@/components/home/LeadershipSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <LeadershipSection />
      <ServicesSection />
      <TherapeuticSection />
      <PlatformSection />
      <GivingBackSection />
      <ConsultationJourney />
      <HomeResourcesSection />
      <GlobalPresenceSection />
    </>
  );
}
