import type { Metadata } from "next"
import { siteConfig } from "../metadata"
import PortfolioContent from "@/components/portfolio-content"
import { getPortfolioItems } from "@/lib/portfolio"

export const revalidate = 300

const portfolioDescription =
  "Explore Raytronics portfolio projects—campaign creative, social content, and brand work that helps businesses stand out online."

export const metadata: Metadata = {
  title: "Portfolio",
  description: portfolioDescription,
  openGraph: {
    title: "Portfolio | " + siteConfig.name,
    description: portfolioDescription,
  },
}

async function loadItems() {
  try {
    return await getPortfolioItems()
  } catch (error) {
    // At runtime, rethrow so ISR keeps serving the last good page. `next build` may run without
    // Supabase, so it prerenders the empty state, which stays until the first successful
    // revalidation (due after 300s) or an admin add/delete.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error
    console.warn("[PORTFOLIO_BUILD]", error)
    return []
  }
}

export default async function PortfolioPage() {
  return <PortfolioContent items={await loadItems()} />
}
