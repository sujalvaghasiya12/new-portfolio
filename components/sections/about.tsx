"use client"

import { Brain, Award, Code, Zap } from "lucide-react"
import { motion } from "framer-motion"
import { SectionShell } from "@/components/ui/section-shell"
import { SurfaceCard } from "@/components/ui/surface-card"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

const storyCards = [
  {
    title: "Who I Am",
    points: [
      "I'm Sujal Vaghasiya, an AI & ML developer pursuing B Tech in Information Technology at Uka Tarsadia University with a CGPA of 8.46/10.",
    ],
  },
  {
    title: "What I Do",
    points: [
      "I specialize in Python, Machine Learning, and NLP to build practical AI projects.",
    ],
  },
  {
    title: "My Passion",
    points: [
      "I continuously push boundaries with AI and Machine Learning to solve real-world problems.",
    ],
  },
]

const stats = [
  { icon: Code, label: "Languages", value: "5+" },
  { icon: Brain, label: "ML Models", value: "10+" },
  { icon: Award, label: "Certifications", value: "7" },
  { icon: Zap, label: "Projects", value: "10+" },
]

export default function About() {
  const { useLiteAnimations } = usePerformanceMode()

  return (
    <SectionShell
      eyebrow="About"
      align="center"
      title={
        <>
          About <span className="accent-text">Me</span>
        </>
      }
      description="Passionate AI & ML Developer transforming ideas into intelligent solutions"
    >
      <div className="space-y-5">
        <SurfaceCard className="mx-auto max-w-3xl p-6 text-center sm:p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Snapshot</p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-white">
              AI & ML developer focused on practical work.
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-zinc-400 sm:text-base">
              Building practical AI projects with Python, Machine Learning, and NLP.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ icon: Icon, label, value }) => (
              <motion.div
                key={label}
                whileHover={useLiteAnimations ? undefined : { y: -4 }}
                className="rounded-[1.35rem] border border-white/8 bg-white/[0.025] p-5 text-left"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-zinc-100" />
                  <span className="text-xs uppercase tracking-[0.24em] text-zinc-500">{label}</span>
                </div>
                <p className="mt-5 text-3xl font-semibold text-white">{value}</p>
              </motion.div>
            ))}
          </div>
        </SurfaceCard>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {storyCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <SurfaceCard className="h-full p-6 sm:p-7">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-zinc-200">{card.title}</p>
                <ul className="space-y-3 text-sm leading-7 text-zinc-300 sm:text-base">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-300/80" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </SurfaceCard>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
