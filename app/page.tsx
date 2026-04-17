"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import Hero from "@/components/sections/hero"
import ScrollProgress from "@/components/scroll-progress"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

const About = dynamic(() => import("@/components/sections/about"))
const Skills = dynamic(() => import("@/components/sections/skills"))
const Projects = dynamic(() => import("@/components/sections/projects"))
const Resume = dynamic(() => import("@/components/sections/resume"))
const Certificates = dynamic(() => import("@/components/sections/certificates"))
const Contact = dynamic(() => import("@/components/sections/contact"))
const Footer = dynamic(() => import("@/components/footer"))

const sectionIds = ["home", "about", "skills", "projects", "resume", "certificate", "connect"] as const
const revealDirections = ["up", "left", "right", "left", "right", "left", "right"] as const

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")
  const { hasMounted, useLiteAnimations, prefersReducedMotion, disableAmbientAnimations } = usePerformanceMode()

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (!visibleEntries.length) return

        const currentSection = visibleEntries[0].target.id
        setActiveSection((prev) => (prev === currentSection ? prev : currentSection))
      },
      {
        rootMargin: "-18% 0px -55% 0px",
        threshold: [0.12, 0.3, 0.45, 0.6],
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const getRevealProps = (direction: (typeof revealDirections)[number], delay = 0) => {
    if (!hasMounted || prefersReducedMotion) {
      return { initial: false as const }
    }

    const hiddenState =
      direction === "left"
        ? { opacity: 0, x: useLiteAnimations ? -18 : -42, y: useLiteAnimations ? 8 : 18 }
        : direction === "right"
          ? { opacity: 0, x: useLiteAnimations ? 18 : 42, y: useLiteAnimations ? 8 : 18 }
          : { opacity: 0, x: 0, y: useLiteAnimations ? 12 : 24 }

    return {
      initial: hiddenState,
      whileInView: { opacity: 1, x: 0, y: 0 },
      viewport: { once: true, amount: useLiteAnimations ? 0.08 : 0.18 },
      transition: {
        duration: useLiteAnimations ? 0.34 : 0.62,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }
  }

  return (
    <motion.div
      initial={!hasMounted || prefersReducedMotion ? false : { opacity: 0, y: useLiteAnimations ? 8 : 18 }}
      animate={!hasMounted || prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: useLiteAnimations ? 0.28 : 0.58, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      {!disableAmbientAnimations && (
        <>
          <div className="pointer-events-none absolute left-[-12rem] top-24 h-[28rem] w-[28rem] rounded-full bg-white/[0.05] blur-[140px]" />
          <div className="pointer-events-none absolute right-[-10rem] top-[32rem] h-[24rem] w-[24rem] rounded-full bg-white/[0.06] blur-[140px]" />
        </>
      )}

      <ScrollProgress />
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="relative z-10">
        <motion.section id="home" className="section-anchor" {...getRevealProps(revealDirections[0])}>
          <Hero setActiveSection={setActiveSection} />
        </motion.section>
        <motion.section id="about" className="section-anchor" {...getRevealProps(revealDirections[1], 0.04)}>
          <About />
        </motion.section>
        <motion.section id="skills" className="section-anchor" {...getRevealProps(revealDirections[2], 0.04)}>
          <Skills />
        </motion.section>
        <motion.section id="projects" className="section-anchor" {...getRevealProps(revealDirections[3], 0.04)}>
          <Projects />
        </motion.section>
        <motion.section id="resume" className="section-anchor" {...getRevealProps(revealDirections[4], 0.04)}>
          <Resume />
        </motion.section>
        <motion.section id="certificate" className="section-anchor" {...getRevealProps(revealDirections[5], 0.04)}>
          <Certificates />
        </motion.section>
        <motion.section id="connect" className="section-anchor" {...getRevealProps(revealDirections[6], 0.04)}>
          <Contact />
        </motion.section>
      </main>
      <Footer />
    </motion.div>
  )
}
