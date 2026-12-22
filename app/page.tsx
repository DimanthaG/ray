import type { Metadata } from "next"
import { HomePage } from "@/components/home/home-page"
import { siteConfig, siteKeywords } from "./metadata"

const homeTitle = "Raytronics Group | Certified Ceylon Gemstones, Global Education & Trade"
const homeDescription = siteConfig.description

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  keywords: [...siteKeywords],
  openGraph: {
    title: `${homeTitle} | ${siteConfig.name}`,
    description: homeDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${homeTitle} | ${siteConfig.name}`,
    description: homeDescription,
    images: [siteConfig.ogImage],
    creator: "@raytronics",
  },
  alternates: {
    canonical: siteConfig.url,
  },
}

function jsonLdGraph() {
  const logoUrl = new URL(siteConfig.logoPath, siteConfig.url).toString()
  const sameAs = [
    siteConfig.links.facebook,
    siteConfig.links.instagram,
    siteConfig.links.tiktok,
    siteConfig.links.linkedin,
    siteConfig.links.twitter,
  ].filter(Boolean)

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: "Raytronics Group",
        alternateName: siteConfig.name,
        foundingDate: "1993",
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
        },
        description: homeDescription,
        address: {
          "@type": "PostalAddress",
          streetAddress: "86 Old Kottawa Road, Mirihana",
          addressLocality: "Nugegoda",
          addressCountry: "LK",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+94-71-472-7527",
            contactType: "customer service",
            areaServed: ["LK", "CA", "AE", "GB", "AU"],
          },
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: "Raytronics Group",
        description: homeDescription,
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
      {
        "@type": "Event",
        name: "Canada Trade Expo 2027",
        startDate: "2027-03-19",
        endDate: "2027-03-21",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: {
          "@type": "Place",
          name: "Toronto, Canada",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Toronto",
            addressCountry: "CA",
          },
        },
        organizer: { "@id": `${siteConfig.url}/#organization` },
        url: `${siteConfig.url}/register-trade-expo`,
      },
    ],
  }
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph()) }}
      />
      <HomePage />
    </>
  )
}
