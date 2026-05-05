"use client"

import { useLanguage } from '@/providers/language-provider'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

const caseStudies = [
  {
    id: 'client-a',
    name: 'Client A',
    industry: 'E-Commerce',
    metric: '+340%',
    metricLabel: { tr: 'Gelir / 3 ayda', en: 'Revenue / 3 months' },
    gradient: 'from-blue-600 to-blue-800',
  },
  {
    id: 'client-b',
    name: 'Client B',
    industry: 'Auto Transport',
    metric: '10x',
    metricLabel: { tr: 'Lead Hacmi', en: 'Lead Volume' },
    gradient: 'from-green-600 to-green-800',
  },
  {
    id: 'client-c',
    name: 'Client C',
    industry: 'Legal Tech',
    metric: '-60%',
    metricLabel: { tr: 'Lead Başına Maliyet', en: 'Cost Per Lead' },
    gradient: 'from-purple-600 to-purple-800',
  },
]

export function ReferencesSection() {
  const { lang, text } = useLanguage()

  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-primary/10 text-primary mb-4">
            Selected Case Studies
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {text('references_title')}
          </h2>
          <p className="text-text-secondary">
            Farkli sektorlerde elde ettigimiz sonuclari sade ama etkili bir formatta inceleyin.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={`/references/${study.id}`}
                className="block premium-card spotlight-card tilt-card rounded-2xl overflow-hidden group hover:glow-border hover:-translate-y-1 transition-all duration-300"
              >
                {/* Gradient placeholder image */}
                <div className={`h-48 bg-gradient-to-br ${study.gradient} relative`}>
                  <div className="absolute inset-0 bg-black/25" />
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                      {study.industry}
                    </Badge>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-wide text-text-muted mb-2">Case #{index + 1}</p>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {study.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold gradient-text">
                      {study.metric}
                    </span>
                    <span className="text-text-secondary ml-2">
                      {study.metricLabel[lang]}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                    {text('view_case')}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Button
            asChild
            variant="outline"
            className="border-border text-text-primary hover:bg-bg-elevated"
          >
            <Link href="/references">
              {text('view_all_cases')}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
