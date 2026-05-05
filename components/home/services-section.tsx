"use client"

import { useLanguage } from '@/providers/language-provider'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Code2, TrendingUp, Cpu, Lightbulb } from 'lucide-react'

const services = [
  {
    id: 'web',
    icon: Code2,
    titleKey: 'service_web_title' as const,
    descKey: 'service_web_desc' as const,
    color: 'from-blue-500 to-blue-600',
    kpi: 'Fast MVP',
    eta: '2-6 weeks',
    image: '/images/services/web.jpg',
  },
  {
    id: 'marketing',
    icon: TrendingUp,
    titleKey: 'service_marketing_title' as const,
    descKey: 'service_marketing_desc' as const,
    color: 'from-green-500 to-green-600',
    kpi: 'ROAS Focus',
    eta: 'Weekly sprints',
    image: '/images/services/marketing.jpg',
  },
  {
    id: 'ai',
    icon: Cpu,
    titleKey: 'service_ai_title' as const,
    descKey: 'service_ai_desc' as const,
    color: 'from-purple-500 to-purple-600',
    kpi: 'Automation',
    eta: 'High leverage',
    image: '/images/services/ai.jpg',
  },
  {
    id: 'strategy',
    icon: Lightbulb,
    titleKey: 'service_strategy_title' as const,
    descKey: 'service_strategy_desc' as const,
    color: 'from-orange-500 to-orange-600',
    kpi: 'Clear roadmap',
    eta: '90-day plan',
    image: '/images/services/strategy.jpg',
  },
]

export function ServicesSection() {
  const { text } = useLanguage()

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute -top-16 left-0 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute top-1/3 right-0 w-72 h-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 relative z-10 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-primary/10 text-primary mb-3">
            Full-Stack Growth Stack
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
            {text('services_title')}
          </h2>
          <p className="text-text-secondary text-sm md:text-base">
            {text('services_subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={`/services#${service.id}`}
                className="block premium-card spotlight-card tilt-card rounded-2xl p-6 md:p-7 group hover:glow-border hover:-translate-y-1 transition-all duration-300 h-full"
              >
                <div className="relative mb-5 rounded-xl overflow-hidden border border-border">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-30`} />
                  <div className="aspect-[16/10] bg-bg-elevated/70 flex items-center justify-center">
                    <span className="text-xs text-text-muted">
                      Image slot: {service.image}
                    </span>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}
                  >
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-wider text-text-muted">Service 0{index + 1}</p>
                    <p className="text-xs text-primary font-medium">{service.eta}</p>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                  {text(service.titleKey)}
                </h3>
                <p className="text-text-secondary mb-5">
                  {text(service.descKey)}
                </p>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-primary/10 text-primary">
                    {service.kpi}
                  </span>
                  <span className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                    {text('view_details')}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
