"use client"

import { useState } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { caseStudies } from '@/lib/case-studies-data'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Play } from 'lucide-react'

type Filter = 'all' | 'e-commerce' | 'auto-transport' | 'auto-repair' | 'legal' | 'saas'

export default function ReferencesPage() {
  const { lang, text } = useLanguage()
  const [filter, setFilter] = useState<Filter>('all')

  const filters: { value: Filter; label: { tr: string; en: string } }[] = [
    { value: 'all', label: { tr: 'Tümü', en: 'All' } },
    { value: 'e-commerce', label: { tr: 'E-Ticaret', en: 'E-Commerce' } },
    { value: 'auto-transport', label: { tr: 'Oto Taşımacılık', en: 'Auto Transport' } },
    { value: 'auto-repair', label: { tr: 'Oto Tamir', en: 'Auto Repair' } },
    { value: 'legal', label: { tr: 'Hukuk', en: 'Legal' } },
    { value: 'saas', label: { tr: 'SaaS', en: 'SaaS' } },
  ]

  return (
    <div className="pt-28 pb-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {text('references_page_title')}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {text('references_page_subtitle')}
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f.value
                  ? 'gradient-primary text-white'
                  : 'glass text-text-secondary hover:text-text-primary'
              }`}
            >
              {f.label[lang]}
            </button>
          ))}
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={`/references/${study.slug}`}
                className="block glass-card rounded-2xl overflow-hidden group hover:glow-border transition-all duration-300"
              >
                {/* Gradient placeholder image */}
                <div className={`h-48 bg-gradient-to-br ${study.gradient} relative`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                      {study.industry[lang]}
                    </Badge>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-text-muted mb-2">{study.tagline[lang]}</p>
                  <h3 className="text-xl font-semibold text-text-primary mb-3">
                    {study.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold gradient-text">
                      {study.metric}
                    </span>
                    <span className="text-text-secondary ml-2">
                      {study.metricLabel[lang]}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {study.services.map((service) => (
                      <Badge
                        key={service}
                        variant="outline"
                        className="border-border text-text-muted text-xs"
                      >
                        {service}
                      </Badge>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                    {text('detailed_view')}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Video Testimonial Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 glow-border"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Video placeholder */}
            <div className="aspect-video bg-gradient-to-br from-primary/30 to-secondary/30 rounded-xl relative flex items-center justify-center">
              <button className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white hover:scale-110 transition-transform">
                <Play className="w-6 h-6 ml-1" />
              </button>
              <span className="absolute bottom-4 left-4 text-white/80 text-sm">
                {lang === 'tr' ? 'Müşteri Görüşleri' : 'Client Testimonials'}
              </span>
            </div>

            {/* Info */}
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">
                {lang === 'tr'
                  ? 'Müşterilerimiz Ne Diyor?'
                  : 'What Our Clients Say?'}
              </h3>
              <p className="text-text-secondary mb-6">
                {lang === 'tr'
                  ? 'Gerçek müşterilerimizin deneyimlerini ve elde ettikleri sonuçları dinleyin.'
                  : 'Listen to the experiences and results of our real clients.'}
              </p>
              <div className="space-y-3 mb-6">
                {[
                  { value: '+340%', label: lang === 'tr' ? 'Ortalama Gelir Artışı' : 'Average Revenue Growth' },
                  { value: '50+', label: lang === 'tr' ? 'Mutlu Müşteri' : 'Happy Clients' },
                  { value: '%98', label: lang === 'tr' ? 'Müşteri Memnuniyeti' : 'Client Satisfaction' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center gap-3">
                    <span className="text-lg font-bold gradient-text">{stat.value}</span>
                    <span className="text-text-muted">{stat.label}</span>
                  </div>
                ))}
              </div>
              <Button
                asChild
                className="gradient-primary text-white border-0 hover:opacity-90"
              >
                <Link href="/contact">
                  {text('nav_cta')}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
