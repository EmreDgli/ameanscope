"use client"

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { use } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { getCaseStudyBySlug, caseStudies } from '@/lib/case-studies-data'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, ArrowLeft, Quote } from 'lucide-react'

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }))
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = use(params)
  const caseStudy = getCaseStudyBySlug(resolvedParams.slug)

  if (!caseStudy) {
    notFound()
  }

  return <CaseStudyDetailContent caseStudy={caseStudy} />
}

function CaseStudyDetailContent({
  caseStudy,
}: {
  caseStudy: NonNullable<ReturnType<typeof getCaseStudyBySlug>>
}) {
  const { lang, text } = useLanguage()

  const relatedStudies = caseStudies
    .filter((s) => s.id !== caseStudy.id)
    .slice(0, 2)

  return (
    <div className="pt-28 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/references"
            className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            {lang === 'tr' ? 'Tüm Referanslar' : 'All References'}
          </Link>
        </motion.div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-4">
            <Badge className={`bg-gradient-to-r ${caseStudy.gradient} text-white border-0`}>
              {caseStudy.industry[lang]}
            </Badge>
            <Badge variant="outline" className="border-border text-text-muted">
              {caseStudy.timeline[lang]}
            </Badge>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            {caseStudy.name}
          </h1>
          <p className="text-xl text-text-secondary mb-4">{caseStudy.tagline[lang]}</p>
          <div className="flex flex-wrap gap-2">
            {caseStudy.services.map((service) => (
              <Badge
                key={service}
                variant="secondary"
                className="bg-bg-elevated text-text-secondary"
              >
                {service}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Hero image placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`aspect-video bg-gradient-to-br ${caseStudy.gradient} rounded-2xl mb-12 relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-6xl md:text-8xl font-bold mb-2">{caseStudy.metric}</div>
              <div className="text-xl">{caseStudy.metricLabel[lang]}</div>
            </div>
          </div>
        </motion.div>

        {/* Metrics Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {caseStudy.metrics.map((metric, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-6 text-center"
            >
              <div className="text-3xl font-bold gradient-text mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-text-muted">{metric.label[lang]}</div>
            </div>
          ))}
        </motion.div>

        {/* Challenge / Solution / Results */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-3 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-danger/20 flex items-center justify-center text-danger text-sm font-bold">
                1
              </span>
              {lang === 'tr' ? 'Zorluk' : 'Challenge'}
            </h3>
            <p className="text-text-secondary text-sm">{caseStudy.challenge[lang]}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-3 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-sm font-bold">
                2
              </span>
              {lang === 'tr' ? 'Çözüm' : 'Solution'}
            </h3>
            <p className="text-text-secondary text-sm">{caseStudy.solution[lang]}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass-card rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-3 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-success/20 flex items-center justify-center text-success text-sm font-bold">
                3
              </span>
              {lang === 'tr' ? 'Sonuçlar' : 'Results'}
            </h3>
            <p className="text-text-secondary text-sm">{caseStudy.results[lang]}</p>
          </motion.div>
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass-card rounded-xl p-8 mb-12 glow-border"
        >
          <Quote className="w-10 h-10 text-primary/30 mb-4" />
          <blockquote className="text-xl text-text-primary mb-6 italic">
            &ldquo;{caseStudy.testimonial.quote[lang]}&rdquo;
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
              {caseStudy.testimonial.author.charAt(0)}
            </div>
            <div>
              <div className="font-semibold text-text-primary">
                {caseStudy.testimonial.author}
              </div>
              <div className="text-sm text-text-muted">
                {caseStudy.testimonial.role[lang]}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Related Case Studies */}
        {relatedStudies.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-text-primary mb-6">
              {lang === 'tr' ? 'Diğer Başarı Hikayeleri' : 'Other Success Stories'}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {relatedStudies.map((study) => (
                <Link
                  key={study.id}
                  href={`/references/${study.slug}`}
                  className="glass-card rounded-xl p-6 hover:glow-border transition-all group"
                >
                  <Badge className={`bg-gradient-to-r ${study.gradient} text-white border-0 mb-2`}>
                    {study.industry[lang]}
                  </Badge>
                  <h3 className="text-lg font-semibold text-text-primary mb-1">
                    {study.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl font-bold gradient-text">{study.metric}</span>
                    <span className="text-text-muted text-sm">{study.metricLabel[lang]}</span>
                  </div>
                  <span className="text-primary text-sm flex items-center gap-1">
                    {text('view_details')}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="glass-card rounded-xl p-8 text-center glow-border"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            {text('cta_title')}
          </h2>
          <p className="text-text-secondary mb-6">{text('cta_subtitle')}</p>
          <Button
            asChild
            size="lg"
            className="gradient-primary text-white border-0 hover:opacity-90"
          >
            <Link href="/contact">
              {text('nav_cta')}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
