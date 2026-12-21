import Image from "next/image"
import { cn } from "@/lib/utils"

interface RaytronicsGroupLogoProps {
  size?: "sm" | "md" | "lg"
  className?: string
  priority?: boolean
}

const sizeMap = {
  sm: {
    img: "h-7 sm:h-8 w-auto",
    group: "text-[1.45rem] sm:text-[1.68rem] leading-none tracking-[0.02em]",
    gap: "gap-1.5 sm:gap-2",
  },
  md: {
    img: "h-8 sm:h-10 w-auto",
    group: "text-[1.72rem] sm:text-[2.15rem] leading-none tracking-[0.02em]",
    gap: "gap-2",
  },
  lg: {
    img: "h-11 sm:h-14 md:h-16 w-auto",
    group: "text-[2.35rem] sm:text-[3rem] md:text-[3.45rem] leading-none tracking-[0.02em]",
    gap: "gap-2 sm:gap-3",
  },
} as const

/**
 * Official Raytronics Group brand lockup:
 * Pairs the RaYTRONICS mark with "GROUP" set in bold condensed Heading Now style (#000842).
 */
export function RaytronicsGroupLogo({
  size = "md",
  className,
  priority = false,
}: RaytronicsGroupLogoProps) {
  const s = sizeMap[size]

  return (
    <span
      className={cn("inline-flex items-center select-none", s.gap, className)}
      aria-label="Raytronics Group"
    >
      <Image
        src="/logos/06.svg"
        alt="Raytronics"
        width={1202}
        height={286}
        priority={priority}
        className={cn(s.img, "object-contain shrink-0")}
      />
      <span
        className={cn(
          "font-heading-now uppercase text-[#000842] dark:text-white inline-block -translate-y-[0.02em] scale-x-[0.86] origin-left",
          s.group
        )}
      >
        GROUP
      </span>
    </span>
  )
}
