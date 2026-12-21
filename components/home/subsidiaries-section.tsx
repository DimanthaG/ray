"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { subsidiaries } from "@/lib/site-content"

export function SubsidiariesSection() {
  return (
    <section className="mb-20 md:mb-28" aria-labelledby="group-heading">
      <div className="text-center mb-12 max-w-2xl mx-auto space-y-3">
        <p className="eyebrow-text">
          Raytronics <span className="font-heading-now tracking-wider text-sm">GROUP</span> Portfolio
        </p>
        <h2
          id="group-heading"
          className="text-3xl md:text-4xl font-bold font-heading text-[#000842] tracking-tight"
        >
          Our Group Companies &amp; Ventures
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Operating across certified gemstones, prime real estate, retail e-commerce, global education,
          and international trade exhibitions.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 items-stretch max-w-6xl mx-auto">
        {subsidiaries.map((subsidiary) => {
          const isComingSoon = !subsidiary.href

          const card = (
            <div
              className={`group relative flex flex-col items-center justify-between p-6 rounded-2xl bg-card border border-border min-h-[168px] transition-[border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isComingSoon
                  ? "opacity-60"
                  : "hover:border-[#000842]/35 hover:shadow-editorial hover:-translate-y-0.5 cursor-pointer"
              }`}
            >
              <div className="relative w-full h-20 overflow-hidden flex items-center justify-center">
                <Image
                  src={subsidiary.logo}
                  alt={subsidiary.name}
                  width={200}
                  height={100}
                  className="h-20 w-auto object-contain scale-[2.15] transition-transform duration-300 group-hover:scale-[2.28]"
                  loading="lazy"
                />
              </div>

              <div className="mt-4 flex items-center gap-1.5 pt-3 border-t border-border/70 w-full justify-center">
                <span className="text-xs font-semibold text-foreground group-hover:text-[#000842] transition-colors">
                  {subsidiary.name}
                </span>
                {subsidiary.href ? (
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A4002F] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                ) : (
                  <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    Group
                  </span>
                )}
              </div>
            </div>
          )

          if (subsidiary.href) {
            return (
              <Link
                key={subsidiary.id}
                href={subsidiary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                {card}
              </Link>
            )
          }

          return <div key={subsidiary.id}>{card}</div>
        })}
      </div>
    </section>
  )
}
