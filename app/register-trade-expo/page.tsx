import type { Metadata } from "next"
import { siteConfig } from "../metadata"
import TradeExpoRegistrationContent from "@/components/trade-expo-registration-content"

export const metadata: Metadata = {
  title: "Register for Lanka Trade Expo 2027",
  description:
    "Register for the Lanka Trade Expo 2027 in Toronto, Canada (March 19–21, 2027). Connect with international buyers and expand your business globally.",
  openGraph: {
    title: "Register for Lanka Trade Expo 2027 | " + siteConfig.name,
    description:
      "Register for the Lanka Trade Expo 2027 in Toronto, Canada (March 19–21, 2027). Connect with international buyers and expand your business globally.",
  },
}

export default function TradeExpoRegistrationPage() {
  return (
    <div className="relative min-h-screen bg-background py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <p className="eyebrow-text">
            Canada Ceylon Gem &amp; Meta Expo 2027 • March 19–21, 2027
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-[#000842] tracking-tight">
            Exhibitor Registration &amp; Downloads
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Secure your booth and connect with international buyers in Toronto, Canada.
            Download official event documentation, VISA guidelines, and application forms for Gem
            Expo &amp; Meta Expo below.
          </p>
        </div>

        <TradeExpoRegistrationContent />
      </div>
    </div>
  )
}
