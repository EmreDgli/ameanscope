"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/providers/language-provider'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function Navbar() {
  const { lang, toggleLang, text } = useLanguage()
  const { theme, setTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMounted(true)
  }, [])

  const navLinks = [
    { href: '/', label: text('nav_home') },
    { href: '/services', label: text('nav_services') },
    { href: '/references', label: text('nav_references') },
    { href: '/about', label: text('nav_about') },
    { href: '/blog', label: text('nav_blog') },
    { href: '/chat', label: text('nav_chat') },
    { href: '/contact', label: text('nav_contact') },
    { href: '/pricing', label: text('nav_pricing') },
  ]

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'glass-card py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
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
            <div className="flex flex-col">
              <span className="font-bold text-text-primary dark:text-white text-lg leading-tight">
                AMEAN Space
              </span>
              <span className="text-[10px] text-text-muted dark:text-white/80 leading-tight hidden sm:block">
                {text('tagline')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary dark:text-white/85 hover:text-text-primary dark:hover:text-white transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded after:bg-primary after:transition-all hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            {mounted && (
              <div className="hidden sm:flex items-center gap-1 p-1 rounded-full glass">
                <button
                  onClick={() => setTheme('light')}
                  className={`p-1.5 rounded-full transition-colors ${
                    theme === 'light' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-primary'
                  }`}
                  aria-label="Light mode"
                >
                  <Sun size={14} />
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`p-1.5 rounded-full transition-colors ${
                    theme === 'dark' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-primary'
                  }`}
                  aria-label="Dark mode"
                >
                  <Moon size={14} />
                </button>
              </div>
            )}

            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full glass text-xs font-medium"
            >
              <span className={lang === 'tr' ? 'text-primary' : 'text-text-muted'}>
                TR
              </span>
              <span className="text-text-muted">|</span>
              <span className={lang === 'en' ? 'text-primary' : 'text-text-muted'}>
                EN
              </span>
            </button>

            {/* CTA Button */}
            <Button
              asChild
              className="hidden sm:inline-flex gradient-primary text-white border-0 hover:opacity-90 hover:scale-[1.02] transition-transform"
            >
              <Link href="/contact">{text('nav_cta')}</Link>
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 text-text-primary dark:text-white"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-card mt-2 mx-4 rounded-xl overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-text-secondary hover:text-text-primary transition-colors py-2 px-3 rounded-lg hover:bg-bg-elevated"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-wrap items-center gap-3 pt-4 mt-2 border-t border-border">
                {mounted && (
                  <div className="flex items-center gap-1 p-1 rounded-full glass">
                    <button
                      onClick={() => setTheme('light')}
                      className={`p-1.5 rounded-full transition-colors ${
                        theme === 'light' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-primary'
                      }`}
                      aria-label="Light mode"
                    >
                      <Sun size={14} />
                    </button>
                    <button
                      onClick={() => setTheme('dark')}
                      className={`p-1.5 rounded-full transition-colors ${
                        theme === 'dark' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-primary'
                      }`}
                      aria-label="Dark mode"
                    >
                      <Moon size={14} />
                    </button>
                  </div>
                )}
                <button
                  onClick={toggleLang}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full glass text-xs font-medium"
                >
                  <span className={lang === 'tr' ? 'text-primary' : 'text-text-muted'}>
                    TR
                  </span>
                  <span className="text-text-muted">|</span>
                  <span className={lang === 'en' ? 'text-primary' : 'text-text-muted'}>
                    EN
                  </span>
                </button>
                <Button
                  asChild
                  className="flex-1 gradient-primary text-white border-0 hover:opacity-90"
                >
                  <Link href="/contact">{text('nav_cta')}</Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
