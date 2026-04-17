"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { useIsMobile } from "@/components/ui/use-mobile"

type NavigatorWithHints = Navigator & {
  connection?: {
    effectiveType?: string
    saveData?: boolean
  }
  deviceMemory?: number
}

export function usePerformanceMode() {
  const isMobile = useIsMobile()
  const reducedMotionPreference = useReducedMotion()
  const [hasMounted, setHasMounted] = useState(false)
  const [isConstrainedDevice, setIsConstrainedDevice] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  useEffect(() => {
    const nav = navigator as NavigatorWithHints
    const connection = nav.connection
    const lowCpu = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4
    const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4
    const saveData = Boolean(connection?.saveData)
    const slowNetwork =
      typeof connection?.effectiveType === "string" &&
      ["slow-2g", "2g", "3g"].includes(connection.effectiveType)

    setIsConstrainedDevice(lowCpu || lowMemory || saveData || slowNetwork)
  }, [])

  const prefersReducedMotion = hasMounted ? reducedMotionPreference : false
  const useLiteAnimations = prefersReducedMotion || isMobile || isConstrainedDevice
  const disableAmbientAnimations = prefersReducedMotion || isConstrainedDevice || isMobile

  return {
    hasMounted,
    isMobile,
    prefersReducedMotion,
    isConstrainedDevice,
    useLiteAnimations,
    disableAmbientAnimations,
  }
}
