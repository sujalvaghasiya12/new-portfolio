"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SectionShell } from "@/components/ui/section-shell"
import { SurfaceCard } from "@/components/ui/surface-card"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

const skillGroups = [
  {
    title: "Languages",
    summary: "Core languages I use to build interfaces, scripts, and data workflows.",
    items: [
      { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    title: "AI / Data",
    summary: "Libraries and tools I rely on for modeling, analysis, and experimentation.",
    items: [
      { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
      { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
      { name: "Matplotlib", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg" },
      { name: "Seaborn", icon: "/seaborn.jpg" },
      { name: "Scikit Learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
      { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
    ],
  },
  {
    title: "Platforms / Tools",
    summary: "Daily tools for building, testing, presenting, and shipping work efficiently.",
    items: [
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "PyCharm", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pycharm/pycharm-original.svg" },
      { name: "Jupyter Notebook", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
      { name: "Power BI", icon: "/powerbi.jpg" },
      { name: "Excel", icon: "/excel-spreadsheet.png" },
      { name: "PowerPoint", icon: "/powerpoint.jpg" },
      { name: "Tableau", icon: "/tableau.jpg" },
      { name: "ChatGPT", icon: "/chatgpt-logo.png" },
      { name: "Cursor AI", icon: "/computer-cursor.png" },
      { name: "LovableAI", icon: "/lovable.jpg" },
    ],
  },
]

export default function Skills() {
  const { hasMounted, useLiteAnimations } = usePerformanceMode()
  const defaultGroup = skillGroups[0]

  return (
    <SectionShell
      eyebrow="Skills / Tools"
      title={
        <>
          A practical toolkit for <span className="accent-text">building intelligent systems</span>.
        </>
      }
      description="Languages, AI frameworks, and workflow tools for building intelligent systems."
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <SurfaceCard className="p-4 sm:p-5">
          {hasMounted ? (
            <Tabs defaultValue={defaultGroup.title} className="gap-6">
              <TabsList className="h-auto w-full flex-wrap justify-start gap-2 rounded-[1.5rem] border border-zinc-800 bg-zinc-950/70 p-2">
                {skillGroups.map((group) => (
                  <TabsTrigger
                    key={group.title}
                    value={group.title}
                    className="rounded-full border border-transparent px-4 py-2 text-sm data-[state=active]:border-white/14 data-[state=active]:bg-white/[0.07] data-[state=active]:text-white"
                  >
                    {group.title}
                  </TabsTrigger>
                ))}
              </TabsList>

              {skillGroups.map((group) => (
                <TabsContent key={group.title} value={group.title}>
                  <div className="mb-6 px-2 pt-2">
                    <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Category</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{group.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-400">{group.summary}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {group.items.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.32, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={useLiteAnimations ? undefined : { y: -3, scale: 1.02 }}
                        className="group rounded-[1.3rem] border border-white/8 bg-white/[0.025] p-4 text-center transition-[border-color,box-shadow] duration-300 hover:border-white/14 hover:shadow-[0_20px_40px_rgba(0,0,0,0.2),0_0_0_1px_rgba(255,255,255,0.08)]"
                      >
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.035] p-2.5 transition-colors duration-300 group-hover:border-white/18 group-hover:bg-white/[0.06]">
                          <img
                            src={skill.icon}
                            alt={skill.name}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <p className="mt-3 text-sm font-medium leading-5 text-zinc-200">{skill.name}</p>
                        <Badge
                          variant="outline"
                          className="mt-3 rounded-full border-zinc-700 bg-zinc-900/60 text-[10px] uppercase tracking-[0.2em] text-zinc-500"
                        >
                          Skill
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap justify-start gap-2 rounded-[1.5rem] border border-zinc-800 bg-zinc-950/70 p-2">
                {skillGroups.map((group, index) => (
                  <div
                    key={group.title}
                    className={[
                      "rounded-full border px-4 py-2 text-sm text-zinc-400",
                      index === 0
                        ? "border-white/14 bg-white/[0.07] text-white"
                        : "border-transparent",
                    ].join(" ")}
                  >
                    {group.title}
                  </div>
                ))}
              </div>

              <div className="mb-6 px-2 pt-2">
                <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Category</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{defaultGroup.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-400">{defaultGroup.summary}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {defaultGroup.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group rounded-[1.3rem] border border-white/8 bg-white/[0.025] p-4 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.035] p-2.5">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <p className="mt-3 text-sm font-medium leading-5 text-zinc-200">{skill.name}</p>
                    <Badge
                      variant="outline"
                      className="mt-3 rounded-full border-zinc-700 bg-zinc-900/60 text-[10px] uppercase tracking-[0.2em] text-zinc-500"
                    >
                      Skill
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </SurfaceCard>
      </motion.div>
    </SectionShell>
  )
}
