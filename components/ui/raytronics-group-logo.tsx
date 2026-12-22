import Image from "next/image"
import { cn } from "@/lib/utils"

interface RaytronicsGroupLogoProps {
  size?: "sm" | "md" | "lg"
  className?: string
  priority?: boolean
}

const sizeMap = {
  sm: "h-7 sm:h-8 w-auto",
  md: "h-8 sm:h-10 w-auto",
  lg: "h-11 sm:h-14 md:h-16 w-auto",
} as const

export function RaytronicsGroupLogo({
  size = "md",
  className,
  priority = false,
}: RaytronicsGroupLogoProps) {
  return (
    <Image
      src="/logos/RG Logo PNG.png"
      alt="Raytronics Group Logo"
      width={1800}
      height={320}
      priority={priority}
      className={cn(sizeMap[size], "object-contain shrink-0 select-none", className)}
    />
  )
}
