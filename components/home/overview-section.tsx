"use client"

import { RaytronicsGroupLogo } from "@/components/ui/raytronics-group-logo"

const highlights = [
  { value: "30+", label: "Years of Excellence" },
  { value: "5+", label: "Group Companies" },
  { value: "10K+", label: "Global Clients" },
  { value: "Global", label: "Trade Network" },
]

export function OverviewSection() {
  return (
    <section className="relative mb-20 md:mb-28 rounded-2xl border border-border bg-card p-8 sm:p-12 md:p-16 shadow-editorial">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        {/* Official Raytronics GROUP Lockup */}
        <div className="flex justify-center pb-1">
          <RaytronicsGroupLogo size="lg" />
        </div>

        {/* Plain Editorial Eyebrow */}
        <p className="eyebrow-text">30+ Years of Excellence</p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-[#000842] leading-[1.15] tracking-tight">
          A Legacy of Trust, Innovation &amp; Diversified Growth
        </h2>

        <p className="text-muted-foreground text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Established in 1993, Raytronics{" "}
          <span className="font-heading-now tracking-wide text-[#000842]">GROUP</span> has evolved over
          three decades from an IT pioneer into one of Sri Lanka&apos;s dynamic multi-sector
          conglomerates. Built on an unyielding foundation of integrity, quality, and forward-thinking
          vision, we drive growth across international gem trade, prime real estate, retail e-commerce,
          and global education pathways—connecting Sri Lankan potential with global opportunities.
        </p>

        {/* Architectural Metric Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border pt-8 mt-8 border-t border-border">
          {highlights.map((item) => (
            <div key={item.label} className="px-4 py-4 md:py-2 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-[#000842] font-heading tracking-tight">
                {item.value}
              </div>
              <div className="text-xs text-muted-foreground font-medium mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
