"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  Globe,
  MapPin,
  Phone,
  MessageCircle,
  Mail,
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
        agent.code.toLowerCase().includes(q) ||
        (agent.email?.toLowerCase().includes(q) ?? false)
      return matchesDistrict && matchesQuery
    })
  }, [selectedDistrict, searchQuery])

  return (
    <div className="relative min-h-screen bg-background py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="text-center max-w-3xl mx-auto space-y-5 mb-12"
        >
          <p className="eyebrow-text">Authorized Regional Network • Sri Lanka</p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-[#000842] tracking-tight">
            Our Authorized Agents
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Connect with Raytronics Group&apos;s officially appointed regional representatives across Sri Lanka. Select your district below
            to find your nearest verified agent.
          </p>

          {/* Clean Editorial Summary Strip */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs font-semibold text-muted-foreground border-t border-border/70 max-w-xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <UserCheck className="w-4 h-4 text-[#000842]" />
              <span>{companyAgents.length} Verified Agents</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <MapPin className="w-4 h-4 text-[#A4002F]" />
              <span>{agentDistricts.length} Operating Districts</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Official Representatives</span>
            </span>
          </div>
        </motion.div>

        {/* Filter & Search Bar */}
        <div className="max-w-6xl mx-auto mb-10 rounded-2xl bg-card border border-border p-5 sm:p-6 shadow-editorial space-y-5">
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

          {/* District Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedDistrict("All")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors duration-150 border ${
                selectedDistrict === "All"
                  ? "bg-[#000842] text-white border-[#000842]"
                  : "bg-background text-muted-foreground border-border hover:border-[#000842]/40 hover:text-foreground"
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
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors duration-150 border ${
                    active
                      ? "bg-[#000842] text-white border-[#000842]"
                      : "bg-background text-muted-foreground border-border hover:border-[#000842]/40 hover:text-foreground"
                  }`}
                >
                  <MapPin className="w-3 h-3" />
                  <span>{district}</span>
                  <span className={active ? "text-white/75" : "text-muted-foreground/70"}>
                    ({count})
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Agents Grid */}
        {filteredAgents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredAgents.map((agent, index) => {
              const mapsQuery = encodeURIComponent(`${agent.address}, ${agent.district}, Sri Lanka`)
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`

              return (
                <motion.article
                  key={agent.code}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.04, ease: [0.23, 1, 0.32, 1] }}
                  className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-[#000842]/35 p-6 shadow-editorial transition-[border-color,transform] duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
                >
                  {/* Signature navy top accent bar */}
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-[#000842]" />

                  <div className="space-y-5">
                    {/* Highlighted District + Agent Code Header */}
                    <div className="flex items-start justify-between gap-3 pt-1">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#000842] text-white text-xs font-bold tracking-wide">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{agent.district}</span>
                      </div>

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-secondary text-[#000842] text-[11px] font-mono font-bold shrink-0">
                        <BadgeCheck className="w-3.5 h-3.5 text-[#A4002F]" />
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

                      {/* Phone Number / WhatsApp */}
                      <div className="flex items-start gap-3 text-muted-foreground">
                        <div
                          className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                            agent.phone && agent.whatsappOnly
                              ? "bg-emerald-500/10 text-emerald-600"
                              : "bg-brand/10 text-brand"
                          }`}
                        >
                          {agent.phone && agent.whatsappOnly ? (
                            <MessageCircle className="w-4 h-4" />
                          ) : (
                            <Phone className="w-4 h-4" />
                          )}
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 block">
                            {agent.phone
                              ? agent.whatsappOnly
                                ? "WhatsApp Only"
                                : "Phone Number"
                              : "Head Office"}
                          </span>
                          {agent.phone ? (
                            agent.whatsappOnly ? (
                              <a
                                href={`https://wa.me/${agent.phone.replace(/\D/g, "").replace(/^0/, "94")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-600 transition-colors block"
                              >
                                {agent.phone}
                              </a>
                            ) : (
                              <a
                                href={`tel:${agent.phone.replace(/\s+/g, "")}`}
                                className="text-xs sm:text-sm font-semibold text-foreground hover:text-brand transition-colors block"
                              >
                                {agent.phone}
                              </a>
                            )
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

                      {/* Email Address (when available) */}
                      {agent.email && (
                        <div className="flex items-start gap-3 text-muted-foreground">
                          <div className="p-2 rounded-xl bg-brand/10 text-brand shrink-0 mt-0.5">
                            <Mail className="w-4 h-4" />
                          </div>
                          <div className="space-y-0.5 min-w-0">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 block">
                              Email
                            </span>
                            <a
                              href={`mailto:${agent.email}`}
                              className="text-xs sm:text-sm font-medium text-foreground hover:text-brand transition-colors block break-all"
                            >
                              {agent.email}
                            </a>
                          </div>
                        </div>
                      )}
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
        <div className="mt-16 max-w-4xl mx-auto rounded-2xl border border-border bg-card p-8 sm:p-10 shadow-editorial text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="p-3 rounded-xl bg-secondary text-[#000842]">
              <Building2 className="w-7 h-7" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#000842]">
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
        </div>
      </div>
    </div>
  )
}
