"use client"

import Link from 'next/link'
import { useLanguage } from '@/providers/language-provider'
import { Linkedin, Instagram } from 'lucide-react'

export function Footer() {
  const { text } = useLanguage()

  const quickLinks = [
    { href: '/', label: text('nav_home') },
    { href: '/services', label: text('nav_services') },
    { href: '/references', label: text('nav_references') },
    { href: '/about', label: text('nav_about') },
    { href: '/contact', label: text('nav_contact') },
  ]

  const serviceLinks = [
    { href: '/services#web', label: text('service_web_title') },
    { href: '/services#marketing', label: text('service_marketing_title') },
    { href: '/services#ai', label: text('service_ai_title') },
    { href: '/services#strategy', label: text('service_strategy_title') },
  ]

  const resourceLinks = [
    { href: '/blog', label: text('nav_blog') },
    { href: '/chat', label: text('nav_chat') },
    { href: '/pricing', label: text('nav_pricing') },
  ]

  return (
    <footer className="bg-bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5 text-white"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                  <line x1="12" y1="22" x2="12" y2="15.5" />
                  <polyline points="22 8.5 12 15.5 2 8.5" />
                </svg>
              </div>
              <span className="font-bold text-text-primary">AMEAN Space</span>
            </Link>
            <p className="text-text-secondary text-sm mb-4 break-words">
              {text('tagline')}
            </p>
            <p className="text-text-muted text-xs">
              {text('footer_desc')}
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 mt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-text-secondary hover:text-primary transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-text-secondary hover:text-primary transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">
              {text('footer_quick_links')}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">
              {text('footer_services')}
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">
              {text('footer_resources')}
            </h4>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">
              {text('footer_contact')}
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="mailto:hello@ameanspace.com" className="hover:text-text-primary transition-colors break-all">
                  hello@ameanspace.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/14252959615"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 py-6 border-y border-border mb-6">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-text-secondary">{text('footer_trust_google')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <span className="text-text-secondary">{text('footer_trust_clients')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-text-secondary">{text('footer_trust_revenue')}</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-muted">
          <p className="text-center sm:text-left">{text('footer_copyright')}</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link href="/privacy-policy" className="hover:text-text-primary transition-colors">
              {text('privacy_policy')}
            </Link>
            <Link href="/terms-of-service" className="hover:text-text-primary transition-colors">
              {text('terms_of_service')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
