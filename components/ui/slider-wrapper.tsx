"use client"

import * as React from "react"
import useEmblaCarousel, { type EmblaOptionsType } from "embla-carousel-react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePerformanceMode } from "@/hooks/use-performance-mode"
import { cn } from "@/lib/utils"

type SliderContextValue = {
  selectedIndex: number
  slideCount: number
  canScrollPrev: boolean
  canScrollNext: boolean
  scrollPrev: () => void
  scrollNext: () => void
  scrollTo: (index: number) => void
}

const SliderContext = React.createContext<SliderContextValue | null>(null)

function useSlider() {
  const context = React.useContext(SliderContext)

  if (!context) {
    throw new Error("Slider components must be used inside SliderWrapper")
  }

  return context
}

interface SliderWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  opts?: EmblaOptionsType
  viewportClassName?: string
  contentClassName?: string
}

function isSliderControlsElement(
  child: React.ReactNode
): child is React.ReactElement<React.ComponentProps<typeof SliderControls>> {
  return React.isValidElement(child) && child.type === SliderControls
}

export function SliderWrapper({
  children,
  className,
  viewportClassName,
  contentClassName,
  opts,
  ...props
}: SliderWrapperProps) {
  const childArray = React.Children.toArray(children)
  const controls = childArray.filter(isSliderControlsElement)
  const slides = childArray.filter((child) => !isSliderControlsElement(child))
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
    skipSnaps: false,
    ...opts,
  })
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return

    setSelectedIndex(emblaApi.selectedScrollSnap())
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  React.useEffect(() => {
    if (!emblaApi) return

    onSelect()
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)

    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("reInit", onSelect)
    }
  }, [emblaApi, onSelect])

  const contextValue = React.useMemo<SliderContextValue>(
    () => ({
      selectedIndex,
      slideCount: slides.length,
      canScrollPrev,
      canScrollNext,
      scrollPrev: () => emblaApi?.scrollPrev(),
      scrollNext: () => emblaApi?.scrollNext(),
      scrollTo: (index: number) => emblaApi?.scrollTo(index),
    }),
    [canScrollNext, canScrollPrev, emblaApi, selectedIndex, slides.length]
  )

  return (
    <SliderContext.Provider value={contextValue}>
      <div className={cn("space-y-6", className)} {...props}>
        <div ref={emblaRef} className={cn("overflow-hidden", viewportClassName)}>
          <div className={cn("-ml-4 flex touch-pan-y", contentClassName)}>{slides}</div>
        </div>
        {controls.length ? controls : <SliderControls />}
      </div>
    </SliderContext.Provider>
  )
}

interface SliderItemProps extends React.HTMLAttributes<HTMLDivElement> {
  index: number
}

export function SliderItem({ index, className, children, ...props }: SliderItemProps) {
  const { selectedIndex } = useSlider()
  const { useLiteAnimations } = usePerformanceMode()
  const distance = Math.abs(selectedIndex - index)
  const isActive = distance === 0

  const opacity = useLiteAnimations ? 1 : isActive ? 1 : distance === 1 ? 0.82 : 0.64
  const scale = useLiteAnimations ? 1 : isActive ? 1.02 : distance === 1 ? 0.985 : 0.96

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ delay: index * 0.04, duration: useLiteAnimations ? 0.24 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={cn("min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 xl:basis-1/3", className)}
      {...props}
    >
      <motion.div
        role="group"
        aria-roledescription="slide"
        animate={{ opacity, scale, y: isActive || useLiteAnimations ? 0 : 8 }}
        whileHover={useLiteAnimations ? undefined : { y: -6, scale: isActive ? 1.035 : 1 }}
        transition={{ duration: useLiteAnimations ? 0.22 : 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

interface SliderControlsProps extends React.HTMLAttributes<HTMLDivElement> {
  showDots?: boolean
}

export function SliderControls({
  className,
  showDots = true,
  ...props
}: SliderControlsProps) {
  const { canScrollNext, canScrollPrev, scrollNext, scrollPrev, scrollTo, selectedIndex, slideCount } = useSlider()
  const { useLiteAnimations } = usePerformanceMode()

  return (
    <div
      className={cn("flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", className)}
      {...props}
    >
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          className="h-11 w-11 rounded-full border-zinc-800 bg-zinc-950/70 text-zinc-100 hover:border-white/18 hover:bg-zinc-900 disabled:opacity-40"
          aria-label="Previous slide"
        >
          <ArrowLeft size={18} />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={scrollNext}
          disabled={!canScrollNext}
          className="h-11 w-11 rounded-full border-zinc-800 bg-zinc-950/70 text-zinc-100 hover:border-white/18 hover:bg-zinc-900 disabled:opacity-40"
          aria-label="Next slide"
        >
          <ArrowRight size={18} />
        </Button>
      </div>

      {showDots ? (
        <div className="flex items-center justify-start gap-2 sm:justify-end">
          {Array.from({ length: slideCount }).map((_, index) => {
            const isActive = index === selectedIndex

            return (
              <motion.button
                key={index}
                type="button"
                onClick={() => scrollTo(index)}
                whileTap={useLiteAnimations ? undefined : { scale: 0.92 }}
                animate={{
                  width: isActive ? 26 : 8,
                  opacity: isActive ? 1 : 0.5,
                }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "h-2 rounded-full bg-zinc-700 transition-colors duration-300",
                  isActive && "bg-zinc-200"
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

SliderControls.displayName = "SliderControls"
SliderItem.displayName = "SliderItem"
SliderWrapper.displayName = "SliderWrapper"
