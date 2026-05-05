"use client"

import { useLanguage } from '@/providers/language-provider'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Linkedin, Target, Heart, Zap, Shield } from 'lucide-react'

const timeline = [
  {
    year: '2020',
    title: { tr: 'Kuruluş', en: 'Foundation' },
    description: {
      tr: 'AMEAN Space, yazılım tutkusu ile yola çıktı.',
      en: 'AMEAN Space started with a passion for software.',
    },
  },
  {
    year: '2021',
    title: { tr: 'İlk 10 Müşteri', en: 'First 10 Clients' },
    description: {
      tr: 'Güvenilir iş ortaklıkları kuruldu.',
      en: 'Trusted business partnerships were established.',
    },
  },
  {
    year: '2022',
    title: { tr: 'Dijital Pazarlama', en: 'Digital Marketing' },
    description: {
      tr: 'Google Ads ve Meta Ads hizmetleri eklendi.',
      en: 'Google Ads and Meta Ads services were added.',
    },
  },
  {
    year: '2023',
    title: { tr: 'AI Otomasyonu', en: 'AI Automation' },
    description: {
      tr: 'AI ve otomasyon çözümleri portföye dahil edildi.',
      en: 'AI and automation solutions were added to the portfolio.',
    },
  },
  {
    year: '2024',
    title: { tr: '50+ Proje', en: '50+ Projects' },
    description: {
      tr: 'Başarıyla tamamlanan proje sayısı 50yi aştı.',
      en: 'Successfully completed projects exceeded 50.',
    },
  },
]

const team = [
  {
    name: 'Ahmet Y.',
    role: { tr: 'Kurucu & CEO', en: 'Founder & CEO' },
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    name: 'Mehmet K.',
    role: { tr: 'Teknik Direktör', en: 'Technical Director' },
    gradient: 'from-green-500 to-green-600',
  },
  {
    name: 'Ayşe S.',
    role: { tr: 'Pazarlama Müdürü', en: 'Marketing Manager' },
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    name: 'Ali B.',
    role: { tr: 'Kıdemli Geliştirici', en: 'Senior Developer' },
    gradient: 'from-orange-500 to-orange-600',
  },
]

const values = [
  {
    icon: Target,
    title: { tr: 'Sonuç Odaklı', en: 'Result-Oriented' },
    description: {
      tr: 'Her projede ölçülebilir sonuçlar hedefliyoruz.',
      en: 'We aim for measurable results in every project.',
    },
  },
  {
    icon: Heart,
    title: { tr: 'Müşteri Öncelikli', en: 'Customer First' },
    description: {
      tr: 'Müşteri memnuniyeti bizim için en önemli değer.',
      en: 'Customer satisfaction is our most important value.',
    },
  },
  {
    icon: Zap,
    title: { tr: 'İnovasyon', en: 'Innovation' },
    description: {
      tr: 'En son teknolojileri ve trendleri takip ediyoruz.',
      en: 'We follow the latest technologies and trends.',
    },
  },
  {
    icon: Shield,
    title: { tr: 'Güvenilirlik', en: 'Reliability' },
    description: {
      tr: 'Şeffaf iletişim ve dürüst iş anlayışı.',
      en: 'Transparent communication and honest business approach.',
    },
  },
]

export default function AboutPage() {
  const { lang, text } = useLanguage()

  return (
    <div className="pt-28 pb-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {text('about_title')}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {text('about_subtitle')}
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card rounded-2xl p-8 mb-16"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-6">{text('our_story')}</h2>
          <p className="text-text-secondary mb-6">
            {lang === 'tr'
              ? 'AMEAN Space, 2020 yılında yazılım geliştirme tutkusuyla yola çıktı. Küçük bir ekip olarak başladığımız bu yolculukta, bugün 50den fazla başarılı proje ve mutlu müşteriye ulaştık. Misyonumuz, işletmelerin dijital dönüşümünü kolaylaştırmak ve gerçek sonuçlar üretmektir.'
              : 'AMEAN Space started in 2020 with a passion for software development. In this journey that we started as a small team, we have reached more than 50 successful projects and happy customers today. Our mission is to facilitate digital transformation of businesses and produce real results.'}
          </p>
          <div className="relative">
            {timeline.map((item, index) => (
              <div key={item.year} className="flex gap-4 mb-6 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm">
                    {item.year}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className="pt-2">
                  <h3 className="font-semibold text-text-primary">{item.title[lang]}</h3>
                  <p className="text-sm text-text-muted">{item.description[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">
            {text('our_team')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-xl p-6 text-center"
              >
                <div
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.gradient} mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold`}
                >
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-semibold text-text-primary mb-1">{member.name}</h3>
                <p className="text-sm text-text-muted mb-3">{member.role[lang]}</p>
                <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-text-muted hover:text-primary transition-colors mx-auto">
                  <Linkedin size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">
            {text('our_values')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title.tr}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-xl p-6"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-text-primary mb-2">{value.title[lang]}</h3>
                <p className="text-sm text-text-muted">{value.description[lang]}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 mb-16"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '50+', label: lang === 'tr' ? 'Proje' : 'Projects' },
              { value: '%300+', label: 'ROI' },
              { value: '%98', label: lang === 'tr' ? 'Memnuniyet' : 'Satisfaction' },
              { value: '4+', label: lang === 'tr' ? 'Yıl Deneyim' : 'Years Experience' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Partners placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">
            {text('partners')}
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-32 h-16 rounded-lg glass flex items-center justify-center"
              >
                <span className="text-text-muted text-sm">Partner {i}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 text-center glow-border"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-4">{text('cta_title')}</h2>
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
