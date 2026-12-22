"use client"

import React, { useState, useEffect, useCallback, useMemo } from "react"
import Image from "next/image"
import {
  MessageCircle,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowUpRight,
  Phone,
  MapPin,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export interface MediaUpdateItem {
  id: string
  date: string
  category: string
  title: string
  image: string
  whatsappNumber: string
  whatsappMsg: string
  shortDesc: string
  highlights: string[]
  contactLine?: string
  address?: string
}

interface MediaContentProps {
  updates: MediaUpdateItem[]
}

export function MediaContent({ updates }: MediaContentProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(updates.map((u) => u.category)))],
    [updates]
  )

  const filteredUpdates = useMemo(() => {
    if (selectedCategory === "All") return updates
    return updates.filter((u) => u.category === selectedCategory)
  }, [updates, selectedCategory])

  const activeItem =
    selectedIndex !== null ? filteredUpdates[selectedIndex] ?? null : null

  const handleClose = useCallback(() => {
    setSelectedIndex(null)
  }, [])

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null
      return prev === 0 ? filteredUpdates.length - 1 : prev - 1
    })
  }, [filteredUpdates.length])

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null
      return prev === filteredUpdates.length - 1 ? 0 : prev + 1
    })
  }, [filteredUpdates.length])

  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose()
      if (e.key === "ArrowLeft") handlePrev()
      if (e.key === "ArrowRight") handleNext()
    }

    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [selectedIndex, handleClose, handlePrev, handleNext])

  const buildWhatsappUrl = (item: MediaUpdateItem) => {
    const digits = item.whatsappNumber.replace(/\D/g, "")
    return `https://wa.me/${digits}?text=${encodeURIComponent(item.whatsappMsg)}`
  }

  return (
    <>
      {/* Category Filter Bar */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => {
          const count =
            cat === "All"
              ? updates.length
              : updates.filter((u) => u.category === cat).length
          const isActive = selectedCategory === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat)
                setSelectedIndex(null)
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors duration-150 border ${
                isActive
                  ? "bg-[#000842] text-white border-[#000842]"
                  : "bg-card text-muted-foreground border-border hover:border-[#000842]/40 hover:text-foreground"
              }`}
            >
              <span>{cat}</span>
              <span className={isActive ? "ml-1.5 text-white/75" : "ml-1.5 text-muted-foreground/70"}>
                ({count})
              </span>
            </button>
          )
        })}
      </div>

      {/* Clean Editorial Media Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-7xl mx-auto mb-16">
        {filteredUpdates.map((item, index) => {
          const whatsappUrl = buildWhatsappUrl(item)

          return (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl bg-card border border-border hover:border-[#000842]/35 shadow-editorial transition-[border-color,transform] duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                {/* Clean Poster Display (no dark overlay hiding artwork text) */}
                <div
                  onClick={() => setSelectedIndex(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setSelectedIndex(index)
                    }
                  }}
                  aria-label={`View full details and poster for ${item.title}`}
                  className="relative aspect-square overflow-hidden bg-white border-b border-border cursor-pointer group/img focus:outline-none focus:ring-2 focus:ring-[#000842] focus:ring-inset"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={index < 3}
                    className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/img:scale-[1.03]"
                  />

                  {/* Subtle corner expand affordance */}
                  <div className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-[#000842]/85 text-white opacity-90 sm:opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 shadow-sm">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Editorial Card Body */}
                <div className="p-6 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A4002F]">
                      {item.category}
                    </span>
                    <span className="text-[11px] text-muted-foreground font-medium">
                      {item.date}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold font-heading text-[#000842] leading-snug tracking-tight">
                    {item.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.shortDesc}
                  </p>

                  {/* Concise Top Highlights */}
                  <ul className="space-y-2 pt-3 border-t border-border/70">
                    {item.highlights.slice(0, 3).map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-foreground/85 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {item.highlights.length > 3 && (
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className="text-[11px] font-semibold text-[#000842] hover:underline cursor-pointer"
                    >
                      +{item.highlights.length - 3} more highlight{item.highlights.length - 3 > 1 ? "s" : ""} in Details
                    </button>
                  )}
                </div>
              </div>

              {/* Card Actions Footer */}
              <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors duration-150 active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-lg border border-border bg-background hover:bg-secondary text-[#000842] text-xs font-semibold transition-colors duration-150 cursor-pointer active:scale-[0.98]"
                >
                  <span>Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          )
        })}
      </div>

      {/* Split-View Editorial Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-3 sm:p-6 md:p-8"
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-40 p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous Button */}
            {filteredUpdates.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  handlePrev()
                }}
                className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-40 p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Previous announcement"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Next Button */}
            {filteredUpdates.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  handleNext()
                }}
                className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-40 p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Next announcement"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            {/* Modal Container */}
            <motion.div
              key={activeItem.id}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-2xl bg-card border border-border shadow-2xl grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left: Full Resolution Poster */}
              <div className="lg:col-span-7 bg-slate-950 flex items-center justify-center p-4 sm:p-6">
                <div className="relative w-full aspect-square max-h-[72vh]">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Right: Clean Structured Editorial Details */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-card">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-[0.16em] text-[#A4002F]">
                      {activeItem.category}
                    </span>
                    <span className="text-muted-foreground font-mono">
                      {selectedIndex + 1} / {filteredUpdates.length}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#000842] leading-snug">
                    {activeItem.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {activeItem.shortDesc}
                  </p>

                  <div className="pt-4 border-t border-border space-y-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground block">
                      Key Highlights
                    </span>
                    <ul className="space-y-2.5">
                      {activeItem.highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {(activeItem.contactLine || activeItem.address) && (
                    <div className="pt-4 border-t border-border space-y-1.5 text-xs text-muted-foreground">
                      {activeItem.contactLine && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-[#000842] shrink-0" />
                          <span className="font-medium text-foreground">
                            {activeItem.contactLine}
                          </span>
                        </div>
                      )}
                      {activeItem.address && (
                        <div className="flex items-start gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#A4002F] shrink-0 mt-0.5" />
                          <span>{activeItem.address}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <a
                  href={buildWhatsappUrl(activeItem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors duration-150 active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
