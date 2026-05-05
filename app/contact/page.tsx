"use client"

import { useState } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Mail, Phone, MapPin, Clock, MessageCircle, Calendar } from 'lucide-react'

export default function ContactPage() {
  const { lang, text } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }

  const services = [
    { value: 'web', label: lang === 'tr' ? 'Web Geliştirme' : 'Web Development' },
    { value: 'marketing', label: lang === 'tr' ? 'Dijital Pazarlama' : 'Digital Marketing' },
    { value: 'ai', label: lang === 'tr' ? 'AI & Otomasyon' : 'AI & Automation' },
    { value: 'combo', label: lang === 'tr' ? 'Kombo Paket' : 'Combo Package' },
    { value: 'other', label: lang === 'tr' ? 'Diğer' : 'Other' },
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
            {text('contact_title')}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {text('contact_subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-2xl p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  {text('form_name')}
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={lang === 'tr' ? 'Adınızı girin' : 'Enter your name'}
                  className="bg-bg-elevated border-border"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  {text('form_email')}
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={lang === 'tr' ? 'E-posta adresiniz' : 'Your email address'}
                  className="bg-bg-elevated border-border"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  {text('form_phone')}
                </label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={lang === 'tr' ? 'Telefon numaranız' : 'Your phone number'}
                  className="bg-bg-elevated border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  {text('form_service')}
                </label>
                <Select
                  value={formData.service}
                  onValueChange={(value) => setFormData({ ...formData, service: value })}
                >
                  <SelectTrigger className="bg-bg-elevated border-border">
                    <SelectValue
                      placeholder={lang === 'tr' ? 'Hizmet seçin' : 'Select a service'}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.value} value={service.value}>
                        {service.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  {text('form_message')}
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={
                    lang === 'tr'
                      ? 'Projeniz hakkında bize bilgi verin'
                      : 'Tell us about your project'
                  }
                  className="bg-bg-elevated border-border min-h-32"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full gradient-primary text-white border-0 hover:opacity-90"
              >
                {text('form_submit')}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Info Cards */}
            <div className="glass-card rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                {text('footer_contact')}
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">E-posta</p>
                    <a
                      href="mailto:hello@ameanspace.com"
                      className="text-text-primary hover:text-primary transition-colors break-all"
                    >
                      hello@ameanspace.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">WhatsApp</p>
                    <a
                      href="https://wa.me/14252959615"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-primary hover:text-primary transition-colors break-all"
                    >
                      +1 (425) 295-9615
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">
                      {lang === 'tr' ? 'Yanıt Süresi' : 'Response Time'}
                    </p>
                    <p className="text-text-primary">{text('response_time')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Calendar placeholder */}
            <div className="glass-card rounded-xl p-6 glow-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary">
                  {text('book_meeting')}
                </h3>
              </div>
              <p className="text-text-secondary text-sm mb-4">
                {lang === 'tr'
                  ? 'Takvimimizden size uygun bir zaman seçin.'
                  : 'Choose a time that works for you from our calendar.'}
              </p>
              <div className="aspect-video bg-bg-elevated rounded-lg flex items-center justify-center">
                <span className="text-text-muted text-sm">Calendly Widget</span>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="glass-card rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary">
                  {lang === 'tr' ? 'Konum' : 'Location'}
                </h3>
              </div>
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
