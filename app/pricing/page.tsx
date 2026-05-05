"use client"

import { useState } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Check, ArrowRight } from 'lucide-react'

const pricingData = {
  web: [
    {
      name: { tr: 'Temel Web Sitesi', en: 'Basic Website' },
      price: { tr: '15.000 ₺', en: '$500' },
      description: {
        tr: 'Küçük işletmeler için profesyonel web sitesi',
        en: 'Professional website for small businesses',
      },
      features: {
        tr: ['5 sayfa tasarım', 'Mobil uyumlu', 'İletişim formu', 'SEO temel', '1 ay destek'],
        en: ['5 page design', 'Mobile-friendly', 'Contact form', 'Basic SEO', '1 month support'],
      },
      cta: 'contact_us',
    },
    {
      name: { tr: 'Profesyonel Web Uygulaması', en: 'Professional Web App' },
      price: { tr: '45.000 ₺', en: '$1,500' },
      description: {
        tr: 'Özel tasarım ve geliştirme çözümleri',
        en: 'Custom design and development solutions',
      },
      features: {
        tr: [
          'Özel tasarım',
          'Next.js / React',
          'Admin paneli',
          'Veritabanı',
          'API geliştirme',
          '3 ay destek',
        ],
        en: [
          'Custom design',
          'Next.js / React',
          'Admin panel',
          'Database',
          'API development',
          '3 months support',
        ],
      },
      popular: true,
      cta: 'get_started',
    },
    {
      name: { tr: 'Kurumsal Web Sistemi', en: 'Enterprise System' },
      price: { tr: 'Özel Fiyat', en: 'Custom Price' },
      description: {
        tr: 'Büyük ölçekli kurumsal çözümler',
        en: 'Large-scale enterprise solutions',
      },
      features: {
        tr: [
          'CRM sistemi',
          'ERP entegrasyonu',
          'Çoklu kullanıcı',
          'Özel raporlama',
          'Güvenlik denetimi',
          '12 ay destek',
        ],
        en: [
          'CRM system',
          'ERP integration',
          'Multi-user',
          'Custom reporting',
          'Security audit',
          '12 months support',
        ],
      },
      cta: 'get_quote',
    },
  ],
  marketing: [
    {
      name: { tr: 'Google Ads Başlangıç', en: 'Google Ads Starter' },
      price: { tr: '5.000 ₺/ay', en: '$200/mo' },
      description: {
        tr: 'Dijital reklamcılığa başlangıç',
        en: 'Getting started with digital advertising',
      },
      features: {
        tr: ['Hesap kurulumu', '3 reklam grubu', 'Temel hedefleme', 'Aylık rapor'],
        en: ['Account setup', '3 ad groups', 'Basic targeting', 'Monthly report'],
      },
      cta: 'contact_us',
    },
    {
      name: { tr: 'Google Ads Pro', en: 'Google Ads Pro' },
      price: { tr: '12.000 ₺/ay', en: '$400/mo' },
      description: {
        tr: 'Profesyonel reklam yönetimi',
        en: 'Professional ad management',
      },
      features: {
        tr: [
          'Sınırsız kampanya',
          'A/B testleri',
          'Remarketing',
          'Haftalık rapor',
          'Strateji görüşmeleri',
        ],
        en: [
          'Unlimited campaigns',
          'A/B testing',
          'Remarketing',
          'Weekly reports',
          'Strategy calls',
        ],
      },
      popular: true,
      cta: 'get_started',
    },
    {
      name: { tr: 'Full Suite', en: 'Full Suite' },
      price: { tr: '25.000 ₺/ay', en: '$800/mo' },
      description: {
        tr: 'Tüm dijital pazarlama hizmetleri',
        en: 'All digital marketing services',
      },
      features: {
        tr: [
          'Google + Meta Ads',
          'SEO optimizasyonu',
          'İçerik pazarlama',
          'Sosyal medya',
          'Öncelikli destek',
        ],
        en: [
          'Google + Meta Ads',
          'SEO optimization',
          'Content marketing',
          'Social media',
          'Priority support',
        ],
      },
      cta: 'get_quote',
    },
  ],
  combo: [
    {
      name: { tr: 'Web + Pazarlama Paketi', en: 'Web + Marketing Package' },
      price: { tr: '55.000 ₺', en: '$1,800' },
      description: {
        tr: 'En popüler kombo paketimiz',
        en: 'Our most popular combo package',
      },
      features: {
        tr: [
          'Profesyonel web uygulaması',
          'Google Ads 3 ay',
          'Meta Ads 3 ay',
          'SEO optimizasyonu',
          'Analitik dashboard',
          '6 ay premium destek',
        ],
        en: [
          'Professional web app',
          '3 months Google Ads',
          '3 months Meta Ads',
          'SEO optimization',
          'Analytics dashboard',
          '6 months premium support',
        ],
      },
      popular: true,
      cta: 'get_started',
    },
  ],
}

