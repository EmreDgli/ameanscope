"use client"

import { useLanguage } from '@/providers/language-provider'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Check } from 'lucide-react'

export function CTABanner() {
  const { text } = useLanguage()

  const features = [
    text('cta_feature_1'),
    text('cta_feature_2'),
    text('cta_feature_3'),
  ]

  const trustItems = [
    text('cta_trust_1'),
    text('cta_trust_2'),
    text('cta_trust_3'),
    text('cta_trust_4'),
  ]

  return (
    <section className="py-24 px-4 gradient-hero relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto premium-card spotlight-card rounded-3xl p-8 md:p-12"
        >
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-3 text-left">
              <p className="text-xs uppercase tracking-[0.18em] text-text-muted mb-3">Scale Faster</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
                {text('cta_title')}
              </h2>
              <p className="text-lg text-text-secondary mb-6">
                {text('cta_subtitle')}
              </p>
              <Button
                asChild
                size="lg"
                className="gradient-primary text-white border-0 hover:opacity-90 pulse-glow text-lg px-8 py-6 h-auto hover:scale-[1.02] transition-transform"
              >
                <Link href="/contact">
                  {text('nav_cta')}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
            <div className="lg:col-span-2">
              <div className="grid gap-3">
                {features.map((feature) => (
                  <div key={feature} className="premium-card rounded-xl p-3.5 text-sm text-text-secondary">
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8 pt-6 border-t border-border">
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-text-secondary"
              >
                <Check className="w-4 h-4 text-success" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
