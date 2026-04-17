"use client"

import type React from "react"
import { useState } from "react"
import { Github, Linkedin, Mail, Phone } from "lucide-react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { PremiumButton } from "@/components/ui/premium-button"
import { SectionShell } from "@/components/ui/section-shell"
import { SurfaceCard } from "@/components/ui/surface-card"
import { Textarea } from "@/components/ui/textarea"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

const contactLinks = [
  { icon: Phone, label: "Phone", text: "+91 6352737639", href: "tel:+916352737639" },
  { icon: Mail, label: "Email", text: "sujalvaghasiya5@gmail.com", href: "mailto:sujalvaghasiya5@gmail.com" },
]

const socialLinks = [
  { icon: Github, href: "https://github.com/sujalvaghasiya12", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/sujalvaghasiya/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:sujalvaghasiya5@gmail.com", label: "Email" },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const { useLiteAnimations } = usePerformanceMode()

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <SectionShell
      eyebrow="Contact"
      title="Contact Me"
      description="Reach out for projects, opportunities, or collaboration."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <SurfaceCard className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Get in touch</p>
              <h3 className="mt-3 text-3xl font-semibold text-white">Let&apos;s connect.</h3>
              <p className="mt-4 text-sm leading-8 text-zinc-400 sm:text-base">
                Reach out directly through email or phone.
              </p>
            </div>

            <div className="mt-10">
              <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-zinc-500">Direct contact</p>
              <div className="space-y-4">
                {contactLinks.map(({ icon: Icon, label, text, href }) => (
                  <motion.a
                    key={text}
                    href={href}
                    whileHover={useLiteAnimations ? undefined : { x: 4 }}
                    className="flex items-center gap-4 rounded-[1.3rem] border border-white/8 bg-white/[0.025] px-4 py-4 text-zinc-300"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-zinc-100">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">{label}</p>
                      <span className="mt-1 block text-sm font-medium sm:text-base">{text}</span>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-zinc-500">Social links</p>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    whileHover={useLiteAnimations ? undefined : { y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    className="premium-button inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/18 hover:text-white"
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </SurfaceCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.42, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <SurfaceCard className="p-6 sm:p-7">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Message</p>
              <h3 className="mt-3 text-3xl font-semibold text-white">Send a message.</h3>
              <p className="mt-4 text-sm leading-8 text-zinc-400 sm:text-base">I&apos;ll get back to you as soon as possible.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-12 rounded-2xl border-zinc-800 bg-zinc-950/70 px-4 text-white placeholder:text-zinc-500 focus-visible:ring-white/20"
                />
                <Input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="h-12 rounded-2xl border-zinc-800 bg-zinc-950/70 px-4 text-white placeholder:text-zinc-500 focus-visible:ring-white/20"
                />
              </div>

              <Textarea
                name="message"
                rows={6}
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="min-h-[10rem] rounded-2xl border-zinc-800 bg-zinc-950/70 px-4 py-3 text-white placeholder:text-zinc-500 focus-visible:ring-white/20"
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-zinc-500">Clear message. Simple follow-up.</p>
                <PremiumButton type="submit" className="sm:min-w-[10rem]">
                  {submitted ? "Message Sent" : "Send Message"}
                </PremiumButton>
              </div>
            </form>
          </SurfaceCard>
        </motion.div>
      </div>
    </SectionShell>
  )
}
