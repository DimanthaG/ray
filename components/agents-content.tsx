"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  Globe,
  MapPin,
  Phone,
  ShieldCheck,
  Search,
  UserCheck,
  ArrowRight,
  Building2,
  BadgeCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { companyAgents, agentDistricts } from "@/lib/agents-data"

export default function AgentsContent() {
  const [selectedDistrict, setSelectedDistrict] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState<string>("")

  const filteredAgents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return companyAgents.filter((agent) => {
      const matchesDistrict =
        selectedDistrict === "All" || agent.district === selectedDistrict
      const matchesQuery =
        !q ||
        agent.fullName.toLowerCase().includes(q) ||
        agent.district.toLowerCase().includes(q) ||
        agent.address.toLowerCase().includes(q) ||
        agent.code.toLowerCase().includes(q)
      return matchesDistrict && matchesQuery
    })
  }, [selectedDistrict, searchQuery])

  return (
    <div className="relative min-h-screen bg-background overflow-hidden py-12 md:py-20">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[30rem] w-[min(100%,60rem)] bg-gradient-to-tr from-brand/20 via-cyan-500/15 to-indigo-600/10 blur-[140px]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-5 mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-bold text-brand">
            <Globe className="h-4 w-4" />
            <span>Authorized Regional Network • Sri Lanka 🇱🇰</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-heading text-foreground tracking-tight">
            Our Authorized <span className="text-gradient">Agents</span>
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Connect with Raytronics Group&apos;s officially appointed regional representatives across Sri Lanka.
            Select your district below to find your nearest verified agent.
          </p>

          {/* Quick Stats Strip */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 pt-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-card/70 border border-border/60 backdrop-blur-md text-xs font-semibold text-foreground shadow-sm">
              <UserCheck className="w-4 h-4 text-brand" />
              <span>{companyAgents.length} Verified Agents</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-card/70 border border-border/60 backdrop-blur-md text-xs font-semibold text-foreground shadow-sm">
              <MapPin className="w-4 h-4 text-brand" />
              <span>{agentDistricts.length} Operating Districts</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-card/70 border border-border/60 backdrop-blur-md text-xs font-semibold text-foreground shadow-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Official Raytronics Representatives</span>
            </div>
          </div>
        </motion.div>

        {/* Filter & Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="max-w-6xl mx-auto mb-10 rounded-3xl bg-card/70 border border-border/60 backdrop-blur-xl p-5 sm:p-6 shadow-sm space-y-5"
        >
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by agent name, district, code, or address..."
                className="pl-10 rounded-xl border-border/60 bg-background/60 focus:border-brand focus:ring-brand"
              />
            </div>

            <div className="text-xs font-medium text-muted-foreground">
              Showing <span className="font-bold text-foreground">{filteredAgents.length}</span> of{" "}
              <span className="font-bold text-foreground">{companyAgents.length}</span> agents
            </div>
          </div>

          {/* District Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedDistrict("All")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border ${
                selectedDistrict === "All"
                  ? "bg-brand text-white border-brand shadow-md shadow-brand/25"
                  : "bg-background/60 text-muted-foreground border-border/60 hover:border-brand/40 hover:text-foreground"
              }`}
            >
              All Districts ({companyAgents.length})
            </button>

            {agentDistricts.map((district) => {
              const count = companyAgents.filter((a) => a.district === district).length
              const active = selectedDistrict === district
              return (
                <button
                  key={district}
                  type="button"
                  onClick={() => setSelectedDistrict(district)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border ${
                    active
                      ? "bg-brand text-white border-brand shadow-md shadow-brand/25"
                      : "bg-background/60 text-muted-foreground border-border/60 hover:border-brand/40 hover:text-foreground"
                  }`}
                >
                  <MapPin className="w-3 h-3" />
                  <span>{district}</span>
                  <span className={active ? "text-white/80" : "text-muted-foreground/70"}>
                    ({count})
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Agents Grid */}
        {filteredAgents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredAgents.map((agent, index) => {
              const mapsQuery = encodeURIComponent(`${agent.address}, ${agent.district}, Sri Lanka`)
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`

              return (
                <motion.article
                  key={agent.code}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-3xl bg-card/75 border border-border/60 hover:border-brand/50 backdrop-blur-xl p-6 shadow-sm hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Subtle top accent bar */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-cyan-500 to-indigo-500 opacity-80" />

                  <div className="space-y-5">
                    {/* Highlighted District + Agent Code Header */}
                    <div className="flex items-start justify-between gap-3 pt-1">
                      <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-brand to-indigo-600 text-white text-xs font-bold shadow-md shadow-brand/20">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{agent.district}</span>
                      </div>

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand/10 border border-brand/20 text-brand text-[11px] font-mono font-bold shrink-0">
                        <BadgeCheck className="w-3.5 h-3.5" />
                        <span>{agent.code}</span>
                      </span>
                    </div>

                    {/* Agent Name */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Authorized Agent
                      </span>
                      <h2 className="text-lg sm:text-xl font-extrabold font-heading text-foreground group-hover:text-brand transition-colors leading-snug">
                        {agent.title} {agent.fullName}
                      </h2>
                    </div>

                    {/* Details List */}
                    <div className="space-y-3 pt-2 border-t border-border/40 text-sm">
                      {/* Address */}
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors group/addr"
                      >
                        <div className="p-2 rounded-xl bg-brand/10 text-brand shrink-0 mt-0.5">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 block">
                            Address
                          </span>
                          <span className="text-xs sm:text-sm leading-relaxed block group-hover/addr:text-brand transition-colors">
                            {agent.address}
                          </span>
                        </div>
                      </a>

                      {/* Phone Number */}
                      <div className="flex items-start gap-3 text-muted-foreground">
                        <div className="p-2 rounded-xl bg-brand/10 text-brand shrink-0 mt-0.5">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 block">
                            Phone Number
                          </span>
                          {agent.phone ? (
                            <a
                              href={`tel:${agent.phone.replace(/\s+/g, "")}`}
                              className="text-xs sm:text-sm font-semibold text-foreground hover:text-brand transition-colors block"
                            >
                              {agent.phone}
                            </a>
                          ) : (
                            <a
                              href="tel:+94112813808"
                              className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-brand transition-colors block"
                            >
                              011 281 3808{" "}
                              <span className="text-[11px] text-muted-foreground/75">
                                (Head Office)
                              </span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 pt-3.5 border-t border-border/30 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified Agent</span>
                    </span>
                    <span className="font-mono">Since {agent.letterDate}</span>
                  </div>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <div className="max-w-md mx-auto text-center py-16 space-y-4">
            <p className="text-sm text-muted-foreground">
              No agents matched your current search or district filter.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedDistrict("All")
                setSearchQuery("")
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}

        {/* Bottom CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-16 max-w-4xl mx-auto rounded-3xl border border-brand/25 bg-card/70 backdrop-blur-xl p-8 sm:p-10 shadow-sm text-center relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-brand/10 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center space-y-4">
            <div className="p-3 rounded-2xl bg-brand/10 text-brand">
              <Building2 className="w-7 h-7" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground">
              Need Direct Assistance or Want to Join Our Network?
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
              Reach out to our Nugegoda Head Office to verify an agent or apply to become an official
              Raytronics Group regional representative in your district.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button asChild variant="brand-glow">
                <Link href="/contact" className="inline-flex items-center gap-2">
                  <span>Contact Head Office</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/about">About Raytronics Group</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
