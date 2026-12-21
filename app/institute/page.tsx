import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  BookOpen,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Laptop,
  Briefcase,
  Globe,
  Clock,
  MapPin,
  MessageCircle,
  FileCheck,
  Plane,
} from "lucide-react"
import { EducationalPartnersSection } from "@/components/home/educational-partners-section"

export const metadata: Metadata = {
  title: "Raytronics Institute | Global Higher Education & Visa Pathways",
  description:
    "Raytronics Institute connects Sri Lankan students to top universities in UK, Australia, Canada, Germany, Ireland & USA. Comprehensive admissions, visa guidance & scholarships.",
}

const destinations = [
  {
    country: "United Kingdom",
    code: "gb",
    description: "Fast-track degrees & post-study work visas.",
    badge: "1-Year Masters Available",
  },
  {
    country: "Australia",
    code: "au",
    description: "Top-ranked universities with strong PR pathways.",
    badge: "Post-Study Work Permits",
  },
  {
    country: "Canada",
    code: "ca",
    description: "Skill Development Council Canada pathways & work permits.",
    badge: "PR & Immigration Focus",
  },
  {
    country: "Germany",
    code: "de",
    description: "Low/Free tuition education & tech specializations.",
    badge: "EU Career Hub",
  },
  {
    country: "Ireland",
    code: "ie",
    description: "EU hub for tech and business careers.",
    badge: "2-Year Stay Back",
  },
  {
    country: "USA",
    code: "us",
    description: "Unrivaled research, scholarship, and campus opportunities.",
    badge: "STEM OPT Pathways",
  },
]

export default function InstitutePage() {
  const whatsappApplyUrl = `https://wa.me/94705599167?text=${encodeURIComponent(
    "Hi Raytronics Institute, I want to Apply for International Student Intake."
  )}`

  const whatsappConsultationUrl = `https://wa.me/94705599167?text=${encodeURIComponent(
    "Hi Raytronics Institute, I would like to Book a Free Higher Education Consultation."
  )}`

  return (
    <div className="relative min-h-screen bg-background py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* 1. Hero Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6 mb-16 md:mb-20">
          <p className="eyebrow-text">Raytronics Institute • Global Education Division</p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-[#000842] tracking-tight leading-tight">
            Your Gateway to World-Class Higher Education &amp; Global Careers
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Over 30 years of trust powering Sri Lankan students toward international university admissions, scholarships, and global settlement pathways.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center pt-3">
            <Button asChild size="lg" className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
              <a href={whatsappApplyUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 text-base">
                <MessageCircle className="w-4 h-4" />
                <span>Apply for Intake</span>
              </a>
            </Button>

            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-base">
              <a href={whatsappConsultationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#000842]" />
                <span>Book Free Consultation</span>
              </a>
            </Button>
          </div>
        </div>

        {/* 2. About Raytronics Institute (Quick Overview) */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-card border border-border p-8 sm:p-12 shadow-editorial mb-20 space-y-6 text-center">
          <p className="eyebrow-text">Established 1993</p>

          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#000842] tracking-tight">
            Empowering Students Since 1993
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Raytronics Institute is the educational arm of Raytronics{" "}
            <span className="font-heading-now tracking-wide text-[#000842]">GROUP</span>, dedicated to opening international avenues for Sri Lankan students. Backed by three decades of corporate trust, we offer end-to-end guidance for higher education—from university selection and scholarship applications to complete visa processing and post-study work pathways.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border pt-6 border-t border-border text-center">
            <div className="px-4 py-3 md:py-1">
              <div className="text-2xl sm:text-3xl font-bold text-[#000842] font-heading">30+</div>
              <div className="text-xs text-muted-foreground mt-1">Years of Trust</div>
            </div>
            <div className="px-4 py-3 md:py-1">
              <div className="text-2xl sm:text-3xl font-bold text-[#000842] font-heading">100%</div>
              <div className="text-xs text-muted-foreground mt-1">Visa Guidance</div>
            </div>
            <div className="px-4 py-3 md:py-1">
              <div className="text-2xl sm:text-3xl font-bold text-[#000842] font-heading">6+</div>
              <div className="text-xs text-muted-foreground mt-1">Top Destinations</div>
            </div>
            <div className="px-4 py-3 md:py-1">
              <div className="text-2xl sm:text-3xl font-bold text-[#000842] font-heading">PR</div>
              <div className="text-xs text-muted-foreground mt-1">Settlement Pathways</div>
            </div>
          </div>
        </div>

        {/* 3. Study Destinations (Country Cards Grid) */}
        <div className="max-w-6xl mx-auto mb-20 space-y-10">
          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <p className="eyebrow-text">Global Higher Education</p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#000842] tracking-tight">Choose Your Study Destination</h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Direct representation and pathways to top universities across major countries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-card border border-border p-6 shadow-editorial hover:border-[#000842]/35 hover:-translate-y-0.5 transition-[border-color,transform] duration-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Image
                      src={`https://flagcdn.com/w160/${item.code}.png`}
                      alt={`${item.country} flag`}
                      width={48}
                      height={32}
                      className="rounded-md object-cover shadow-sm border border-border/60"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A4002F]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-heading text-foreground">{item.country}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>

                <Button asChild variant="brand-glow" className="w-full justify-center text-xs font-bold">
                  <a href={whatsappApplyUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <span>Inquire {item.country} Pathways</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* 4. RayEdu Educational Partners Section */}
        <EducationalPartnersSection />

        {/* Campus Location Card */}
        <div className="max-w-4xl mx-auto rounded-3xl border border-brand/30 bg-gradient-to-br from-brand/15 via-card/70 to-cyan-500/10 p-8 sm:p-12 text-center backdrop-blur-2xl shadow-xl space-y-6">
          <div className="p-3 rounded-2xl bg-brand/10 text-brand w-fit mx-auto">
            <MapPin className="w-8 h-8" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground">
            Visit Raytronics Campus &amp; Student Counseling Office
          </h2>

          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            86 Old Kottawa Rd, Nugegoda, Sri Lanka. Meet our expert education counselors for one-on-one guidance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
            <Button asChild size="lg" className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl">
              <a href={whatsappConsultationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                <span>Book Free One-on-One Counseling</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
