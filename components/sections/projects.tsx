"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionShell } from "@/components/ui/section-shell"
import { SliderControls, SliderItem, SliderWrapper } from "@/components/ui/slider-wrapper"

const projects = [
  {
    title: "AI-Resume-Analyzer",
    summary: "Evaluates resumes for skills, role fit, and ATS score.",
    approach: "Built with Streamlit, spaCy, TF-IDF, and Rapidfuzz.",
    tech: ["Python", "Streamlit", "spaCy", "TF-IDF", "Rapidfuzz"],
    github: "https://github.com/sujalvaghasiya12/AI-Resume-Analyzer",
    image: "AI",
  },
  {
    title: "AI Financial Data Assistant",
    summary: "Answers financial-data queries with semantic search.",
    approach: "Uses embeddings, FAISS vector search, and FastAPI endpoints.",
    tech: ["FastAPI", "FAISS", "Embeddings", "Vector Search", "Python"],
    github: "https://github.com/sujalvaghasiya12/AI-Powered_Financial_Data_Assistant",
    image: "FD",
  },
  {
    title: "Sleep Quality Predictor",
    summary: "Predicts sleep quality from lifestyle factors.",
    approach: "Built with Random Forest and a Streamlit interface.",
    tech: ["Python", "Streamlit", "Random Forest", "Scikit-learn", "ML"],
    github: "https://github.com/sujalvaghasiya12/Sleep_Quality_Predictor",
    image: "SQ",
  },
  {
    title: "Pizza Sales Dashboard",
    summary: "Visualizes revenue, orders, and top-performing items.",
    approach: "Designed as an analytics dashboard for pizza sales data.",
    tech: ["Power BI", "Data Analytics", "Excel", "Visualization"],
    github: "https://github.com/sujalvaghasiya12/Pizza-Sales-Dashboard",
    image: "BI",
  },
  {
    title: "Vachharaj Shop",
    summary: "Modern e-commerce experience with product and cart flows.",
    approach: "Built in TypeScript with React and Next.js.",
    tech: ["TypeScript", "React", "Next.js", "E-commerce", "Web Dev"],
    github: "https://github.com/sujalvaghasiya12/vachharaj_shop",
    image: "EC",
  },
  {
    title: "Quantum Random Number Generator",
    summary: "Generates randomness from quantum measurement concepts.",
    approach: "Uses single-qubit logic and Qiskit-based experimentation.",
    tech: ["Python", "Quantum Computing", "Qiskit", "Physics"],
    github: "https://github.com/sujalvaghasiya12/Quantum-random-number-generator",
    image: "QR",
  },
  {
    title: "Titanic Survival Prediction",
    summary: "Predicts passenger survival on the Titanic dataset.",
    approach: "Combines preprocessing, feature engineering, and classification.",
    tech: ["Python", "Pandas", "Scikit-learn", "EDA", "Classification"],
    github: "https://github.com/sujalvaghasiya12/Titanic-Survival-Prediction",
    image: "TS",
  },
  {
    title: "House Price Prediction",
    summary: "Estimates house prices with regression analysis.",
    approach: "Uses Linear Regression with analysis and visualization.",
    tech: ["Python", "Linear Regression", "NumPy", "Pandas", "Matplotlib"],
    github: "https://github.com/sujalvaghasiya12/House-Price-Prediction-using-Linear-Regression",
    image: "HP",
  },
  {
    title: "Indian Health & Wellness",
    summary: "Explores health and wellness with psychology-focused features.",
    approach: "Built as a modern web experience with React and TypeScript.",
    tech: ["TypeScript", "React", "Web Development", "Health Tech"],
    github: "https://github.com/sujalvaghasiya12/-INDIAN-HEALTH-WELLNESS-AND-PSYCHOLOGY-",
    image: "HW",
  },
  {
    title: "DocuChat",
    summary: "Lets users chat with documents through natural language.",
    approach: "Uses LangChain, NLP pipelines, and RAG-based retrieval.",
    tech: ["Python", "LangChain", "RAG", "NLP", "AI"],
    github: "https://github.com/sujalvaghasiya12/docuchat",
    image: "DC",
  },
]

export default function Projects() {
  return (
    <SectionShell
      eyebrow="Featured Projects"
      title="Featured Projects"
      description="Explore my latest AI/ML and data science projects showcasing innovative solutions."
    >
      <SliderWrapper>
        {projects.map((project, index) => (
          <SliderItem
            key={project.title}
            index={index}
            className="pb-1"
          >
            <Card className="premium-card h-full border-zinc-800/90 bg-[#111111] py-0 shadow-[0_18px_50px_rgba(0,0,0,0.24)] transition-[border-color,box-shadow] duration-300 hover:border-white/14 hover:shadow-[0_22px_60px_rgba(0,0,0,0.28),0_0_0_1px_rgba(255,255,255,0.12)]">
              <CardHeader className="px-6 pt-6 pb-0 sm:px-7 sm:pt-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-sm font-semibold tracking-[0.18em] text-white">
                      {project.image}
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                        Project {String(index + 1).padStart(2, "0")}
                      </p>
                      <CardTitle className="mt-2 text-xl font-semibold text-white">{project.title}</CardTitle>
                    </div>
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="shrink-0 rounded-full border-zinc-700 bg-zinc-900/70 text-zinc-100 hover:border-white/18 hover:bg-zinc-900"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github size={16} />
                      GitHub
                    </a>
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col px-6 pt-6 pb-0 sm:px-7">
                <div className="flex-1 space-y-4 text-sm sm:text-base">
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">What it does</p>
                    <p className="leading-7 text-zinc-300">{project.summary}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">How it works</p>
                    <p className="leading-7 text-zinc-400">{project.approach}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="rounded-full border-zinc-700 bg-zinc-900/60 px-3 py-1 text-[11px] font-medium text-zinc-300 hover:border-white/18 hover:text-white"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="mt-6 flex items-center justify-between border-t border-white/8 px-6 py-5 text-sm text-zinc-500 sm:px-7">
                <span>Premium dark-theme showcase</span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-zinc-200 hover:text-white"
                >
                  View project
                  <ArrowUpRight size={16} />
                </a>
              </CardFooter>
            </Card>
          </SliderItem>
        ))}
        <SliderControls />
      </SliderWrapper>
    </SectionShell>
  )
}
