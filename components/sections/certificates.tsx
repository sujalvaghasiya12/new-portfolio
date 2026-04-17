"use client"

import { useCallback, useState } from "react"
import Image from "next/image"
import { Download } from "lucide-react"
import ImagePreviewModal from "../image-preview-modal"
import { SectionShell } from "@/components/ui/section-shell"
import { SurfaceCard } from "@/components/ui/surface-card"
import { buttonStyles } from "@/components/ui/premium-button"
import { SliderControls, SliderItem, SliderWrapper } from "@/components/ui/slider-wrapper"
import { cn } from "@/lib/utils"

const certificates = [
  {
    title: "Machine Learning Using Python",
    issuer: "SimpliLearn",
    icon: "ML",
    imageUrl: "/images/1.jpg",
    downloadLink: "/images/1.jpg",
  },
  {
    title: "Gemini API by Google",
    issuer: "Udacity",
    icon: "GM",
    imageUrl: "/images/2.jpg",
    downloadLink: "/images/2.jpg",
  },
  {
    title: "Fundamentals of AI and ML",
    issuer: "Amazon Web Services",
    icon: "AI",
    imageUrl: "/images/fundamental-20of-20machine-20learning-20and-20artificial-20intelligence.jpg",
    downloadLink: "/images/fundamental-20of-20machine-20learning-20and-20artificial-20intelligence.jpg",
  },
  {
    title: "Foundation of Prompt Engineering",
    issuer: "Amazon Web Services",
    icon: "PE",
    imageUrl: "/images/foundations-20of-20prompt-20engineering.jpg",
    downloadLink: "/images/foundations-20of-20prompt-20engineering.jpg",
  },
  {
    title: "Introduction to Generative AI Studio",
    issuer: "Google Cloud & SimpliLearn",
    icon: "GA",
    imageUrl: "/images/introduction-20to-20generative-20ai-20studio.jpg",
    downloadLink: "/images/introduction-20to-20generative-20ai-20studio.jpg",
  },
  {
    title: "Observing LLM Agents",
    issuer: "ACM India Council",
    icon: "LL",
    imageUrl: "/images/observing-20llm-20agents.jpg",
    downloadLink: "/images/observing-20llm-20agents.jpg",
  },
  {
    title: "Python for Beginners",
    issuer: "SimpliLearn",
    icon: "PY",
    imageUrl: "/images/python-20for-20beginners.jpg",
    downloadLink: "/images/python-20for-20beginners.jpg",
  },
]

export default function Certificates() {
  const [previewImage, setPreviewImage] = useState<{
    url: string
    title: string
    downloadUrl?: string
  } | null>(null)

  const handleDownloadCertificate = useCallback((url: string, title: string) => {
    const link = document.createElement("a")
    link.href = url
    link.download = `${title.replace(/\s+/g, "_")}_Certificate.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }, [])

  return (
    <>
      <SectionShell
        eyebrow="Certificates"
        title="Certifications & Achievements"
    >
        <SliderWrapper>
          {certificates.map((certificate, index) => (
            <SliderItem
              key={certificate.title}
              index={index}
              className="pb-1"
            >
              <SurfaceCard className="flex h-full flex-col overflow-hidden border-zinc-800/90 transition-[border-color,box-shadow] duration-300 hover:border-white/14 hover:shadow-[0_22px_60px_rgba(0,0,0,0.28),0_0_0_1px_rgba(255,255,255,0.1)]">
                <button
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/8 bg-black/60 text-left"
                  onClick={() =>
                    setPreviewImage({
                      url: certificate.imageUrl,
                      title: certificate.title,
                      downloadUrl: certificate.downloadLink,
                    })
                  }
                >
                  <Image
                    src={certificate.imageUrl}
                    alt={certificate.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-xs font-semibold tracking-[0.18em] text-white">
                      {certificate.icon}
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Issuer</p>
                      <p className="mt-1 text-sm font-medium text-zinc-300">{certificate.issuer}</p>
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold leading-7 text-white">{certificate.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">Credential in {certificate.issuer}.</p>

                  <button
                    onClick={() => handleDownloadCertificate(certificate.downloadLink, certificate.title)}
                    className={cn(buttonStyles({ variant: "secondary", size: "sm" }), "mt-6 w-fit")}
                  >
                    <Download size={14} />
                    Download
                  </button>
                </div>
              </SurfaceCard>
            </SliderItem>
          ))}
          <SliderControls />
        </SliderWrapper>
      </SectionShell>

      <ImagePreviewModal
        isOpen={!!previewImage}
        onClose={() => setPreviewImage(null)}
        imageUrl={previewImage?.url || ""}
        title={previewImage?.title || ""}
        downloadUrl={previewImage?.downloadUrl}
      />
    </>
  )
}
