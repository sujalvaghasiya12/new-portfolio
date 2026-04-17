"use client"

import { Github, Linkedin, Mail } from "lucide-react"
import { motion } from "framer-motion"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

const socials = [
  { href: "https://github.com/sujalvaghasiya12", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/sujalvaghasiya/", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:sujalvaghasiya5@gmail.com", icon: Mail, label: "Email" },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { useLiteAnimations } = usePerformanceMode()

  return (
    <footer className="border-t border-white/8 bg-black/90 py-8">
      <div className="site-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500">
            Sujal Vaghasiya
          </p>
          <p className="text-sm text-zinc-400">Copyright {currentYear} Sujal Vaghasiya. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              whileHover={useLiteAnimations ? {} : { y: -3, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="premium-button inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/18 hover:text-white"
              aria-label={label}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}
