"use client"

import { LazyMotion, domAnimation } from "framer-motion"

// Features are bundled, not loaded on demand: if a separate chunk failed to load, the
// navigation menus would open but stay invisible.
// Not `strict`: some pages still render `motion.*` components.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>
}
