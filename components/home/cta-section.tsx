"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react"

const instituteHighlights = [
  {
    title: "Top Global Destinations",
    description: "UK, Australia, Canada, Germany, Ireland & USA.",
  },
  {
    title: "Flexible Admissions",
    description: "Options available With or Without IELTS (A/L Results Pending pathways included).",
  },
  {
    title: "Work & Settle",
    description: "Student Scholarships, Work While Studying, 3-Year Post-Study Work Permits, and PR Pathways.",
  },
  {
    title: "Complete Assistance",
    description: "Full Visa Guidance, Course Selection, and Settlement Support.",
  },
]

export function CtaSection() {
  return (
    <section
      className="relative mb-16 md:mb-24 overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-12 md:p-16 shadow-editorial"
      aria-labelledby="institute-heading"
    >
      {/* Signature crimson & navy top accent bar */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#000842] via-[#A4002F] to-[#000842]" />

      <div className="flex justify-center mb-6">
        <Image
          src="/logos/Raytronics Insitute.png"
          alt="Raytronics Institute Logo"
          width={280}
          height={90}
          className="h-14 sm:h-18 w-auto object-contain"
        />
      </div>

      <div className="max-w-4xl mx-auto space-y-6 text-center">
        <p className="eyebrow-text">Raytronics Institute • Global Education</p>

        <h2
          id="institute-heading"
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#000842] font-heading leading-tight tracking-tight"
        >
          Your Pathway to World-Class Global Higher Education
        </h2>

        <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          Empowering Sri Lankan Students to Pursue International Degrees, Scholarships, and Global
          Career Opportunities Across Premier Destinations. Backed by over 30 years of trust,
          Raytronics <span className="font-heading-now tracking-wide text-[#000842]">GROUP</span> (via
          Raytronics Institute) offers comprehensive guidance for students aiming to study abroad.
          Partnering with global platforms like ApplyBoard, Skill Development Council Canada, and
          leading universities, we provide end-to-end support—from university admission to visa
          processing and PR pathways.
        </p>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-4 max-w-3xl mx-auto">
          {instituteHighlights.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 p-4 rounded-xl bg-background border border-border"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center pt-4">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
          >
            <a
              href="https://wa.me/94705599167?text=Hi%20Raytronics%20Institute%2C%20I%20would%20like%20to%20inquire%20about%20global%20higher%20education%20pathways."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>Inquire on WhatsApp</span>
            </a>
          </Button>

          <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
            <Link href="/institute" className="inline-flex items-center gap-2">
              <span>Explore Raytronics Institute</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
