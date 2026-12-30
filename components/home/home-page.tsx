import { HeroSection } from "./hero-section"
import { OverviewSection } from "./overview-section"
import { StatsSection } from "./stats-section"
import { SubsidiariesSection } from "./subsidiaries-section"
import { PartnersSection } from "./partners-section"
import { CtaSection } from "./cta-section"

export function HomePage() {
  return (
    <div className="relative min-h-screen bg-background">
      <HeroSection />

      <div className="container mx-auto px-4 md:px-6 pt-14 pb-6 md:pt-24 md:pb-8 relative z-10">
        <OverviewSection />
        <SubsidiariesSection />
        <PartnersSection />
        <CtaSection />
        <StatsSection />
      </div>
    </div>
  )
}
