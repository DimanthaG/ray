import type { Metadata } from "next"
import { MediaContent, type MediaUpdateItem } from "@/components/media/media-content"

export const metadata: Metadata = {
  title: "Media & Updates | Raytronics Group Press & Announcements",
  description:
    "Explore the latest announcements and programs from Raytronics Group: Canada Business Visa, Study in Dubai, Global Education Programmes, RayGems Advertising, Web Solutions, Certified Birthstones, and Live Studio Rentals.",
}

const updates: MediaUpdateItem[] = [
  {
    id: "canada-business-visa",
    date: "Featured Update",
    category: "Global Visa Services",
    title: "Canada Business Visa Package — Rs. 248,000",
    image: "/Media/Canada Visa.jpeg",
    whatsappNumber: "94714727527",
    whatsappMsg:
      "Hi Raytronics, I would like to inquire about the Canada Business Visa package (Rs. 248,000).",
    shortDesc:
      "End-to-end Canada Business Visa processing supported by Raytronics, RayTours, and International Asean Group—from official invitation letters to biometric appointments.",
    highlights: [
      "Official Invitation Letter for Canadian trade & business travel",
      "Dedicated Visa Consultation & tailored Cover Letter preparation",
      "Complete Visa Documentation & File Preparation",
      "Biometric Appointment Booking assistance",
      "Flight & Hotel Reservation support for seamless travel",
    ],
    contactLine: "071 472 7527",
  },
  {
    id: "study-in-dubai",
    date: "Featured Update",
    category: "Raytronics Institute",
    title: "Study in Dubai — Fast-Track Visa & Global Transfer Pathways",
    image: "/Media/Dubai visa.jpeg",
    whatsappNumber: "94777788275",
    whatsappMsg:
      "Hi Raytronics Institute, I would like to inquire about the Study in Dubai fast-track programme.",
    shortDesc:
      "Begin your Foundation or Bachelor's degree in Dubai with rapid 5-working-day visa processing, no bank balance requirement, and credit transfers to the UK, USA, or Canada.",
    highlights: [
      "Foundation, Bachelor's Degree 1st Year & 2nd Year pathways",
      "Seamless transfer options to universities in the UK, USA, or Canada",
      "No IELTS* and No Bank Balance required for eligible applicants",
      "Fast-track student visa processing in 5 working days",
      "Work opportunities available while studying in Dubai",
    ],
    contactLine: "077 778 8275 / 011 281 3808",
  },
  {
    id: "ray-gems-advertise",
    date: "Featured Update",
    category: "Ray Gems & Jewelry",
    title: "Advertise Your Gems & Jewellery on RayGems.lk",
    image: "/Media/Ray Gems.jpeg",
    whatsappNumber: "94714727527",
    whatsappMsg:
      "Hi Ray Gems, I am interested in advertising our Gems & Jewellery collection on raygems.lk.",
    shortDesc:
      "Expand your visibility to local and international collectors by showcasing your gemstones and fine jewelry on Sri Lanka's dedicated RayGems platform.",
    highlights: [
      "Reach a wider local and international buyer audience",
      "Professionally showcase your unique gemstone & fine jewelry collection",
      "Grow your business through targeted digital exposure",
      "Trusted marketplace backed by Raytronics Group's 30+ year heritage",
    ],
    contactLine: "+94 71 472 7527 • www.raygems.lk",
  },
  {
    id: "modern-website-solutions",
    date: "Featured Update",
    category: "Web & Digital Solutions",
    title: "Modern Business Website Solutions — Starting from Rs. 45,000",
    image: "/Media/RayTRONICS Modern Website Solutions.jpg",
    whatsappNumber: "94714727527",
    whatsappMsg:
      "Hi Raytronics, I would like to book a free consultation for a modern business website.",
    shortDesc:
      "Launch a fast, secure, mobile-friendly website built for growth—complete with custom UI/UX design, full development, and a one-year maintenance plan.",
    highlights: [
      "Custom UI/UX Design tailored to your brand identity",
      "Fast, secure, and mobile-responsive website development",
      "Complete 1-Year Maintenance Plan included from Rs. 45,000",
      "Ongoing technical support and a free initial consultation",
    ],
    contactLine: "071 472 7527 • www.raytronics.lk",
  },
  {
    id: "global-education-programmes",
    date: "Featured Update",
    category: "Raytronics Institute",
    title: "Global Higher Education Programmes — 6 Premier Destinations",
    image: "/Media/Student Visa.jpeg",
    whatsappNumber: "94705599167",
    whatsappMsg:
      "Hi Raytronics Institute, I would like to book a free consultation for Global Education Programmes.",
    shortDesc:
      "Free higher education consultations for students after O/L, A/L, or Foundation aiming to study in the UK, Australia, Canada, Germany, Ireland, or the USA.",
    highlights: [
      "Study pathways across UK, Australia, Canada, Germany, Ireland & USA",
      "Open to students after O/L, A/L, and Foundation qualifications",
      "Guidance on university & programme selection plus scholarships",
      "Work while studying, Post-Graduation Work Permits & full visa support",
    ],
    contactLine: "070 559 9167 / 071 472 7527",
  },
  {
    id: "birthstone-gems",
    date: "Announcement",
    category: "Ray Gems & Jewelry",
    title: "Certified Ceylon Birthstone Gemstones — A Timeless Gift",
    image: "/Media/Gem.jpeg",
    whatsappNumber: "94714727527",
    whatsappMsg:
      "Hi Ray Gems, I am interested in certified Ceylon Birthstone gemstones and jewelry.",
    shortDesc:
      "Celebrate every birth month with 100% natural, certified Sri Lankan gemstones—starting from Rs. 12,000 with major credit cards accepted and worldwide delivery.",
    highlights: [
      "Complete 12-month range: Garnet, Amethyst, Blue Spinel, White Sapphire, Emerald, Pearl/Cat's Eye, Ruby, Zircon, Blue Sapphire, Moonstone, Topaz & Star Sapphire",
      "100% natural, ethically sourced and certified Sri Lankan gemstones",
      "Prices starting from Rs. 12,000 with all major credit cards accepted",
      "Worldwide insured delivery from our Sri Lanka & Toronto offices",
    ],
    contactLine: "+94 71 472 7527 (SL) • +1 (437) 991-4935 (Canada)",
    address: "No. 86, Old Kottawa Road, Mirihana, Nugegoda • 3212-2031 Kennedy Rd, Toronto",
  },
  {
    id: "live-classroom-studio",
    date: "Announcement",
    category: "Raytronics Institute",
    title: "Professional Live Classroom Studio Rentals in Nugegoda",
    image: "/Media/Class.jpeg",
    whatsappNumber: "94714727527",
    whatsappMsg:
      "Hi Raytronics Institute, I am interested in booking the Live Classroom Studio.",
    shortDesc:
      "Deliver polished online classes, corporate training, and live webinars from our fully equipped teaching studio with dedicated on-site technical assistance.",
    highlights: [
      "Smart Interactive Board, HD camera & studio-grade microphone",
      "High-speed internet ready for Zoom, Google Meet & live streaming",
      "Dedicated technical assistance throughout your session",
      "Ideal for online tuition, corporate workshops & live webinars",
    ],
    contactLine: "071 472 7527",
    address: "No. 86, Old Kottawa Road, Mirihana, Nugegoda",
  },
  {
    id: "global-visa-consulting",
    date: "Announcement",
    category: "Global Visa Services",
    title: "Four Destinations, One Trusted Visa Consulting Partner",
    image: "/Media/visa.jpeg",
    whatsappNumber: "94714727527",
    whatsappMsg:
      "Hi Raytronics, I would like to inquire about visa consulting for China, Malaysia, Australia, or Canada.",
    shortDesc:
      "Reliable, transparent visa consulting and personalized guidance across China, Malaysia, Australia, and Canada—backed by three decades of Raytronics trust.",
    highlights: [
      "Visa consulting for China, Malaysia, Australia & Canada",
      "Transparent documentation review and reliable filing process",
      "Personalized end-to-end guidance through settlement",
      "Direct consultations at our Mirihana, Nugegoda Head Office",
    ],
    contactLine: "071 472 7527",
    address: "No. 86, Old Kottawa Road, Mirihana, Nugegoda",
  },
]

export default function MediaPage() {
  return (
    <div className="relative min-h-screen bg-background py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <p className="eyebrow-text">Raytronics Group Newsroom &amp; Media</p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-[#000842] tracking-tight">
            Media &amp; Announcements
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Explore official announcements, visa packages, education pathways, and digital solutions
            from Raytronics Group. Click any announcement to view the full poster and details.
          </p>
        </div>

        {/* Filterable Editorial Grid & Split-View Lightbox */}
        <MediaContent updates={updates} />
      </div>
    </div>
  )
}
