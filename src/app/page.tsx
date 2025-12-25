'use client';

import { useEffect } from 'react';
import HeroSection from '@/components/landing/HeroSection';
import PartnerLogos from '@/components/landing/PartnerLogos';
import SuccessMetrics from '@/components/landing/SuccessMetrics';
import Features from '@/components/landing/Features';
import HowItWorks from '@/components/landing/HowItWorks';
import TargetVenues from '@/components/landing/TargetVenues';
import PartnerRestaurants from '@/components/landing/PartnerRestaurants';
import CTASection from '@/components/landing/CTASection';

export default function HomePage() {
  
  useEffect(() => {
    document.title = 'TapGo - QR Ordering & Payment for Restaurants';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {}
      <HeroSection />

      {}
      <PartnerLogos />

      {}
      <SuccessMetrics />

      {}
      <Features />

      {}
      <HowItWorks />

      {}
      <TargetVenues />

      {}
      <PartnerRestaurants />

      {}
      <CTASection />
    </div>
  );
}
