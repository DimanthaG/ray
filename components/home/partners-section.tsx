"use client"

import Image from "next/image"
import { partnerLogos } from "@/lib/site-content"

export function PartnersSection() {
  return (
    <section className="mb-20 md:mb-28" aria-labelledby="partners-heading">
      <div className="text-center mb-12 max-w-2xl mx-auto space-y-3">
        <p className="eyebrow-text">Strategic Collaborations</p>
        <h2
          id="partners-heading"
          className="text-3xl md:text-4xl font-bold font-heading text-[#000842] tracking-tight"
        >
          RayEdu Educational Partners
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Partnering with international leaders to deliver world-class education technology, skill
          development, and academic opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center max-w-6xl mx-auto">
        {partnerLogos.map((partner) => (
          <div
            key={partner.id}
            className={`relative aspect-[3/2] flex items-center justify-center p-8 rounded-2xl bg-card border border-border shadow-editorial hover:border-[#000842]/30 hover:-translate-y-0.5 transition-[border-color,transform] duration-200 ${partner.className ?? ""}`}
          >
            <Image
              src={partner.src}
              alt={partner.alt}
              width={300}
              height={150}
              className="max-h-20 w-auto object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