const faqs = [
  {
    question: { tr: 'Ödeme nasıl yapılır?', en: 'How is the payment made?' },
    answer: {
      tr: 'Projeler için genellikle %50 peşin, %50 teslimat şeklinde çalışıyoruz. Aylık hizmetler için her ay başında fatura kesilir.',
      en: 'For projects, we usually work 50% upfront, 50% on delivery. Monthly services are invoiced at the beginning of each month.',
    },
  },
  {
    question: { tr: 'Proje süresi ne kadar?', en: 'How long does a project take?' },
    answer: {
      tr: 'Temel web siteleri 1-2 hafta, profesyonel uygulamalar 3-4 hafta, kurumsal sistemler 8-12 hafta sürer.',
      en: 'Basic websites take 1-2 weeks, professional applications 3-4 weeks, enterprise systems 8-12 weeks.',
    },
  },
  {
    question: { tr: 'Destek nasıl sağlanıyor?', en: 'How is support provided?' },
    answer: {
      tr: 'E-posta, WhatsApp ve Zoom üzerinden destek sağlıyoruz. Premium paketlerde 7/24 destek mevcuttur.',
      en: 'We provide support via email, WhatsApp and Zoom. 24/7 support is available for premium packages.',
    },
  },
  {
    question: {
      tr: 'İptal veya iade politikanız nedir?',
      en: 'What is your cancellation/refund policy?',
    },
    answer: {
      tr: 'Proje başlamadan önce %100, tasarım onayından önce %50 iade yapılır. Aylık hizmetler 30 gün önceden iptal edilebilir.',
      en: '100% refund before project starts, 50% before design approval. Monthly services can be cancelled 30 days in advance.',
    },
  },
]

export default function PricingPage() {
  const { lang, text } = useLanguage()
  const [activeTab, setActiveTab] = useState<'web' | 'marketing' | 'combo'>('web')
  const [isYearly, setIsYearly] = useState(false)

  const tabs = [
    { value: 'web' as const, label: lang === 'tr' ? 'Web Geliştirme' : 'Web Development' },
    { value: 'marketing' as const, label: lang === 'tr' ? 'Dijital Pazarlama' : 'Digital Marketing' },
    { value: 'combo' as const, label: lang === 'tr' ? 'Kombo Paketler' : 'Combo Packages' },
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
            {text('pricing_title')}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
            {text('pricing_subtitle')}
          </p>

          {/* Billing toggle */}
          <div className="inline-flex flex-wrap justify-center items-center gap-2 sm:gap-4 p-1 glass rounded-lg">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                !isYearly ? 'gradient-primary text-white' : 'text-text-muted'
              }`}
            >
              {text('monthly')}
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isYearly ? 'gradient-primary text-white' : 'text-text-muted'
              }`}
            >
              {text('yearly')}
              <Badge className="bg-success/20 text-success border-0 text-xs">
                {text('yearly_discount')}
              </Badge>
            </button>
          </div>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === tab.value
                  ? 'gradient-primary text-white'
                  : 'glass text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {pricingData[activeTab].map((plan, index) => (
            <motion.div
              key={plan.name.tr}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className={`premium-card spotlight-card tilt-card rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                plan.popular ? 'glow-border relative' : ''
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-primary text-white border-0">
                  {text('most_popular')}
                </Badge>
              )}
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                {plan.name[lang]}
              </h3>
              <p className="text-text-muted text-sm mb-4">{plan.description[lang]}</p>
              <div className="mb-6">
                <span className="text-3xl font-bold gradient-text">{plan.price[lang]}</span>
                {isYearly && plan.price[lang].includes('/') && (
                  <span className="text-text-muted text-sm ml-2">
                    ({lang === 'tr' ? '%20 indirimli' : '20% off'})
                  </span>
                )}
              </div>
              <ul className="space-y-3 mb-6 flex-grow">
                {plan.features[lang].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                    <Check className="w-4 h-4 text-success flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={
                  plan.popular
                    ? 'gradient-primary text-white border-0 hover:opacity-90 hover:scale-[1.02] transition-transform'
                    : 'bg-bg-elevated text-text-primary hover:bg-bg-elevated/80 border border-border'
                }
              >
                <Link href="/contact">
                  {text(plan.cta as 'contact_us' | 'get_started' | 'get_quote')}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">
            {text('faq_title')}
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="premium-card spotlight-card tilt-card rounded-xl border-0 px-4"
              >
                <AccordionTrigger className="text-text-primary hover:no-underline text-left">
                  {faq.question[lang]}
                </AccordionTrigger>
                <AccordionContent className="text-text-secondary">
                  {faq.answer[lang]}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="premium-card rounded-2xl p-8 text-center glow-border"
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
