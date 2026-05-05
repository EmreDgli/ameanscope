"use client"

import { HeroSection } from '@/components/home/hero-section'
import { ServicesSection } from '@/components/home/services-section'
import { WhySection } from '@/components/home/why-section'
import { StatsSection } from '@/components/home/stats-section'
import { ReferencesSection } from '@/components/home/references-section'
import { ChatTeaserSection } from '@/components/home/chat-teaser-section'
import { CTABanner } from '@/components/home/cta-banner'

export default function HomePage() {
  return (
    <div className="home-blue-bg">
      <HeroSection />
      <ServicesSection />
      <WhySection />
      <StatsSection />
      <ReferencesSection />
      <ChatTeaserSection />
      <CTABanner />
    </div>
  )
}
