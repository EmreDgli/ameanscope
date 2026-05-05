"use client"

import { useState, useEffect } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

const projectCards = [
  {
    id: 1,
    industry: 'E-Commerce',
    name: 'Client A',
    metric: '+340%',
    metricLabel: { tr: 'Gelir', en: 'Revenue' },
    services: ['Google Ads', 'Meta Ads'],
    status: { tr: 'Tamamlandı', en: 'Completed' },
  },
  {
    id: 2,
    industry: 'Auto Transport',
    name: 'Client B',
    metric: '10x',
    metricLabel: { tr: 'Lead Hacmi', en: 'Lead Volume' },
    services: ['Web App', 'SEO'],
    status: { tr: 'Tamamlandı', en: 'Completed' },
  },
  {
    id: 3,
    industry: 'Legal Tech',
    name: 'Client C',
    metric: '-60%',
    metricLabel: { tr: 'CPA', en: 'CPA' },
    services: ['AI Otomasyon', 'CRM'],
    status: { tr: 'Tamamlandı', en: 'Completed' },
  },
  {
    id: 4,
    industry: 'SaaS',
    name: 'Client D',
    metric: '+280%',
    metricLabel: { tr: 'Trafik', en: 'Traffic' },
    services: ['CRM', 'Google Ads'],
    status: { tr: 'Tamamlandı', en: 'Completed' },
  },
]

function MiniBarChart() {
  return (
    <div className="flex items-end gap-1 h-8">
      {[40, 55, 45, 70, 85, 75, 95].map((height, i) => (
        <div
          key={i}
          className="w-2 bg-success rounded-t"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  )
}

export function HeroSection() {
  const { lang, text } = useLanguage()
  const [activeCard, setActiveCard] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % projectCards.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen pt-32 pb-16 px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-bg-elevated text-text-secondary border-border">
              {text('hero_badge')}
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight text-balance">
              {text('hero_title')}
            </h1>
            
            <p className="text-lg text-text-secondary mb-8 max-w-lg">
              {text('hero_subtitle')}
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Button
                asChild
                size="lg"
                className="gradient-primary text-white border-0 hover:opacity-90 pulse-glow"
              >
                <Link href="/contact">
                  {text('hero_cta_primary')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border text-text-primary hover:bg-bg-elevated"
              >
                <Link href="/references">
                  {text('hero_cta_secondary')}
                </Link>
              </Button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-4 mb-6">
              {[
                text('hero_stat_projects'),
                text('hero_stat_roi'),
                text('hero_stat_start'),
              ].map((stat, i) => (
                <Badge
                  key={i}
                  variant="secondary"
                  className="bg-bg-card border border-border text-text-secondary"
                >
                  {stat}
                </Badge>
              ))}
            </div>

            <p className="text-sm text-text-muted">
              {text('hero_trust')}
            </p>
          </motion.div>

          {/* Right Side - Project Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[400px] lg:h-[500px]"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              {projectCards.map((card, index) => {
                const isActive = index === activeCard
                const isPrev = index === (activeCard - 1 + projectCards.length) % projectCards.length
                const isNext = index === (activeCard + 1) % projectCards.length

                if (!isActive && !isPrev && !isNext) return null

                return (
                  <motion.div
                    key={card.id}
                    className={`absolute w-72 md:w-80 glass-card rounded-2xl p-6 cursor-pointer transition-all duration-500 ${
                      isActive
                        ? 'z-20 scale-100 glow-border'
                        : 'z-10 scale-90 opacity-70'
                    }`}
                    style={{
                      transform: `translateX(${
                        isActive ? '0' : isPrev ? '-60%' : '60%'
                      }) scale(${isActive ? 1 : 0.85})`,
                    }}
                    onClick={() => setActiveCard(index)}
                  >
                    <Badge className="mb-3 bg-primary/20 text-primary border-0">
                      {card.industry}
                    </Badge>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">
                      {card.name}
                    </h3>
                    <div className="mb-4">
                      <span className="text-4xl font-bold gradient-text">
                        {card.metric}
                      </span>
                      <span className="text-text-secondary ml-2">
                        {card.metricLabel[lang]}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {card.services.map((service) => (
                        <Badge
                          key={service}
                          variant="outline"
                          className="border-border text-text-muted text-xs"
                        >
                          {service}
                        </Badge>
                      ))}
                    </div>
                    <MiniBarChart />
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                      <div className="flex items-center gap-2 text-success text-sm">
                        <Check size={14} />
                        {card.status[lang]}
                      </div>
                      <Link
                        href="/references"
                        className="text-sm text-primary hover:underline flex items-center gap-1"
                      >
                        {text('view_details')}
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Dot indicators */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
              {projectCards.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveCard(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeCard
                      ? 'bg-primary w-6'
                      : 'bg-text-muted/30 hover:bg-text-muted/50'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
