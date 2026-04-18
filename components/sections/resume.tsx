"use client"

import { useState } from "react"
import Image from "next/image"
import { Download, Eye } from "lucide-react"
import { motion } from "framer-motion"
import ImagePreviewModal from "../image-preview-modal"
import { Badge } from "@/components/ui/badge"
import { PremiumButton } from "@/components/ui/premium-button"
import { SectionShell } from "@/components/ui/section-shell"
import { SurfaceCard } from "@/components/ui/surface-card"

const resumePreviewImage = "/images/resume.png"
const resumeDownloadFile = "/images/resume.pdf"

const experience = [
  {
    role: "LLM Engineer",
    company: "Sahil Infotech",
    period: "January 2025 - July 2025",
    description:
      "Developed LLM-based applications using LangChain, designed and optimized prompts, built RAG workflows for document and conversational systems, processed NLP data using Python, and integrated LLM features into real-world applications.",
  },
  {
    role: "Machine Learning Engineer",
    company: "Sahil Infotech",
    period: "July 2024 - Dec 2024",
    description:
      "Worked on machine learning projects including data preprocessing, feature engineering, visualization, and model development using Python, NumPy, Pandas, Matplotlib, Seaborn, and scikit-learn.",
  },
]

const education = [
  {
    degree: "B Tech in Information Technology (in progress)",
    institution: "Uka Tarsadia University | Bardoli",
    period: "2022 - 2026",
    detail: "CGPA: 8.46 / 10",
  },
  {
    degree: "Higher Secondary (12th)",
    institution: "Government Higher Secondary School | Lilya",
    period: "2021 - 2022",
    detail: "",
  },
  {
    degree: "Secondary (10th)",
    institution: "Ashadeep Vidhyalay | Surat",
    period: "2019 - 2020",
    detail: "",
  },
]

export default function Resume() {
  const [showPreview, setShowPreview] = useState(false)

  const handleDownloadResume = () => {
    const link = document.createElement("a")
    link.href = resumeDownloadFile
    link.download = "Sujal_Vaghasiya_Resume.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <>
      <SectionShell
        eyebrow="Experience / Education"
      title={
        <>
            Professional <span className="accent-text">resume</span>
        </>
      }
        description="Passionate AI & ML Developer with hands-on experience in Python, Machine Learning, and NLP. Skilled in developing practical AI projects and building intelligent, data-driven solutions that solve real-world problems efficiently."
      >
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <SurfaceCard className="p-6 sm:p-7">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/8 bg-black/60">
              <button className="block w-full text-left" onClick={() => setShowPreview(true)}>
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={resumePreviewImage}
                    alt="Sujal Vaghasiya Resume"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain"
                    priority={false}
                  />
                </div>
              </button>

              <div className="absolute inset-x-0 bottom-0 bg-black/85 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Resume Preview</p>
                    <p className="mt-2 text-lg font-semibold text-white">Sujal Vaghasiya</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-2 text-zinc-100">
                    <Eye size={18} />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <PremiumButton className="flex-1" onClick={() => setShowPreview(true)}>
                <Eye size={16} />
                Preview Resume
              </PremiumButton>
              <PremiumButton className="flex-1" variant="secondary" onClick={handleDownloadResume}>
                <Download size={16} />
                Download Resume
              </PremiumButton>
            </div>
          </SurfaceCard>

          <div className="grid gap-6 xl:grid-cols-2">
            <SurfaceCard className="p-6 sm:p-7">
              <div className="mb-6">
                <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Work Experience</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Industry experience</h3>
              </div>

              <div className="space-y-4">
                {experience.map((job, index) => (
                  <motion.div
                    key={job.role}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: index * 0.06, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-[1.35rem] border border-white/8 bg-white/[0.025] p-5"
                  >
                    <Badge variant="outline" className="rounded-full border-white/12 bg-white/[0.05] text-zinc-200">
                      {job.period}
                    </Badge>
                    <h4 className="mt-3 text-lg font-semibold text-white">{job.role}</h4>
                    <p className="mt-1 text-sm font-medium text-zinc-400">{job.company}</p>
                    <p className="mt-3 text-sm leading-7 text-zinc-300">{job.description}</p>
                  </motion.div>
                ))}
              </div>
            </SurfaceCard>

            <SurfaceCard className="p-6 sm:p-7">
              <div className="mb-6">
                <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Education</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Academic path</h3>
              </div>

              <div className="space-y-4">
                {education.map((item, index) => (
                  <motion.div
                    key={item.degree}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: index * 0.06, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-[1.35rem] border border-white/8 bg-white/[0.025] p-5"
                  >
                    <Badge variant="outline" className="rounded-full border-white/12 bg-white/[0.05] text-zinc-200">
                      {item.period}
                    </Badge>
                    <h4 className="mt-3 text-lg font-semibold text-white">{item.degree}</h4>
                    <p className="mt-1 text-sm font-medium text-zinc-400">{item.institution}</p>
                    {item.detail ? <p className="mt-3 text-sm text-zinc-300">{item.detail}</p> : null}
                  </motion.div>
                ))}
              </div>
            </SurfaceCard>
          </div>
        </div>
      </SectionShell>

      <ImagePreviewModal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        imageUrl={resumePreviewImage}
        title="Sujal Vaghasiya Resume"
        downloadUrl={resumeDownloadFile}
        pdfUrl={resumeDownloadFile}
        />
    </>
  )
}
