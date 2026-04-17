"use client"

import type { HTMLAttributes } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

interface SurfaceCardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

export function SurfaceCard({ className, hover = true, children, ...props }: SurfaceCardProps) {
  const { useLiteAnimations } = usePerformanceMode()

  return (
    <motion.div
      whileHover={
        hover && !useLiteAnimations
          ? {
              y: -8,
              scale: 1.015,
              rotateX: 1.5,
              boxShadow: "0 24px 60px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.08)",
            }
          : undefined
      }
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={cn("premium-card", className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
