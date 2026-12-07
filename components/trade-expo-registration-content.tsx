"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { CalendarDays, MapPin, Clock, Building, Users, Globe, Images, ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const galleryImages = [
  { src: "/images/Gallery/gem-expo-gallery-1.jpeg", alt: "Gem Exhibition Highlight 1" },
  { src: "/images/Gallery/gem-expo-gallery-2.jpeg", alt: "Gem Exhibition Highlight 2" },
  { src: "/images/Gallery/gem-expo-gallery-3.jpeg", alt: "Gem Exhibition Highlight 3" },
  { src: "/images/Gallery/gem-expo-gallery-4.jpeg", alt: "Gem Exhibition Highlight 4" },
  { src: "/images/Gallery/gem-expo-gallery-5.jpeg", alt: "Gem Exhibition Highlight 5" },
  { src: "/images/Gallery/gem-expo-gallery-6.jpeg", alt: "Gem Exhibition Highlight 6" },
  { src: "/images/Gallery/gem-expo-gallery-7.jpeg", alt: "Gem Exhibition Highlight 7" },
]

const countries = [
  "Afghanistan", "Albania", "Algeria", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahrain", "Bangladesh", "Belarus", "Belgium", "Brazil", "Bulgaria", "Cambodia", "Canada", 
  "Chile", "China", "Colombia", "Croatia", "Czech Republic", "Denmark", "Egypt", "Estonia",
  "Finland", "France", "Georgia", "Germany", "Ghana", "Greece", "Hungary", "Iceland", "India",
  "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Japan", "Jordan", "Kazakhstan",
  "Kenya", "Kuwait", "Latvia", "Lebanon", "Lithuania", "Luxembourg", "Malaysia", "Maldives",
  "Mexico", "Morocco", "Netherlands", "New Zealand", "Norway", "Pakistan", "Philippines",
  "Poland", "Portugal", "Qatar", "Romania", "Russia", "Saudi Arabia", "Singapore", "South Africa",
  "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland", "Taiwan", "Thailand", "Turkey",
  "UAE", "Ukraine", "United Kingdom", "United States", "Vietnam", "Other"
]

const businessTypes = [
  "Gem & Jewelry", "Toys & Gift Items", "Spices", "Travel & Tourism", 
  "Tea & Herbal Beverages", "Batik & Garments", "Manufacturer", "Importer", 
  "Exporter", "Distributor", "Retailer", "Investor", "Other"
]

const companySizes = [
  "Startup (1-10 employees)", "Small (11-50 employees)", "Medium (51-200 employees)", 
  "Large (201-1000 employees)", "Enterprise (1000+ employees)"
]

