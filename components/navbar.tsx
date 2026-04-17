"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Resume", id: "resume" },
  { label: "Certificates", id: "certificate" },
  { label: "Contact", id: "connect" },
]

export default function Navbar({
  activeSection,
  setActiveSection,
}: {
  activeSection: string
  setActiveSection: (section: string) => void
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const { hasMounted, isMobile, prefersReducedMotion, useLiteAnimations } = usePerformanceMode()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId)
    setIsOpen(false)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      <motion.nav
        ref={navRef}
        initial={!hasMounted || prefersReducedMotion ? false : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0, scale: scrolled && !useLiteAnimations ? 0.995 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/10 bg-black/78 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.38)]"
            : "bg-black/28 backdrop-blur-md"
        )}
      >
        <div className="site-shell">
          <div className="flex h-[4.5rem] items-center justify-between lg:h-[5rem]">
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              onClick={(event) => {
                event.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
                setActiveSection("home")
                setIsOpen(false)
              }}
            >
              <motion.div
                whileHover={prefersReducedMotion || useLiteAnimations ? {} : { y: -1.5, scale: 1.03 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-sm font-bold text-white"
              >
                SV
              </motion.div>
              <div className="flex flex-col">
                <span className="font-display text-sm font-semibold tracking-[0.18em] text-white">SUJAL VAGHASIYA</span>
                <span className="text-[0.68rem] uppercase tracking-[0.24em] text-zinc-500">AI/ML Developer</span>
              </div>
            </Link>

            <div className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1.5 lg:flex">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  onHoverStart={() => setHoveredItem(item.id)}
                  onHoverEnd={() => setHoveredItem((current) => (current === item.id ? null : current))}
                  className={cn(
                    "relative rounded-full px-4 py-2.5 text-sm font-medium tracking-[0.01em] text-zinc-300 transition-colors duration-300 hover:text-white",
                    activeSection === item.id && "text-white"
                  )}
                >
                  <span className="relative z-10">{item.label}</span>
                  <motion.span
                    className="pointer-events-none absolute inset-x-4 bottom-2 h-px origin-center bg-white/45"
                    animate={{ scaleX: activeSection === item.id || hoveredItem === item.id ? 1 : 0, opacity: activeSection === item.id ? 1 : hoveredItem === item.id ? 0.7 : 0 }}
                    transition={{ duration: useLiteAnimations ? 0.18 : 0.26, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {activeSection === item.id ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-white/12 bg-white/[0.07]"
                      transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    />
                  ) : null}
                </motion.button>
              ))}
            </div>

            <motion.button
              whileHover={prefersReducedMotion || useLiteAnimations ? {} : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.96 }}
              onClick={() => setIsOpen((prev) => !prev)}
              className="premium-button inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: useLiteAnimations ? 0.18 : 0.26, ease: "easeOut" }}
            className={cn(
              "fixed inset-x-4 top-[4.8rem] z-40 rounded-[1.75rem] border border-white/10 bg-black/92 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.45)] lg:hidden",
              !isMobile && "backdrop-blur-xl"
            )}
          >
            <div className="space-y-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: useLiteAnimations ? 0.16 : 0.22, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all duration-300",
                    activeSection === item.id
                      ? "border-white/12 bg-white/[0.07] text-white"
                      : "border-white/8 bg-white/[0.02] text-zinc-300"
                  )}
                >
                  <span>{item.label}</span>
                  <span className={cn("h-2 w-2 rounded-full bg-zinc-700", activeSection === item.id && "bg-zinc-200")} />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
