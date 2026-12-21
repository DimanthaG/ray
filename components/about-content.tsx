"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Mail, Phone, MapPin, Building2, ExternalLink } from "lucide-react"
import mockAgents from "@/sampledata/mockAgents"
import { Button } from "@/components/ui/button"
import { RaytronicsGroupLogo } from "@/components/ui/raytronics-group-logo"

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=86+Old+Kottawa+Rd+Nugegoda+Sri+Lanka"

export default function AboutContent() {
  return (
    <div className="relative min-h-screen bg-background py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10 space-y-20">
        {/* Header & Vision Mission */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="text-center space-y-4 max-w-3xl mx-auto"
        >
          <p className="eyebrow-text">
            Raytronics <span className="font-heading-now tracking-wider text-sm">GROUP</span> Heritage
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-[#000842] tracking-tight">
            About Raytronics{" "}
            <span className="font-heading-now tracking-[0.02em] font-normal">GROUP</span>
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            A multi-faceted business group combining 30+ years of heritage across digital marketing, precious gemstones, prime real estate, e-commerce, and professional tech education.
          </p>
        </motion.div>

        {/* Group History & Legacy Section */}
        <section id="history" className="scroll-mt-24 max-w-5xl mx-auto rounded-2xl bg-card border border-border p-8 sm:p-12 md:p-14 shadow-editorial space-y-6 text-center">
          {/* Official Raytronics GROUP Logo */}
          <div className="flex justify-center pb-1">
            <RaytronicsGroupLogo size="lg" />
          </div>

          <p className="eyebrow-text">30+ Years of Excellence</p>

          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#000842] tracking-tight">
            A Legacy of Trust, Innovation &amp; Diversified Growth
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Established in 1993, Raytronics <span className="font-heading-now tracking-wide text-[#000842]">GROUP</span> has evolved over three decades from an IT pioneer into one of Sri Lanka’s dynamic multi-sector conglomerates. Built on an unyielding foundation of integrity, quality, and forward-thinking vision, we drive growth across international gem trade, prime real estate, retail e-commerce, and global education pathways—connecting Sri Lankan potential with global opportunities.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border pt-6 border-t border-border text-center">
            <div className="px-4 py-3 md:py-1">
              <div className="text-2xl sm:text-3xl font-bold text-[#000842] font-heading">30+</div>
              <div className="text-xs text-muted-foreground mt-1">Years Experience</div>
            </div>
            <div className="px-4 py-3 md:py-1">
              <div className="text-2xl sm:text-3xl font-bold text-[#000842] font-heading">5+</div>
              <div className="text-xs text-muted-foreground mt-1">Group Companies</div>
            </div>
            <div className="px-4 py-3 md:py-1">
              <div className="text-2xl sm:text-3xl font-bold text-[#000842] font-heading">10K+</div>
              <div className="text-xs text-muted-foreground mt-1">Global Clients</div>
            </div>
            <div className="px-4 py-3 md:py-1">
              <div className="text-2xl sm:text-3xl font-bold text-[#000842] font-heading">Global</div>
              <div className="text-xs text-muted-foreground mt-1">Trade Network</div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section id="vision-mission" className="scroll-mt-24 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-card border border-border shadow-editorial space-y-3">
            <p className="eyebrow-text">Direction</p>
            <h3 className="text-2xl font-bold font-heading text-[#000842]">Our Vision</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To be a premier, highly trusted Sri Lankan conglomerate that bridges local excellence with global markets—empowering industries, international gemstone collectors, real estate investors, and students through world-class quality, operational integrity, and modern innovation.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-card border border-border shadow-editorial space-y-3">
            <p className="eyebrow-text">Purpose</p>
            <h3 className="text-2xl font-bold font-heading text-[#000842]">Our Mission</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Delivering uncompromised excellence across all group sectors by offering ethically sourced certified Ceylon gemstones, value-driven property developments, accessible global education pathways, and seamless retail tech solutions, while fostering sustainable, long-term trade relationships globally.
            </p>
          </div>
        </section>

        {/* Leadership & Board of Directors Section */}
        <section id="leadership" className="scroll-mt-24 space-y-10">
          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <p className="eyebrow-text">Executive Leadership</p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#000842] tracking-tight">Board of Directors &amp; Leadership</h2>
            <p className="text-sm text-muted-foreground">
              Guiding Raytronics <span className="font-heading-now tracking-wide text-[#000842]">GROUP</span> towards global expansion and operational perfection.
            </p>
          </div>

          {/* Team Grid with Circular Portrait Layout (3x2 Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {mockAgents.map((agent: any, index: number) => (
              <motion.article
                key={agent.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.23, 1, 0.32, 1] }}
                className="group overflow-hidden rounded-2xl bg-card border border-border hover:border-[#000842]/35 p-6 shadow-editorial transition-[border-color,transform] duration-200 hover:-translate-y-0.5 flex flex-col justify-between items-center text-center"
              >
                <div className="w-full flex flex-col items-center">
                  {/* Circular Avatar Container with #000842 Border Ring */}
                  <div className="relative w-44 h-44 rounded-full border-2 border-[#000842] p-1 bg-card/80 shadow-lg group-hover:scale-105 transition-transform duration-500 overflow-hidden shrink-0">
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                      <Image
                        src={agent.imageUrl}
                        alt={agent.name}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Director Info */}
                  <div className="mt-5 space-y-1">
                    <h3 className="text-xl font-extrabold font-heading text-foreground leading-snug">
                      {agent.name}
                    </h3>
                    <p className="text-xs font-bold text-[#000842] dark:text-cyan-400 tracking-wider uppercase">
                      {agent.specialty}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed mt-4 text-center">
                    {agent.describe}
                  </p>
                </div>

                {/* Contact Actions */}
                <div className="w-full pt-4 mt-6 border-t border-border/30 space-y-2 text-xs">
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center justify-center gap-2 text-muted-foreground hover:text-[#000842] dark:hover:text-cyan-400 font-medium transition-colors"
                  >
                    <div className="p-1.5 rounded-lg bg-[#000842]/10 dark:bg-cyan-500/10 text-[#000842] dark:text-cyan-400">
                      <Mail className="w-3.5 h-3.5" />
                    </div>
                    <span className="break-all">{agent.email}</span>
                  </a>
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center justify-center gap-2 text-muted-foreground hover:text-[#000842] dark:hover:text-cyan-400 font-medium transition-colors"
                  >
                    <div className="p-1.5 rounded-lg bg-[#000842]/10 dark:bg-cyan-500/10 text-[#000842] dark:text-cyan-400">
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                    <span>{agent.phone}</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Corporate Headquarters Card */}
        <div className="mt-16 max-w-4xl mx-auto rounded-2xl border border-border bg-card p-8 sm:p-10 shadow-editorial text-center">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="p-3 rounded-xl bg-secondary text-[#000842]">
              <Building2 className="w-7 h-7" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#000842]">
              Raytronics <span className="font-heading-now tracking-wide font-normal">GROUP</span> Office
            </h2>
            <address className="text-sm text-muted-foreground not-italic leading-relaxed max-w-md">
              86 Old Kottawa Rd,<br />
              Nugegoda, Sri Lanka
            </address>

            <Button asChild variant="outline" size="sm" className="mt-2">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-semibold"
              >
                <MapPin className="w-4 h-4 text-[#A4002F]" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