export default function TradeExpoRegistrationContent() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [entryCode, setEntryCode] = useState('')
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null)

  useEffect(() => {
    if (selectedImageIndex === null) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImageIndex(null)
      if (e.key === "ArrowRight") {
        setSelectedImageIndex((prev) => (prev === null ? null : (prev + 1) % galleryImages.length))
      }
      if (e.key === "ArrowLeft") {
        setSelectedImageIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
        )
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedImageIndex])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const formData = new FormData(e.currentTarget)
      const data = {
        // Personal Information
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        company: formData.get('company'),
        division: formData.get('division'),
        jobTitle: formData.get('jobTitle'),
        nationality: formData.get('nationality'),
        
        // Address Information
        country: formData.get('country'),
        address: formData.get('address'),
        
        // Contact Information
        countryCode: formData.get('countryCode'),
        phoneNumber: formData.get('phoneNumber'),
        email: formData.get('email'),
        
        // Business Information
        businessType: formData.get('businessType'),
        companySize: formData.get('companySize'),
        yearsInBusiness: formData.get('yearsInBusiness'),
        productsServices: formData.get('productsServices'),
        targetMarkets: formData.get('targetMarkets'),
        exhibitionGoals: formData.get('exhibitionGoals'),
        
        // Event specific
        eventType: 'trade_expo_2027'
      }

      // Check if all required fields are filled
      const requiredFields = {
        'First Name': data.firstName,
        'Last Name': data.lastName,
        'Company': data.company,
        'Nationality': data.nationality,
        'Country': data.country,
        'Address': data.address,
        'Country Code': data.countryCode,
        'Phone Number': data.phoneNumber,
        'Business Type': data.businessType,
        'Company Size': data.companySize,
        'Years in Business': data.yearsInBusiness,
        'Products/Services': data.productsServices,
        'Exhibition Goals': data.exhibitionGoals
      }

      const missingFields = Object.entries(requiredFields)
        .filter(([key, value]) => !value || value === '')
        .map(([key]) => key)

      if (missingFields.length > 0) {
        toast({
          title: "Missing Required Fields",
          description: `Please fill in: ${missingFields.join(', ')}`,
          variant: "destructive",
        })
        setIsSubmitting(false)
        return
      }

      const response = await fetch('/api/register-trade-expo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`Failed to submit registration: ${response.status} - ${errorText}`)
      }

      const result = await response.json()

      // Show success modal
      setEntryCode(result.entryCode)
      setShowSuccessModal(true)

      ;(e.target as HTMLFormElement).reset()
    } catch (error) {
      console.error('Error submitting registration:', error)
      toast({
        title: "Error",
        description: "Failed to submit registration. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      {/* <div className="bg-gradient-to-r from-blue-600 to-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Lanka Trade Expo 2027
            </h1>
            <p className="text-xl md:text-2xl mb-4">Toronto, Canada 🇨🇦</p>
            <p className="text-lg mb-8">19 | 20 | 21 March 2027</p>
            
            <div className="flex flex-wrap justify-center gap-8 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5" />
                <span>March 19-21, 2027</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>Toronto, Canada</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                <span>Trade Exhibition</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div> */}

      {/* Expos Container */}
      <div className="container mx-auto px-4 pb-16 space-y-20">
        
        {/* ==================== 1. GEM EXPO SECTION ==================== */}
        <motion.section
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="max-w-5xl mx-auto space-y-8"
        >
          <div className="text-center space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-bold uppercase tracking-wider">
              Gem & Jewelry Trade Exhibition
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-foreground">
              Canada Ceylon Gem Expo 2027
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
              Showcasing 100% natural Sri Lankan certified gemstones, luxury jewelry, and global trade partnerships in Toronto, Canada • March 19–21, 2027.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Gem Expo Image */}
            <div className="lg:col-span-5 max-w-md mx-auto w-full">
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border border-brand/30 bg-slate-950 group">
                <Image
                  src="/Gem expo.jpg"
                  alt="Canada Ceylon Gem Expo 2027 - Toronto, Canada"
                  width={1080}
                  height={1080}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>
            </div>

            {/* Gem Expo Downloads */}
            <div className="lg:col-span-7 rounded-3xl bg-card/70 border border-brand/20 backdrop-blur-xl p-6 sm:p-8 shadow-lg space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-brand">Gem Expo Documentation</span>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-foreground">
                  Official Downloads & Forms
                </h3>
                <p className="text-xs text-muted-foreground">
                  Download official visa guidelines, exhibitor application form, and invitation letter.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {/* Download 1: VISA Folder */}
                <a
                  href="/Folders - VISA FOLDER.pdf"
                  target="_blank"
                  download="Folders - VISA FOLDER.pdf"
                  className="group p-4 rounded-2xl bg-card border border-border/60 hover:border-brand/50 shadow-sm hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-brand/10 text-brand w-fit group-hover:bg-brand group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xs font-bold text-foreground group-hover:text-brand transition-colors leading-snug">
                      VISA Information Folder
                    </h4>
                    <p className="text-[10px] text-muted-foreground leading-tight">
                      Official travel & visa guidelines for Gem Expo.
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-border/30 flex items-center justify-between text-[11px] font-bold text-brand">
                    <span>Download</span>
                    <span className="text-base">↓</span>
                  </div>
                </a>

                {/* Download 2: Application Form */}
                <a
                  href="/The Meta Expo Application.pdf"
                  target="_blank"
                  download="The Meta Expo Application.pdf"
                  className="group p-4 rounded-2xl bg-card border border-border/60 hover:border-brand/50 shadow-sm hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-brand/10 text-brand w-fit group-hover:bg-brand group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xs font-bold text-foreground group-hover:text-brand transition-colors leading-snug">
                      Application Form
                    </h4>
                    <p className="text-[10px] text-muted-foreground leading-tight">
                      Exhibitor booth reservation form.
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-border/30 flex items-center justify-between text-[11px] font-bold text-brand">
                    <span>Download</span>
                    <span className="text-base">↓</span>
                  </div>
                </a>

                {/* Download 3: Official Letter */}
                <a
                  href="/The Meta Expo Letter.pdf"
                  target="_blank"
                  download="The Meta Expo Letter.pdf"
                  className="group p-4 rounded-2xl bg-card border border-border/60 hover:border-brand/50 shadow-sm hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-brand/10 text-brand w-fit group-hover:bg-brand group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xs font-bold text-foreground group-hover:text-brand transition-colors leading-snug">
                      Invitation Letter
                    </h4>
                    <p className="text-[10px] text-muted-foreground leading-tight">
                      Official endorsement letter from Raytronics.
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-border/30 flex items-center justify-between text-[11px] font-bold text-brand">
                    <span>Download</span>
                    <span className="text-base">↓</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Divider */}
        <div className="max-w-5xl mx-auto border-t border-border/40" />

        {/* ==================== 2. META EXPO SECTION ==================== */}
        <motion.section
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="max-w-5xl mx-auto space-y-8"
        >
          <div className="text-center space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              Trade & Multi-Sector Expo
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-foreground">
              Canada Ceylon Meta Expo 2027
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
              Connecting Sri Lankan manufacturers, exporters, real estate, tea, garments, and tech innovators with North American markets • March 19–21, 2027.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Meta Expo Image */}
            <div className="lg:col-span-5 max-w-md mx-auto w-full">
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border border-cyan-500/30 bg-slate-950 group">
                <Image
                  src="/Meta expo 1.jpg"
                  alt="Canada Ceylon Meta Expo 2027 - Toronto, Canada"
                  width={1080}
                  height={1080}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>
            </div>

            {/* Meta Expo Downloads */}
            <div className="lg:col-span-7 rounded-3xl bg-card/70 border border-cyan-500/20 backdrop-blur-xl p-6 sm:p-8 shadow-lg space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Meta Expo Documentation</span>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-foreground">
                  Official Downloads & Forms
                </h3>
                <p className="text-xs text-muted-foreground">
                  Download official visa guidelines, exhibitor application form, and invitation letter for Meta Expo.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {/* Download 1: VISA Folder Meta */}
                <a
                  href="/Folders - VISA FOLDER.pdf"
                  target="_blank"
                  download="Folders - VISA FOLDER.pdf"
                  className="group p-4 rounded-2xl bg-card border border-border/60 hover:border-cyan-500/50 shadow-sm hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xs font-bold text-foreground group-hover:text-cyan-400 transition-colors leading-snug">
                      VISA Information Folder
                    </h4>
                    <p className="text-[10px] text-muted-foreground leading-tight">
                      Official travel & visa guidelines for Meta Expo.
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-border/30 flex items-center justify-between text-[11px] font-bold text-cyan-400">
                    <span>Download</span>
                    <span className="text-base">↓</span>
                  </div>
                </a>

                {/* Download 2: Meta Expo Application */}
                <a
                  href="/The Meta Expo Application.pdf"
                  target="_blank"
                  download="The_Meta_Expo_Application.pdf"
                  className="group p-4 rounded-2xl bg-card border border-border/60 hover:border-cyan-500/50 shadow-sm hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xs font-bold text-foreground group-hover:text-cyan-400 transition-colors leading-snug">
                      Application Form
                    </h4>
                    <p className="text-[10px] text-muted-foreground leading-tight">
                      Exhibitor booth reservation form.
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-border/30 flex items-center justify-between text-[11px] font-bold text-cyan-400">
                    <span>Download</span>
                    <span className="text-base">↓</span>
                  </div>
                </a>

                {/* Download 3: Meta Expo Letter */}
                <a
                  href="/The Meta Expo Letter.pdf"
                  target="_blank"
                  download="The_Meta_Expo_Official_Letter.pdf"
                  className="group p-4 rounded-2xl bg-card border border-border/60 hover:border-cyan-500/50 shadow-sm hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xs font-bold text-foreground group-hover:text-cyan-400 transition-colors leading-snug">
                      Invitation Letter
                    </h4>
                    <p className="text-[10px] text-muted-foreground leading-tight">
                      Official endorsement letter from Raytronics.
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-border/30 flex items-center justify-between text-[11px] font-bold text-cyan-400">
                    <span>Download</span>
                    <span className="text-base">↓</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Divider */}
        <div className="max-w-5xl mx-auto border-t border-border/40" />

        {/* ==================== 3. EXHIBITION GALLERY SECTION ==================== */}
        <motion.section
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="max-w-5xl mx-auto space-y-8"
        >
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand/10 border border-brand/30 text-brand text-xs font-bold uppercase tracking-wider">
              <Images className="w-3.5 h-3.5" />
              <span>Exhibition Moments</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-foreground">
              Gallery
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
              Highlights and memorable moments from our international Gem & Trade Exhibitions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {galleryImages.map((img, idx) => {
              const isWide = idx === 0 || idx === galleryImages.length - 1
              return (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-slate-950 shadow-md hover:border-brand/50 hover:shadow-glow transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand ${
                    isWide ? "sm:col-span-2 lg:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={isWide ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                    <span className="p-2 rounded-full bg-slate-950/70 backdrop-blur-md text-white border border-white/20">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </motion.section>

      </div>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImageIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedImageIndex(null)}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImageIndex(
                  (selectedImageIndex - 1 + galleryImages.length) % galleryImages.length
                )
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[85vh] aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950 border border-white/10 shadow-2xl"
            >
              <Image
                src={galleryImages[selectedImageIndex].src}
                alt={galleryImages[selectedImageIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-950/75 text-white text-xs font-medium border border-white/10">
                {selectedImageIndex + 1} / {galleryImages.length}
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImageIndex((selectedImageIndex + 1) % galleryImages.length)
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Registration Form & Modal (COMMENTED OUT FOR NOW) */}
      {/* 
      <div className="container mx-auto px-4 pb-16">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Registration Form</h2>
              <p className="text-muted-foreground mb-6">
                Join us for the Lanka Trade Expo 2027 and connect with international buyers
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      */}
    </div>
  )
}
