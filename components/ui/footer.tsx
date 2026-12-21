"use client"

import Link from "next/link"
import { siteConfig } from "@/app/metadata"
import { RaytronicsGroupLogo } from "@/components/ui/raytronics-group-logo"
import { Mail, MapPin, ArrowUpRight, ShieldCheck, Instagram, Facebook } from "lucide-react"

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Agents", href: "/agents" },
  { name: "Trade Exhibitions", href: "/register-trade-expo" },
  { name: "Be Our Partner", href: "/partners" },
  { name: "Raytronics Institute", href: "/institute" },
  { name: "Media & Updates", href: "/media" },
  { name: "Contact Us", href: "/contact" },
]

const groupNetwork = [
  { name: "Ray Gems & Jewelry", href: "https://www.raygems.lk/" },
  { name: "Ray Realty (Real Estate)", href: "https://www.rayrealtysl.com/" },
  { name: "Ray Mart (E-commerce)", href: "https://www.raymartsl.com/" },
  { name: "Raytronics Institute", href: "/institute" },
  { name: "Media & Press", href: "/media" },
]

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.6 5.82c-.9-.9-1.36-2-1.5-3.24V2h-3.4v13.4a2.6 2.6 0 1 1-1.84-2.49v-3.5a5.99 5.99 0 0 0-1.16-.11 6 6 0 1 0 6 6V8.1a8.4 8.4 0 0 0 4.9 1.57V6.27a5.1 5.1 0 0 1-3-.45Z" />
    </svg>
  )
}

const socialLinks = [
  { name: "Instagram", href: siteConfig.links.instagram, icon: Instagram },
  { name: "Facebook", href: siteConfig.links.facebook, icon: Facebook },
  { name: "TikTok", href: siteConfig.links.tiktok, icon: TikTokIcon },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border bg-card mt-8 md:mt-10">
      {/* Subtle signature brand top hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#000842] via-[#A4002F] to-[#000842]" />

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 text-center md:text-left">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5 flex flex-col items-center md:items-start">
            <Link href="/" className="inline-flex items-center">
              <RaytronicsGroupLogo size="sm" />
            </Link>

            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              {siteConfig.description}
            </p>

            <div className="flex items-center gap-2.5 justify-center md:justify-start">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg border border-border bg-background text-muted-foreground hover:text-[#000842] hover:border-[#000842]/40 transition-colors duration-150"
                    aria-label={social.name}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <h4 className="text-xs font-semibold text-foreground tracking-[0.18em] uppercase">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href} className="text-center md:text-left">
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-[#000842] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Raytronics Group Network */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <h4 className="text-xs font-semibold text-foreground tracking-[0.18em] uppercase">
              Group Network
            </h4>
            <ul className="space-y-2.5">
              {groupNetwork.map((item) => (
                <li key={item.name} className="text-center md:text-left">
                  {item.href.startsWith("http") ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-[#000842] transition-colors inline-flex items-center gap-1 group"
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-[#000842] transition-colors"
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <h4 className="text-xs font-semibold text-foreground tracking-[0.18em] uppercase">
              Contact Us
            </h4>
            <ul className="space-y-3 text-xs md:text-sm">
              <li className="space-y-1.5">
                <a
                  href="mailto:sales@raytronics.lk"
                  className="flex items-center gap-2 text-muted-foreground hover:text-[#000842] transition-colors justify-center md:justify-start text-xs"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0 text-[#A4002F]" />
                  <span className="break-all font-medium">sales@raytronics.lk</span>
                </a>
                <a
                  href="mailto:raytronicslanka@gmail.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-[#000842] transition-colors justify-center md:justify-start text-xs"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0 text-[#A4002F]" />
                  <span className="break-all font-medium">raytronicslanka@gmail.com</span>
                </a>
              </li>
              <li className="space-y-1.5 pt-2 text-xs border-t border-border">
                <a href="tel:+94112813808" className="flex items-center gap-1.5 text-muted-foreground hover:text-[#000842] transition-colors justify-center md:justify-start">
                  <span className="font-semibold text-foreground">Office:</span> 011 281 3808
                </a>
                <a href="tel:+94714727527" className="flex items-center gap-1.5 text-muted-foreground hover:text-[#000842] transition-colors justify-center md:justify-start">
                  <span className="font-semibold text-foreground">Exhibitions &amp; RayGems:</span> 071 472 7527
                </a>
                <a href="tel:+94705599167" className="flex items-center gap-1.5 text-muted-foreground hover:text-[#000842] transition-colors justify-center md:justify-start">
                  <span className="font-semibold text-foreground">Global Education:</span> 070 559 9167
                </a>
                <a href="tel:+94777788275" className="flex items-center gap-1.5 text-muted-foreground hover:text-[#000842] transition-colors justify-center md:justify-start">
                  <span className="font-semibold text-foreground">RayMart:</span> 077 778 8275
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground justify-center md:justify-start pt-2 text-xs border-t border-border">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#A4002F]" />
                <address className="not-italic leading-relaxed text-center md:text-left">
                  86 Old Kottawa Rd, Nugegoda, Sri Lanka
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground text-center">
          <div className="flex items-center gap-2 justify-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <p>
              © {year} {siteConfig.name}{" "}
              <span className="font-heading-now tracking-wide text-[#000842] text-sm">GROUP</span>. All rights reserved.
            </p>
          </div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground/80">
            Established 1993 • Colombo, Sri Lanka
          </p>
        </div>
      </div>
    </footer>
  )
}
