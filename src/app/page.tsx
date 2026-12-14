import HeroSection from "@/components/HeroSection";
import PartnersSection from "@/components/PartnersSection";
import FactsSection from "@/components/FactsSection";
import CommunitySection from "@/components/CommunitySection";
import NetworkSection from "@/components/NetworkSection";
import UpcomingEventSection from "@/components/UpcomingEventSection";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <PartnersSection />
        <FactsSection />
        <CommunitySection />
        <UpcomingEventSection />
        <NetworkSection />
      </main>
    </>
  );
}
