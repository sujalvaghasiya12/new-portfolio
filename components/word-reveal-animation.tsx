"use client"

import { motion } from "framer-motion"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

interface WordRevealProps {
  text: string
  className?: string
  delay?: number
  staggerDelay?: number
}

export default function WordRevealAnimation({
  text,
  className = "",
  delay = 0,
  staggerDelay = 0.06,
}: WordRevealProps) {
  const { hasMounted, prefersReducedMotion, useLiteAnimations } = usePerformanceMode()
  const words = text.split(" ")
  const shouldReduceMotion = hasMounted ? prefersReducedMotion : false

  if (!hasMounted) {
    return <span className={className}>{text}</span>
  }

  if (shouldReduceMotion || useLiteAnimations) {
    return (
      <motion.span
        className={className}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.28, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ display: "inline-block" }}
      >
        {text}
      </motion.span>
    )
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  }

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : {
            type: "spring",
            stiffness: 120,
            damping: 18,
            mass: 0.5,
          },
    },
  }

  return (
    <motion.span
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: "inline-block" }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          variants={wordVariants}
          className="inline-block mr-2"
          style={{
            willChange: "transform, opacity",
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}
