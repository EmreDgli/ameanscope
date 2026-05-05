"use client"

import { useState } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { services, type Service } from '@/lib/services-data'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, LayoutGrid, List, Clock, Headphones, ArrowRight, Check } from 'lucide-react'

type Category = 'all' | 'web' | 'marketing' | 'combo'

export default function ServicesPage() {
  const { lang, text } = useLanguage()
  const [category, setCategory] = useState<Category>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredServices = services.filter((service) => {
    const matchesCategory = category === 'all' || service.category === category
    const matchesSearch =
      service.name[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description[lang].toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const categories: { value: Category; label: string }[] = [
    { value: 'all', label: text('filter_all') },
    { value: 'web', label: text('filter_web') },
    { value: 'marketing', label: text('filter_marketing') },
    { value: 'combo', label: text('filter_combo') },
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
            {text('services_page_title')}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
            {text('services_page_subtitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              className="gradient-primary text-white border-0 hover:opacity-90"
            >
              <Link href="/contact">{text('nav_cta')}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-border text-text-primary hover:bg-bg-elevated"
            >
              <Link href="/pricing">{text('nav_pricing')}</Link>
            </Button>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-8 mb-12"
        >
          {[
            { value: '50+', label: lang === 'tr' ? 'Proje' : 'Projects' },
            { value: '%98', label: lang === 'tr' ? 'Müşteri Memnuniyeti' : 'Client Satisfaction' },
            { value: '%300+', label: 'ROI' },
            { value: '7/24', label: lang === 'tr' ? 'Teknik Destek' : 'Tech Support' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="premium-card rounded-xl p-4 mb-8"
        >
          <div className="flex flex-col xl:flex-row xl:items-center gap-4">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    category === cat.value
                      ? 'gradient-primary text-white'
                      : 'bg-bg-elevated text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="hidden xl:block xl:flex-1" />

            {/* Search */}
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <Input
                type="text"
                placeholder={text('search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-bg-elevated border-border w-full sm:w-64"
              />
            </div>

            {/* Sort */}
            <Select defaultValue="popular">
              <SelectTrigger className="w-full sm:w-48 xl:w-36 bg-bg-elevated border-border">
                <SelectValue placeholder={text('sort_by')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">{lang === 'tr' ? 'Popüler' : 'Popular'}</SelectItem>
                <SelectItem value="newest">{lang === 'tr' ? 'Yeni' : 'Newest'}</SelectItem>
              </SelectContent>
            </Select>

            {/* View toggle */}
            <div className="flex w-full sm:w-auto gap-1 p-1 bg-bg-elevated rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex-1 sm:flex-none p-2 rounded ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-muted'}`}
              >
                <LayoutGrid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`flex-1 sm:flex-none p-2 rounded ${viewMode === 'list' ? 'bg-primary text-white' : 'text-text-muted'}`}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Services grid */}
        <div
          className={
            viewMode === 'grid'
              ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'flex flex-col gap-4'
          }
        >
          {filteredServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              lang={lang}
              text={text}
              index={index}
              viewMode={viewMode}
            />
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-muted">
              {lang === 'tr' ? 'Hizmet bulunamadı.' : 'No services found.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function ServiceCard({
  service,
  lang,
  text,
  index,
  viewMode,
}: {
  service: Service
  lang: 'tr' | 'en'
  text: (key: string) => string
  index: number
  viewMode: 'grid' | 'list'
}) {
  const displayedFeatures = service.features[lang].slice(0, 5)
  const remainingCount = service.features[lang].length - 5

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className={`premium-card spotlight-card tilt-card rounded-xl p-6 flex flex-col md:flex-row gap-6 transition-all duration-300 hover:-translate-y-1 ${
          service.popular ? 'glow-border' : ''
        }`}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge className={`bg-gradient-to-r ${service.badgeColor} text-white border-0`}>
              {service.badge}
            </Badge>
            {service.popular && (
              <Badge className="bg-success/20 text-success border-0">
                {lang === 'tr' ? 'En Popüler' : 'Most Popular'}
              </Badge>
            )}
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            {service.name[lang]}
          </h3>
          <p className="text-text-secondary mb-4">{service.description[lang]}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {displayedFeatures.map((feature) => (
              <div key={feature} className="flex items-center gap-1 text-sm text-text-muted">
                <Check size={14} className="text-success" />
                {feature}
              </div>
            ))}
            {remainingCount > 0 && (
              <span className="text-sm text-primary">+{remainingCount} {lang === 'tr' ? 'daha' : 'more'}</span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Clock size={14} />
            {service.deliveryTime[lang]}
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Headphones size={14} />
            {service.supportLevel[lang]}
          </div>
          <div className="flex gap-2 mt-4">
            <Button asChild className="gradient-primary text-white border-0 hover:opacity-90 hover:scale-[1.02] transition-transform">
              <Link href={`/services/${service.slug}`}>
                {text('view_details')}
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-border text-text-primary hover:bg-bg-elevated"
            >
              <a href="https://wa.me/14252959615" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`premium-card spotlight-card tilt-card rounded-xl p-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-1 ${
        service.popular ? 'glow-border' : ''
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <Badge className={`bg-gradient-to-r ${service.badgeColor} text-white border-0`}>
          {service.badge}
        </Badge>
        {service.popular && (
          <Badge className="bg-success/20 text-success border-0">
            {lang === 'tr' ? 'En Popüler' : 'Most Popular'}
          </Badge>
        )}
      </div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">
        {service.name[lang]}
      </h3>
      <p className="text-text-secondary text-sm mb-4 flex-grow">
        {service.description[lang]}
      </p>
      <div className="space-y-2 mb-4">
        {displayedFeatures.map((feature) => (
          <div key={feature} className="flex items-center gap-2 text-sm text-text-muted">
            <Check size={14} className="text-success flex-shrink-0" />
            {feature}
          </div>
        ))}
        {remainingCount > 0 && (
          <span className="text-sm text-primary">+{remainingCount} {lang === 'tr' ? 'daha' : 'more'}</span>
        )}
      </div>
      <div className="flex items-center gap-4 text-xs text-text-muted mb-4 pt-4 border-t border-border">
        <div className="flex items-center gap-1">
          <Clock size={12} />
          {service.deliveryTime[lang]}
        </div>
        <div className="flex items-center gap-1">
          <Headphones size={12} />
          {service.supportLevel[lang]}
        </div>
      </div>
      <div className="flex gap-2">
        <Button asChild className="flex-1 gradient-primary text-white border-0 hover:opacity-90 hover:scale-[1.02] transition-transform">
          <Link href={`/services/${service.slug}`}>
            {text('view_details')}
            <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="border-border text-text-primary hover:bg-bg-elevated"
        >
          <a href="https://wa.me/14252959615" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </Button>
      </div>
    </motion.div>
  )
}
