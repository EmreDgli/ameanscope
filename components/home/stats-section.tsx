"use client"

import { useEffect, useState, useRef } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 300, suffix: '%+', labelKey: 'stat_roi' as const },
  { value: 48, suffix: 'sa', labelKey: 'stat_start_time' as const },
  { value: 95, suffix: '%', labelKey: 'stat_satisfaction' as const },
  { value: 50, suffix: '+', labelKey: 'stat_projects' as const },
]

function CountUp({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }
    requestAnimationFrame(step)
  }, [isInView, end, duration])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

export function StatsSection() {
  const { text } = useLanguage()

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero opacity-70" />
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.18em] text-text-muted mb-3">Impact Snapshot</p>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary">Rakamlarla Buyume Hikayesi</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {stats.map((stat, index) => (
              <div key={stat.labelKey} className="premium-card spotlight-card tilt-card rounded-2xl p-5 md:p-6 text-center">
                <div className="inline-flex text-xs rounded-full px-2.5 py-1 bg-primary/15 text-primary mb-3">
                  KPI {index + 1}
                </div>
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-text-secondary text-sm md:text-base">
                  {text(stat.labelKey).replace(/[%0-9+sa]+/g, '').trim()}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
