"use client"

import { MotionConfig, motion } from "framer-motion"
import { HeroSection } from "./hero-section"
import { OverviewSection } from "./overview-section"
import { StatsSection } from "./stats-section"
import { SubsidiariesSection } from "./subsidiaries-section"
import { PartnersSection } from "./partners-section"
import { CtaSection } from "./cta-section"

function MotionBlock({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0.01, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function HomePage() {
  const step = 0.05
  let t = 0
  const next = () => {
    const d = t
    t += step
    return d
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-background">
        <HeroSection />

        <div className="container mx-auto px-4 md:px-6 pt-14 pb-6 md:pt-24 md:pb-8 relative z-10">
          <MotionBlock delay={next()}>
            <OverviewSection />
          </MotionBlock>
          <MotionBlock delay={next()}>
            <SubsidiariesSection />
          </MotionBlock>
          <MotionBlock delay={next()}>
            <PartnersSection />
          </MotionBlock>
          <MotionBlock delay={next()}>
            <CtaSection />
          </MotionBlock>
          <MotionBlock delay={next()}>
            <StatsSection />
          </MotionBlock>
        </div>
      </div>
    </MotionConfig>
  )
}
