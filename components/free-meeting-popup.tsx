"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/providers/language-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const OPEN_DELAY_MS = 7000

export function FreeMeetingPopup() {
  const { lang } = useLanguage()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [referenceSlide, setReferenceSlide] = useState(0)
  const [isSlideAnimating, setIsSlideAnimating] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  useEffect(() => {
    if (typeof window === 'undefined') return

    const timer = window.setTimeout(() => {
      setOpen(true)
    }, OPEN_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setOpen(false)
    setStep(1)
    router.push('/contact')
  }

  const serviceHighlights =
    lang === 'tr'
      ? [
          { title: 'Web Gelistirme', desc: 'Kurumsal siteler ve ozel web uygulamalari' },
          { title: 'Dijital Pazarlama', desc: 'Google/Meta reklam yonetimi ve buyume' },
          { title: 'AI ve Otomasyon', desc: 'Surec otomasyonu ve operasyonel verimlilik' },
          { title: 'Strateji Danismanligi', desc: '90 gunluk net yol haritasi ve KPI plani' },
        ]
      : [
          { title: 'Web Development', desc: 'Corporate sites and custom web applications' },
          { title: 'Digital Marketing', desc: 'Google/Meta campaign management and growth' },
          { title: 'AI and Automation', desc: 'Process automation and operational efficiency' },
          { title: 'Strategy Consulting', desc: '90-day execution roadmap with clear KPIs' },
        ]

  const references =
    lang === 'tr'
      ? [
          { brand: 'Nexora', result: '%220 daha fazla basvuru', detail: 'Landing + reklam optimizasyonu' },
          { brand: 'Bluepeak', result: '%170 ROAS artisi', detail: 'Google/Meta kampanya kurgusu' },
          { brand: 'Voltix', result: '3 haftada MVP cikisi', detail: 'Web urun gelistirme sprinti' },
          { brand: 'Artemis', result: '%45 maliyet dususu', detail: 'AI ile operasyon otomasyonu' },
          { brand: 'Novatra', result: '2x lead hizi', detail: 'CRM ve funnel yeniden tasarimi' },
          { brand: 'Lumiere', result: '%60 daha hizli teslim', detail: 'Surec ve ekip planlamasi' },
        ]
      : [
          { brand: 'Nexora', result: '220% more applications', detail: 'Landing + ad optimization' },
          { brand: 'Bluepeak', result: '170% ROAS increase', detail: 'Google/Meta campaign architecture' },
          { brand: 'Voltix', result: 'MVP shipped in 3 weeks', detail: 'Web product sprint execution' },
          { brand: 'Artemis', result: '45% lower costs', detail: 'AI-based operation automation' },
          { brand: 'Novatra', result: '2x lead velocity', detail: 'CRM and funnel redesign' },
          { brand: 'Lumiere', result: '60% faster delivery', detail: 'Process and team planning' },
        ]

  useEffect(() => {
    if (!open) return

    const interval = window.setInterval(() => {
      setReferenceSlide((prev) => prev + 1)
      setIsSlideAnimating(true)
    }, 3200)

    return () => window.clearInterval(interval)
  }, [open])

  useEffect(() => {
    if (referenceSlide !== references.length) return

    const resetTimer = window.setTimeout(() => {
      setIsSlideAnimating(false)
      setReferenceSlide(0)
    }, 700)

    return () => window.clearTimeout(resetTimer)
  }, [referenceSlide, references.length])

  useEffect(() => {
    if (!isSlideAnimating) {
      const timer = window.setTimeout(() => setIsSlideAnimating(true), 30)
      return () => window.clearTimeout(timer)
    }
  }, [isSlideAnimating])

  const carouselReferences = [...references, ...references.slice(0, 3)]

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="left-[100px] right-[100px] top-[96px] bottom-8 w-auto max-w-none sm:max-w-none h-auto min-h-0 translate-x-0 translate-y-0 p-0 overflow-hidden rounded-2xl border border-border/80 shadow-2xl">
        <div className="flex items-center gap-2 border-b border-border/60 bg-bg-elevated/80 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <p className="ml-2 text-[11px] tracking-[0.08em] uppercase text-text-muted">
            {lang === 'tr' ? 'Ucretsiz Toplanti Asistani' : 'Free Meeting Assistant'}
          </p>
        </div>
        <div className="flex h-[calc(100%-45px)] min-h-0 flex-col">
          <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 xl:col-span-9 p-4 md:p-5 lg:p-6 bg-gradient-to-br from-bg-card via-bg-card to-bg-elevated overflow-y-auto">
            <DialogHeader className="mb-4">
              <span className="inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium bg-primary/15 text-primary">
                {lang === 'tr' ? 'Ucretsiz On Goruşme' : 'Free Discovery Call'}
              </span>
              <DialogTitle className="text-xl md:text-2xl font-bold mt-2.5 leading-tight">
                {lang === 'tr' ? '20 Dakikada Yol Haritasi Cikaralim' : 'Build Your Roadmap in 20 Minutes'}
              </DialogTitle>
              <DialogDescription className="text-sm md:text-[15px] leading-relaxed">
                {lang === 'tr'
                  ? 'Kisa formu doldurun. Ekibimiz en kisa surede size ulassin ve ihtiyaciniza uygun plan cikarsin.'
                  : 'Fill out the short form. Our team will contact you quickly with a custom action plan.'}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="flex items-center gap-2 text-xs">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-1.5 flex-1 rounded-full ${step >= s ? 'bg-primary' : 'bg-primary/20'}`}
                  />
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-3">
                  <p className="text-lg md:text-xl font-bold text-text-primary">
                    {lang === 'tr' ? 'Ne aradiginizi biliyor musunuz?' : 'Do you already know what you are looking for?'}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, service: 'strategy' }))
                        setStep(2)
                      }}
                      className="premium-card rounded-xl p-3.5 md:p-4 text-left hover:border-primary/50 transition-colors min-h-[108px]"
                    >
                      <p className="text-sm font-semibold text-text-primary">
                        {lang === 'tr' ? 'Tam net degilim' : "I'm not sure yet"}
                      </p>
                      <p className="text-xs text-text-secondary mt-1">
                        {lang === 'tr' ? 'Birlikte kesfedelim' : 'Let us discover together'}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="premium-card rounded-xl p-3.5 md:p-4 text-left hover:border-primary/50 transition-colors min-h-[108px]"
                    >
                      <p className="text-sm font-semibold text-text-primary">
                        {lang === 'tr' ? 'Evet, net bir hedefim var' : 'Yes, I have a clear goal'}
                      </p>
                      <p className="text-xs text-text-secondary mt-1">
                        {lang === 'tr' ? 'Dogrudan ilerleyelim' : 'Let us move directly'}
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-text-primary">
                    {lang === 'tr' ? 'Hangi alanda destek istiyorsunuz?' : 'Which area do you need help with?'}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {[
                      { value: 'web', label: 'Web' },
                      { value: 'marketing', label: 'Marketing' },
                      { value: 'ai', label: 'AI' },
                      { value: 'strategy', label: 'Strategy' },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, service: item.value }))
                          setStep(3)
                        }}
                        className={`premium-card rounded-xl p-3.5 md:p-4 text-left transition-colors min-h-[80px] ${
                          formData.service === item.value ? 'border-primary/60' : 'hover:border-primary/40'
                        }`}
                      >
                        <p className="text-sm font-semibold text-text-primary">{item.label}</p>
                      </button>
                    ))}
                  </div>
                  <Button type="button" variant="outline" onClick={() => setStep(1)}>
                    {lang === 'tr' ? 'Geri' : 'Back'}
                  </Button>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3">
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <Input
                      placeholder={lang === 'tr' ? 'Ad Soyad' : 'Full name'}
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      className="h-10 bg-bg-base/70 border-border focus-visible:ring-primary/40"
                      required
                    />
                    <Input
                      type="email"
                      placeholder={lang === 'tr' ? 'E-posta' : 'Email'}
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      className="h-10 bg-bg-base/70 border-border focus-visible:ring-primary/40"
                      required
                    />
                  </div>
                  <Input
                    placeholder={lang === 'tr' ? 'Telefon (opsiyonel)' : 'Phone (optional)'}
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    className="h-10 bg-bg-base/70 border-border focus-visible:ring-primary/40"
                  />
                  <Textarea
                    placeholder={lang === 'tr' ? 'Kisaca ihtiyacinizi yazin' : 'Briefly describe your need'}
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    className="min-h-24 bg-bg-base/70 border-border focus-visible:ring-primary/40"
                    required
                  />
                  <DialogFooter className="sm:justify-start gap-2">
                    <Button type="button" variant="outline" onClick={() => setStep(2)}>
                      {lang === 'tr' ? 'Geri' : 'Back'}
                    </Button>
                    <Button type="submit" className="gradient-primary text-white border-0 hover:opacity-90">
                      {lang === 'tr' ? 'Toplanti Talebi Gonder' : 'Send Meeting Request'}
                    </Button>
                  </DialogFooter>
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-4 xl:col-span-3 p-4 md:p-5 gradient-hero border-t lg:border-t-0 lg:border-l border-border/40 overflow-y-auto">
            <p className="text-[11px] uppercase tracking-[0.16em] text-text-muted mb-2.5">
              {lang === 'tr' ? 'Hizmetlerimiz' : 'Our Services'}
            </p>
            <h3 className="text-lg md:text-xl font-semibold text-text-primary mb-4 leading-tight">
              {lang === 'tr' ? 'Isinize Uygun Cözum Paketleri' : 'Solutions Tailored to Your Business'}
            </h3>
            <div className="space-y-2.5">
              {serviceHighlights.map((item, idx) => (
                <div key={item.title} className="premium-card rounded-xl p-3.5 md:p-4">
                  <div className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-primary/15 text-primary text-[11px] font-semibold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-[13px] md:text-sm font-semibold text-text-primary">{item.title}</p>
                      <p className="text-[11px] md:text-xs text-text-secondary mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </div>

          <div className="border-t border-border/60 bg-bg-card/95 px-4 md:px-5 py-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.16em] text-text-muted">
                {lang === 'tr' ? 'Referanslar' : 'References'}
              </p>
              <p className="text-[11px] text-text-muted">
                {lang === 'tr' ? 'Otomatik kayar' : 'Auto sliding'}
              </p>
            </div>

            <div className="overflow-hidden">
              <div
                className={`flex ${isSlideAnimating ? 'transition-transform duration-700 ease-out' : ''}`}
                style={{ transform: `translateX(-${referenceSlide * (100 / 3)}%)` }}
              >
                {carouselReferences.map((item, idx) => (
                  <div key={`${item.brand}-${idx}`} className="w-1/3 shrink-0 px-1.5">
                    <div className="premium-card rounded-lg p-3 min-h-[96px]">
                      <p className="text-sm font-semibold text-text-primary">{item.brand}</p>
                      <p className="mt-1 text-xs text-primary font-semibold">{item.result}</p>
                      <p className="mt-1 text-[11px] text-text-secondary leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
