"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"
import WordRevealAnimation from "../word-reveal-animation"
import { PremiumButton } from "@/components/ui/premium-button"
import { SurfaceCard } from "@/components/ui/surface-card"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

const stats = [
  { value: "8.46", label: "CGPA" },
  { value: "10+", label: "Projects" },
  { value: "7", label: "Certifications" },
]

export default function Hero({
  setActiveSection,
}: {
  setActiveSection: (section: string) => void
}) {
  const { useLiteAnimations, disableAmbientAnimations } = usePerformanceMode()

  const scrollTo = (section: string) => {
    setActiveSection(section)
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="relative overflow-hidden pt-28 sm:pt-32">
      {!disableAmbientAnimations && (
        <>
          <motion.div
            className="pointer-events-none absolute left-[-6rem] top-16 h-56 w-56 rounded-full bg-white/[0.05] blur-[120px]"
            animate={useLiteAnimations ? {} : { x: [0, 24, 0], y: [0, 18, 0] }}
            transition={useLiteAnimations ? undefined : { duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute right-[-8rem] top-32 h-72 w-72 rounded-full bg-white/[0.05] blur-[140px]"
            animate={useLiteAnimations ? {} : { x: [0, -24, 0], y: [0, 20, 0] }}
            transition={useLiteAnimations ? undefined : { duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <div className="site-shell relative z-10 flex min-h-[calc(100vh-5rem)] items-center justify-center py-12 text-center sm:py-16">
        <div className="mx-auto max-w-4xl">
          <motion.div
            animate={useLiteAnimations ? undefined : { y: [0, -8, 0] }}
            transition={useLiteAnimations ? undefined : { duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="section-kicker"
            >
              <Sparkles size={14} className="text-zinc-300" />
              Welcome to my portfolio
            </motion.div>

            <div className="relative space-y-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute -left-8 top-24 h-36 w-36 rounded-full bg-white/[0.08] blur-[90px]"
              />
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-w-4xl text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-7xl"
              >
                <WordRevealAnimation text="Sujal Vaghasiya" delay={0.22} staggerDelay={0.08} />
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl text-base font-medium tracking-[0.08em] text-zinc-400 uppercase sm:text-lg"
              >
                AI/ML Developer
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg"
              >
                Building intelligent, data-driven solutions for real-world problems.
                <br className="hidden sm:block" />
                Focused on AI, machine learning, and systems that create measurable impact.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <PremiumButton size="lg" onClick={() => scrollTo("connect")}>
                Get In Touch
                <ArrowRight size={16} />
              </PremiumButton>
              <PremiumButton size="lg" variant="secondary" onClick={() => scrollTo("projects")}>
                View My Work
              </PremiumButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="grid w-full max-w-2xl gap-3 sm:grid-cols-3"
            >
              {stats.map((stat) => (
                <SurfaceCard key={stat.label} className="px-5 py-4">
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-zinc-500">{stat.label}</p>
                </SurfaceCard>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
