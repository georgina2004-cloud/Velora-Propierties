'use client';

import React, { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bed, Bath, Maximize2, MapPin, Calendar,
  Car, Tag, Home, X, ChevronLeft, ChevronRight, CheckCircle2
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { properties } from '@/data/properties';
import { featuredAgent } from '@/data/agents';
import { Button } from '@/components/ui/Button';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { ContactModal } from '@/components/ui/ContactModal';
import { fadeIn, scaleIn } from '@/lib/animations';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function PropertyDetailPage({ params }: PageProps) {
  // Await dynamic dynamic routing params
  const { slug } = use(params);

  // Find current listing
  const property = properties.find((p) => p.slug === slug);

  // Gallery lightbox state
  const [activeImageIdx, setActiveImageIdx] = useState<number | null>(null);

  // Contact modal state
  const [isContactOpen, setIsContactOpen] = useState(false);

  // 404 handler
  if (!property) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans px-6 text-center">
          <h1 className="font-serif text-4xl font-bold mb-4">Property Not Found</h1>
          <p className="text-secondary-text mb-8">The property you are looking for does not exist or has been removed.</p>
          <Button variant="primary" href="/properties">
            Return to Catalog
          </Button>
        </div>
        <Footer />
      </>
    );
  }

  // Find similar properties recommendation
  const similarProperties = properties
    .filter((p) => p.type === property.type && p.id !== property.id)
    .slice(0, 3);

  const recommendations = similarProperties.length > 0
    ? similarProperties
    : properties.filter((p) => p.id !== property.id).slice(0, 3);

  // Lightbox nav
  const showPrevImage = () => {
    if (activeImageIdx !== null) {
      setActiveImageIdx((prev) =>
        prev === 0 ? property.galleryImages.length - 1 : (prev as number) - 1
      );
    }
  };

  const showNextImage = () => {
    if (activeImageIdx !== null) {
      setActiveImageIdx((prev) =>
        prev === property.galleryImages.length - 1 ? 0 : (prev as number) + 1
      );
    }
  };

  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen pt-32 pb-24 font-sans">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">

          {/* Breadcrumb */}
          <div className="mb-8 text-xs uppercase tracking-widest text-secondary-text flex items-center gap-2">
            <Link href="/" className="hover:text-black transition-colors">Home</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-black transition-colors">Properties</Link>
            <span>/</span>
            <span className="text-black font-medium">{property.title}</span>
          </div>

          {/* 1. Hero Detalle Section (Aligned to user reference screenshot) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">

            {/* Left: Main Big Image with heavy rounding */}
            <div className="lg:col-span-8 relative aspect-[16/10] w-full overflow-hidden border border-border-gray bg-gray-100 shadow-md rounded-[32px]">
              <Image
                src={property.coverImage}
                alt={property.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover cursor-zoom-in transform hover:scale-[1.01] transition-transform duration-500"
                onClick={() => setActiveImageIdx(0)}
              />
              <span className="absolute top-6 left-6 z-10 bg-black text-white text-[9px] uppercase tracking-widest px-3 py-1 rounded-full font-sans">
                {property.status === 'Sale' ? 'For Sale' : 'For Rent'}
              </span>
            </div>

            {/* Right: Redesigned Sticky Info Card matching Reference exactly */}
            <div className="lg:col-span-4 bg-white border border-border-gray p-6 shadow-xl rounded-[32px] flex flex-col justify-between font-sans">

              {/* Header Title / Location block */}
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-secondary-text font-bold block mb-1">
                    {property.city}, {property.country}
                  </span>
                  <h1 className="font-sans text-xl font-bold tracking-tight text-black leading-tight">
                    {property.title}
                  </h1>
                </div>
                {/* Bookmark Icon */}
                <button className="text-black hover:bg-hover-gray p-2 rounded-full border border-border-gray flex items-center justify-center shrink-0 transition-colors cursor-pointer">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                  </svg>
                </button>
              </div>

              {/* Redesigned Specifications Grid matching Reference */}
              <div className="grid grid-cols-3 border-t border-border-gray/50 pt-4 pb-1 gap-2 text-center text-sm font-sans">
                <div>
                  <span className="font-bold text-black text-lg block leading-none">{property.bedrooms || '-'}</span>
                  <span className="text-secondary-text text-[9px] uppercase tracking-wider block mt-1">{property.bedrooms === 1 ? 'bed' : 'beds'}</span>
                </div>
                <div>
                  <span className="font-bold text-black text-lg block leading-none">{property.bathrooms || '-'}</span>
                  <span className="text-secondary-text text-[9px] uppercase tracking-wider block mt-1">{property.bathrooms === 1 ? 'bath' : 'baths'}</span>
                </div>
                <div>
                  <span className="font-bold text-black text-lg block leading-none">{property.area}</span>
                  <span className="text-secondary-text text-[9px] uppercase tracking-wider block mt-1">sqm</span>
                </div>
              </div>

              {/* Pricing section with secondary selector pill */}
              <div className="border-t border-border-gray/50 pt-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-sans text-xl font-bold text-black leading-none">
                    ${property.price.toLocaleString('en-US')}
                  </span>
                  {property.status === 'Rent' && (
                    <span className="text-[9px] uppercase tracking-widest text-secondary-text mt-1">
                      per month
                    </span>
                  )}
                </div>
                {/* Secondary Pill Selector mimicking "Split options >" */}
                <span className="text-[9px] uppercase tracking-wider font-semibold border border-border-gray rounded-full px-3 py-1 bg-hover-gray text-black flex items-center gap-1 font-sans">
                  {property.status === 'Sale' ? 'Buy Now' : 'Rent Option'}
                  <ChevronRight size={10} />
                </span>
              </div>

              {/* Property Details Grid (Tighter spacing) */}
              <div className="border-t border-border-gray/50 pt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-sans">
                <div className="flex justify-between items-center border-b border-border-gray/30 pb-1">
                  <span className="text-secondary-text font-semibold uppercase tracking-wider text-[8px]">Type</span>
                  <span className="font-bold text-black">{property.type}</span>
                </div>
                <div className="flex justify-between items-center border-b border-border-gray/30 pb-1">
                  <span className="text-secondary-text font-semibold uppercase tracking-wider text-[8px]">Garage</span>
                  <span className="font-bold text-black">{property.garage ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between items-center border-b border-border-gray/30 pb-1">
                  <span className="text-secondary-text font-semibold uppercase tracking-wider text-[8px]">Built</span>
                  <span className="font-bold text-black">{property.yearBuilt}</span>
                </div>
                <div className="flex justify-between items-center border-b border-border-gray/30 pb-1">
                  <span className="text-secondary-text font-semibold uppercase tracking-wider text-[8px]">Status</span>
                  <span className="font-bold text-black">{property.status === 'Sale' ? 'For Sale' : 'For Rent'}</span>
                </div>
              </div>

              {/* Description section inside the card */}
              <div className="border-t border-border-gray/50 pt-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-secondary-text font-bold block mb-1">
                  About This Property
                </span>
                <p className="text-secondary-text text-xs leading-relaxed font-sans font-medium tracking-wide">
                  {property.description}
                </p>
              </div>

              {/* Agent contact inline block (No request/visit buttons below as requested) */}
              <div className="border-t border-border-gray/50 pt-4 flex items-center justify-between font-sans">
                <div className="flex items-center gap-3">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 bg-gray-100 border border-border-gray">
                    <Image
                      src={featuredAgent.photo}
                      alt={featuredAgent.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <span className="text-[8px] uppercase tracking-widest text-secondary-text font-bold block leading-none mb-0.5">Agent</span>
                    <span className="text-xs font-bold text-black block leading-none">{featuredAgent.name}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="border border-border-gray rounded-full px-4 py-1.5 text-xs font-semibold text-black hover:bg-black hover:text-white transition-colors cursor-pointer focus:outline-none"
                >
                  Contact
                </button>
              </div>

            </div>
          </div>





          {/* 4. Amenities Section */}
          <div className="border-t border-border-gray/50 pt-12 mb-16">
            <h2 className="font-sans text-2xl font-bold text-black uppercase tracking-wider mb-8">
              Amenities
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-3 bg-hover-gray border border-border-gray/50 p-4 rounded-xl font-sans text-sm font-semibold"
                >
                  <CheckCircle2 size={16} className="text-black shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Gallery Grid Section with rounded thumbnails */}
          <div className="border-t border-border-gray/50 pt-12 mb-20">
            <h2 className="font-sans text-2xl font-bold text-black uppercase tracking-wider mb-8">
              Photo Gallery
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {property.galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-[4/3] border border-border-gray overflow-hidden bg-gray-100 cursor-zoom-in group shadow-md rounded-[24px]"
                  onClick={() => setActiveImageIdx(index)}
                >
                  <Image
                    src={image}
                    alt={`${property.title} - Gallery Image ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transform group-hover:scale-103 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>

          {/* 6. Similar Properties Recommendations */}
          <div className="border-t border-border-gray/50 pt-12">
            <h2 className="font-sans text-2xl font-bold text-black uppercase tracking-wider mb-8">
              Similar Properties
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recommendations.map((recProp, idx) => (
                <PropertyCard key={recProp.id} property={recProp} index={idx} />
              ))}
            </div>
          </div>

        </div>
      </main>
      <Footer />

      {/* Lightbox Modal overlay with AnimatePresence */}
      <AnimatePresence>
        {activeImageIdx !== null && (
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center px-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImageIdx(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white cursor-pointer focus:outline-none"
              aria-label="Close Gallery"
            >
              <X size={32} />
            </button>

            {/* Nav Left Arrow */}
            <button
              onClick={showPrevImage}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white cursor-pointer focus:outline-none"
              aria-label="Previous Image"
            >
              <ChevronLeft size={44} />
            </button>

            {/* Main Lightbox Image */}
            <motion.div
              variants={scaleIn}
              className="relative w-full max-w-5xl aspect-[16/10] max-h-[80vh]"
            >
              <Image
                src={property.galleryImages[activeImageIdx]}
                alt={`${property.title} - Expanded View`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>

            {/* Nav Right Arrow */}
            <button
              onClick={showNextImage}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white cursor-pointer focus:outline-none"
              aria-label="Next Image"
            >
              <ChevronRight size={44} />
            </button>

            {/* Image Indicator Counter */}
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-wider uppercase font-sans">
              {activeImageIdx + 1} of {property.galleryImages.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        propertyName={property.title}
      />
    </>
  );
}
