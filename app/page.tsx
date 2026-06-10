'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { PropertyListings } from '@/components/sections/PropertyListings';
import { FeaturedAgent } from '@/components/sections/FeaturedAgent';
import { TopOffers } from '@/components/sections/TopOffers';
import { CTASection } from '@/components/sections/CTASection';
import { Footer } from '@/components/layout/Footer';
import { ContactModal } from '@/components/ui/ContactModal';

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onContactClick={() => setIsContactOpen(true)} />

        {/* Property Listings (New Properties) */}
        <PropertyListings />

        {/* Featured Agent Section */}
        <FeaturedAgent onContactClick={() => setIsContactOpen(true)} />

        {/* Top Offers Section */}
        <TopOffers />

        {/* Call To Action Section */}
        <CTASection onContactClick={() => setIsContactOpen(true)} />
      </main>
      <Footer />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
