"use client"

import { useLanguage } from '@/providers/language-provider'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MessageCircle, ArrowRight } from 'lucide-react'

export function ChatTeaserSection() {
  const { text } = useLanguage()

  const prompts = [
    text('chat_prompt_1'),
    text('chat_prompt_2'),
    text('chat_prompt_3'),
  ]

  return (
    <section className="py-24 px-4 bg-bg-card relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="premium-card spotlight-card rounded-3xl p-6 sm:p-8 md:p-10 glow-border relative z-10">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs uppercase tracking-[0.16em] text-text-muted mb-3">AI Assistant</p>
                <p className="text-2xl md:text-3xl font-semibold text-text-primary mb-4">
                  {text('chat_teaser_title')}
                </p>
                <p className="text-text-secondary mb-6">
                  Hizli brief, aninda yol haritasi ve teknik yonlendirme. Ilk adim icin sorunu yazmaniz yeterli.
                </p>
                <Button
                  asChild
                  className="gradient-primary text-white border-0 hover:opacity-90 hover:scale-[1.02] transition-transform"
                >
                  <Link href="/chat">
                    {text('chat_cta')}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
              <div className="grid gap-3">
                {prompts.map((prompt, idx) => (
                  <div
                    key={prompt}
                    className="premium-card rounded-xl p-4 flex items-center justify-between gap-3 hover:-translate-y-0.5 transition-transform"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-semibold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-text-secondary truncate">{prompt}</span>
                    </div>
                    <Badge className="bg-bg-elevated text-text-muted border-border">Prompt</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
