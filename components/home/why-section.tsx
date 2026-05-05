"use client"

import { useLanguage } from '@/providers/language-provider'
import { motion } from 'framer-motion'
import { CheckCircle2, Zap, Target, Users, Award, BarChart3 } from 'lucide-react'

const features = [
  { icon: CheckCircle2, titleKey: 'why_results' as const },
  { icon: Zap, titleKey: 'why_fast' as const },
  { icon: Target, titleKey: 'why_targeting' as const },
  { icon: Users, titleKey: 'why_team' as const },
  { icon: Award, titleKey: 'why_expertise' as const },
  { icon: BarChart3, titleKey: 'why_reporting' as const },
]

export function WhySection() {
  const { text } = useLanguage()

  return (
    <section className="py-24 px-4 bg-bg-card relative overflow-hidden">
      <div className="absolute -top-24 -right-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-10 w-72 h-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 max-w-3xl mx-auto relative z-10"
        >
          <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-primary/10 text-primary mb-4">
            Strategy + Execution
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {text('why_title')}
          </h2>
          <p className="text-text-secondary">
            Hedef odakli strateji, hizli uygulama ve seffaf raporlama ile buyumeyi olculebilir hale getiriyoruz.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 premium-card spotlight-card rounded-2xl p-6 md:p-7"
          >
            <p className="text-xs uppercase tracking-wide text-text-muted mb-3">Why AMEAN</p>
            <h3 className="text-2xl font-semibold text-text-primary mb-4">
              Growth partner gibi calisiriz
            </h3>
            <p className="text-text-secondary mb-6">
              Sadece proje teslim etmeyiz; ekibinizle birlikte hedefe giden sistemi kurar, optimize eder ve olcegiz.
            </p>
            <div className="space-y-3">
              <div className="h-2 rounded-full bg-primary/20 overflow-hidden">
                <div className="h-full w-[88%] rounded-full gradient-primary" />
              </div>
              <div className="h-2 rounded-full bg-primary/20 overflow-hidden">
                <div className="h-full w-[76%] rounded-full gradient-primary" />
              </div>
              <div className="h-2 rounded-full bg-primary/20 overflow-hidden">
                <div className="h-full w-[92%] rounded-full gradient-primary" />
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="premium-card spotlight-card rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-lg">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">
                      {text(feature.titleKey)}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      Performans odakli yaklasimla surekli iyilestirme ve net iletisim sagliyoruz.
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
