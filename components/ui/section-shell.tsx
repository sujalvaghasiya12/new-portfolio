"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

interface SectionShellProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  children: ReactNode
  className?: string
  contentClassName?: string
}

export function SectionShell({
  eyebrow,
  title,
  description,
  align = "center",
  children,
  className,
  contentClassName,
}: SectionShellProps) {
  const { disableAmbientAnimations } = usePerformanceMode()
  const centered = align === "center"

  return (
    <section className={cn("relative py-20 sm:py-24 lg:py-28", className)}>
      {!disableAmbientAnimations && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/8" />
          <div className="pointer-events-none absolute -left-24 top-8 h-48 w-48 rounded-full bg-white/[0.04] blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-20 h-56 w-56 rounded-full bg-white/[0.04] blur-3xl" />
        </>
      )}

      <div className="site-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className={cn("mb-12 flex flex-col gap-5 border-b border-white/8 pb-8 sm:mb-14 sm:pb-10", centered && "items-center text-center")}
        >
          <span className="section-kicker">{eyebrow}</span>
          <div className={cn("space-y-4", centered && "max-w-3xl items-center")}>
            <h2 className="section-title">{title}</h2>
            {description ? <div className={cn("section-copy", centered && "mx-auto")}>{description}</div> : null}
          </div>
        </motion.div>

        <div className={contentClassName}>{children}</div>
      </div>
    </section>
  )
}
