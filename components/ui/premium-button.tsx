"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

export const buttonStyles = cva(
  "premium-button inline-flex items-center justify-center gap-2 rounded-full border text-sm font-semibold tracking-[0.01em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-zinc-700 bg-black text-white shadow-[0_14px_36px_rgba(0,0,0,0.26)] hover:border-white hover:bg-white hover:text-black hover:shadow-[0_22px_55px_rgba(255,255,255,0.08)]",
        secondary:
          "border-white/10 bg-white/[0.03] text-white hover:border-white/24 hover:bg-white/[0.08] hover:shadow-[0_18px_42px_rgba(0,0,0,0.24)]",
        ghost: "border-transparent bg-transparent text-zinc-300 hover:text-white",
      },
      size: {
        sm: "min-h-10 px-4 py-2",
        default: "min-h-11 px-5 py-3",
        lg: "min-h-12 px-6 py-3.5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

type PremiumButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonStyles>

export function PremiumButton({
  className,
  variant,
  size,
  ...props
}: PremiumButtonProps) {
  const { useLiteAnimations } = usePerformanceMode()
  const hoverAnimation =
    useLiteAnimations
      ? {}
      : variant === "primary"
        ? { y: -3, scale: 1.02, boxShadow: "0 24px 60px rgba(255,255,255,0.08)" }
        : { y: -3, scale: 1.015 }

  return (
    <motion.button
      whileHover={hoverAnimation}
      whileTap={{ scale: 0.975, y: 0 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    />
  )
}
