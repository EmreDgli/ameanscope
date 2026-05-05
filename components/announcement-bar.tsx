"use client"

import { useState } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { X } from 'lucide-react'
import Link from 'next/link'

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)
  const { text } = useLanguage()

  if (!isVisible) return null

  return (
    <div className="gradient-primary py-2 px-4 text-center relative">
      <Link href="/contact" className="text-xs sm:text-sm text-white hover:underline">
        🚀 {text('announcement')}
      </Link>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
        aria-label="Dismiss announcement"
      >
        <X size={16} />
      </button>
    </div>
  )
}
