"use client"

import Image from "next/image"

const educationalPartners = [
  {
    name: "ApplyBoard",
    description:
      "Global AI-powered university admissions & scholarship platform connecting students with 1,500+ institutions.",
    logo: "/logos/ApplyBoard-Logo-Blue-WEB-3.webp",
  },
  {
    name: "Skill Development Council Canada",
    description:
      "Canadian vocational certification, professional skill benchmarks & Canadian immigration pathways.",
    logo: "/logos/SDC.jpeg",
  },
  {
    name: "MIBD",
    description:
      "International higher education and professional business development partner expanding global study pathways.",
    logo: "/logos/mibd-logo.webp",
  },
  {
    name: "Raytronics Institute Network",
    description:
      "Direct university articulation & corporate internship pathways backed by 30+ years of Raytronics heritage.",
    logo: "/logos/Raytronics Insitute.png",
  },
]

export function EducationalPartnersSection() {
  return (
    <section className="relative mb-16 md:mb-24 rounded-2xl border border-border bg-card p-8 sm:p-12 text-center shadow-editorial">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-3">
          <p className="eyebrow-text">RayEdu Global Partnerships</p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-[#000842] tracking-tight">
            RayEdu Educational Partners
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Collaborating with leading global admission networks, accreditation bodies, and
            international platforms to ensure seamless student success.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {educationalPartners.map((partner, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-background border border-border hover:border-[#000842]/30 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="h-16 px-3 rounded-lg bg-card border border-border/60 flex items-center justify-center">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={200}
                  height={60}
                  className="max-h-11 w-auto object-contain"
                />
              </div>

              <div>
                <h3 className="text-base font-bold font-heading text-foreground">{partner.name}</h3>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                  {partner.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
