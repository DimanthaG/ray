"use client"

import { LazyMotion } from "framer-motion"

const loadFeatures = () => import("./motion-features").then((mod) => mod.default)

// Not `strict`: some pages still render `motion.*` components.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>
}
