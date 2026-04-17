"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"

export default function ScrollProgress() {
  const [hasMounted, setHasMounted] = useState(false)
  const { scrollYProgress } = useScroll()
  const reducedMotionPreference = useReducedMotion()
  const shouldReduceMotion = hasMounted ? reducedMotionPreference : false

  useEffect(() => {
    setHasMounted(true)
  }, [])

  const scaleX = useSpring(scrollYProgress, {
    stiffness: shouldReduceMotion ? 1000 : 170,
    damping: shouldReduceMotion ? 120 : 28,
    mass: 0.25,
  })

  if (!hasMounted) {
    return null
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-white/5">
      <motion.div
        className="h-full origin-left bg-zinc-200"
        style={{ scaleX }}
      />
    </div>
  )
}
