import type { Metadata } from "next"
import { siteConfig } from "../metadata"
import AgentsContent from "@/components/agents-content"

export const metadata: Metadata = {
  title: "Our Authorized Agents",
  description:
    "Explore Raytronics Group's official regional agents across Sri Lanka including Galle, Kaluthara, Amparai - Kalmunai, Colombo, Vavuniya, Trincomalee, Kandy, and Nuwara Eliya.",
  openGraph: {
    title: "Our Authorized Agents | " + siteConfig.name,
    description:
      "Connect with Raytronics Group's verified regional agents operating across Sri Lanka.",
  },
}

export default function AgentsPage() {
  return <AgentsContent />
}
