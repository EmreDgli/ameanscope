"use client"

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { use } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { getServiceBySlug, services } from '@/lib/services-data'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { ArrowRight, Check, ArrowLeft } from 'lucide-react'

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = use(params)
  const service = getServiceBySlug(resolvedParams.slug)

  if (!service) {
    notFound()
  }

  return <ServiceDetailContent service={service} />
}

function ServiceDetailContent({ service }: { service: NonNullable<ReturnType<typeof getServiceBySlug>> }) {
  const { lang, text } = useLanguage()

  const relatedServices = services
    .filter((s) => s.category === service.category && s.id !== service.id)
    .slice(0, 3)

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
            href="/services"
            className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            {lang === 'tr' ? 'Tüm Hizmetler' : 'All Services'}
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
            <Badge className={`bg-gradient-to-r ${service.badgeColor} text-white border-0`}>
              {service.badge}
            </Badge>
            <Badge variant="outline" className="border-border text-text-muted">
              {service.category === 'web'
                ? text('filter_web')
                : service.category === 'marketing'
                ? text('filter_marketing')
                : text('filter_combo')}
            </Badge>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            {service.name[lang]}
          </h1>
          <p className="text-lg text-text-secondary mb-8">
            {service.description[lang]}
          </p>
          <div className="flex flex-wrap gap-4">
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
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border text-text-primary hover:bg-bg-elevated"
            >
              <a href="https://wa.me/14252959615" target="_blank" rel="noopener noreferrer">
                {text('whatsapp_contact')}
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card rounded-xl p-8 mb-12"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-6">
            {lang === 'tr' ? 'Dahil Olan Özellikler' : 'Features Included'}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {service.features[lang].map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-success" />
                </div>
                <span className="text-text-secondary">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-6">
            {lang === 'tr' ? 'Çalışma Süreci' : 'Work Process'}
          </h2>
          <div className="space-y-4">
            {service.process[lang].map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                  {index + 1}
                </div>
                <div className="glass-card rounded-xl p-4 flex-1">
                  <span className="text-text-primary">{step}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-6">
            {text('faq_title')}
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {service.faq.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass-card rounded-xl border-0 px-4"
              >
                <AccordionTrigger className="text-text-primary hover:no-underline">
                  {item.question[lang]}
                </AccordionTrigger>
                <AccordionContent className="text-text-secondary">
                  {item.answer[lang]}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-text-primary mb-6">
              {lang === 'tr' ? 'İlgili Hizmetler' : 'Related Services'}
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedServices.map((related) => (
                <Link
                  key={related.id}
                  href={`/services/${related.slug}`}
                  className="glass-card rounded-xl p-4 hover:glow-border transition-all"
                >
                  <Badge className={`bg-gradient-to-r ${related.badgeColor} text-white border-0 mb-2`}>
                    {related.badge}
                  </Badge>
                  <h3 className="font-semibold text-text-primary mb-1">
                    {related.name[lang]}
                  </h3>
                  <p className="text-sm text-text-muted line-clamp-2">
                    {related.description[lang]}
                  </p>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass-card rounded-xl p-8 text-center glow-border"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            {text('cta_title')}
          </h2>
          <p className="text-text-secondary mb-6">
            {text('cta_subtitle')}
          </p>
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
