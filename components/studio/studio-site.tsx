'use client'

import { useState } from 'react'
import { BookingSection } from '@/components/studio/booking-section'
import { FaqSection } from '@/components/studio/faq-section'
import { HeroSection } from '@/components/studio/hero-section'
import { ServicesSection } from '@/components/studio/services-section'
import { SiteFooter } from '@/components/studio/site-footer'
import { SiteHeader } from '@/components/studio/site-header'
import { TeamSection } from '@/components/studio/team-section'

export function StudioSite() {
  const [selectedServiceId, setSelectedServiceId] = useState('hair-care')

  const goToBooking = (serviceId?: string) => {
    if (serviceId) setSelectedServiceId(serviceId)
    window.requestAnimationFrame(() => {
      document.getElementById('citas')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <HeroSection onBook={() => goToBooking('hair-care')} />
        <ServicesSection onBook={goToBooking} />
        <TeamSection onBook={goToBooking} />
        <BookingSection
          key={selectedServiceId}
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  )
}
