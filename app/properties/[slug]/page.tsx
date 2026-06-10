'use client';

import React, { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bed, Bath, Maximize2, MapPin, Calendar,
  Car, Tag, Home, X, ChevronLeft, ChevronRight, CheckCircle2,
  Waves, ShieldCheck, Sun, Leaf, Shirt, Snowflake, Flame, UserCheck, Award,
  Briefcase, Users, Palmtree
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { properties } from '@/data/properties';
import { featuredAgent } from '@/data/agents';
import { Button } from '@/components/ui/Button';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { ContactModal } from '@/components/ui/ContactModal';
import { CTASection } from '@/components/sections/CTASection';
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

  // Inline gallery carousel state
  const [currentGalleryIdx, setCurrentGalleryIdx] = useState<number>(0);

  // Contact modal state
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Keyboard navigation for Lightbox
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIdx !== null) {
        if (e.key === 'Escape') {
          setActiveImageIdx(null);
        } else if (e.key === 'ArrowLeft') {
          showPrevImage();
        } else if (e.key === 'ArrowRight') {
          showNextImage();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIdx]);

  // 404 handler
  if (!property) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans px-6 text-center">
          <h1 className="font-serif text-4xl font-bold mb-4">Propiedad no encontrada</h1>
          <p className="text-secondary-text mb-8">La propiedad que estás buscando no existe o ha sido eliminada.</p>
          <Button variant="primary" href="/properties">
            Volver al catálogo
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

  // Inline Carousel nav
  const prevSlide = () => {
    setCurrentGalleryIdx((prev) =>
      prev === 0 ? property.galleryImages.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentGalleryIdx((prev) =>
      prev === property.galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen pt-32 pb-24 font-sans">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">

          {/* Breadcrumb */}
          <div className="mb-8 text-xs uppercase tracking-widest text-secondary-text flex items-center gap-2">
            <Link href="/" className="hover:text-black transition-colors">Inicio</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-black transition-colors">Propiedades</Link>
            <span>/</span>
            <span className="text-black font-medium">{property.title}</span>
          </div>

          {/* 1. Hero Detalle Section (Aligned to user reference screenshot) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">

            {/* Left: Premium Interactive Carousel Gallery */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* Carousel Viewport */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-border-gray bg-gray-100 shadow-md rounded-[32px] group select-none">
                
                {/* Image Transition viewport */}
                <div className="relative w-full h-full cursor-zoom-in overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentGalleryIdx}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="relative w-full h-full"
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.4}
                      onDragEnd={(event, info) => {
                        if (info.offset.x > 50) {
                          prevSlide();
                        } else if (info.offset.x < -50) {
                          nextSlide();
                        }
                      }}
                      onClick={() => setActiveImageIdx(currentGalleryIdx)}
                    >
                      <Image
                        src={property.galleryImages[currentGalleryIdx]}
                        alt={`${property.title} - Image ${currentGalleryIdx + 1}`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 65vw"
                        className="object-cover pointer-events-none select-none transform hover:scale-[1.01] transition-transform duration-700 ease-out"
                        draggable={false}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Status Badge */}
                <span className="absolute top-6 left-6 z-10 bg-black text-white text-[9px] uppercase tracking-widest px-3 py-1 rounded-full font-sans pointer-events-none">
                  {property.status === 'Sale' ? 'En venta' : 'En renta'}
                </span>

                {/* Minimalist Side Navigation Chevrons */}
                {property.galleryImages.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        prevSlide();
                      }}
                      className="absolute left-6 top-1/2 -translate-y-1/2 z-10 text-white/90 hover:text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 hover:scale-110 active:scale-95 cursor-pointer focus:outline-none"
                      aria-label="Previous Slide"
                    >
                      <ChevronLeft size={44} strokeWidth={2.5} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        nextSlide();
                      }}
                      className="absolute right-6 top-1/2 -translate-y-1/2 z-10 text-white/90 hover:text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 hover:scale-110 active:scale-95 cursor-pointer focus:outline-none"
                      aria-label="Next Slide"
                    >
                      <ChevronRight size={44} strokeWidth={2.5} />
                    </button>
                  </>
                )}

                {/* Glassmorphic Floating Counter */}
                <div className="absolute bottom-6 right-6 z-10 bg-black/60 backdrop-blur-md text-white text-[10px] font-mono tracking-widest px-3 py-1.5 rounded-full pointer-events-none">
                  {currentGalleryIdx + 1} / {property.galleryImages.length}
                </div>
              </div>

              {/* Elegant Thumbnail strip below */}
              {property.galleryImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  {property.galleryImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentGalleryIdx(index)}
                      className={`relative aspect-[16/10] w-24 sm:w-28 shrink-0 rounded-2xl overflow-hidden border-2 transition-all duration-300 focus:outline-none cursor-pointer ${
                        currentGalleryIdx === index
                          ? 'border-black scale-[0.98] shadow-sm opacity-100'
                          : 'border-transparent opacity-50 hover:opacity-85'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${property.title} - Thumbnail ${index + 1}`}
                        fill
                        sizes="112px"
                        className="object-cover select-none pointer-events-none"
                      />
                    </button>
                  ))}
                </div>
              )}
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
                  <span className="text-secondary-text text-[9px] uppercase tracking-wider block mt-1">{property.bedrooms === 1 ? 'habitación' : 'habitaciones'}</span>
                </div>
                <div>
                  <span className="font-bold text-black text-lg block leading-none">{property.bathrooms || '-'}</span>
                  <span className="text-secondary-text text-[9px] uppercase tracking-wider block mt-1">{property.bathrooms === 1 ? 'baño' : 'baños'}</span>
                </div>
                <div>
                  <span className="font-bold text-black text-lg block leading-none">{property.area}</span>
                  <span className="text-secondary-text text-[9px] uppercase tracking-wider block mt-1">m²</span>
                </div>
              </div>

              {/* Pricing section with secondary selector pill */}
              <div className="border-t border-border-gray/50 pt-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-sans text-xl font-bold text-black leading-none">
                    {property.slug === 'plaza-las-praderas' 
                      ? `$${property.price.toLocaleString('en-US')} / m²` 
                      : `$${property.price.toLocaleString('en-US')}`}
                  </span>
                  {property.status === 'Rent' && (
                    <span className="text-[9px] uppercase tracking-widest text-secondary-text mt-1">
                      por mes
                    </span>
                  )}
                </div>
                {/* Secondary Pill Selector mimicking "Split options >" */}
                <span className="text-[9px] uppercase tracking-wider font-semibold border border-border-gray rounded-full px-3 py-1 bg-hover-gray text-black flex items-center gap-1 font-sans">
                  {property.status === 'Sale' ? 'Comprar ahora' : 'Opción de renta'}
                  <ChevronRight size={10} />
                </span>
              </div>

              {/* Property Details Grid (Tighter spacing) */}
              <div className="border-t border-border-gray/50 pt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-sans">
                <div className="flex justify-between items-center border-b border-border-gray/30 pb-1">
                  <span className="text-secondary-text font-semibold uppercase tracking-wider text-[8px]">Tipo</span>
                  <span className="font-bold text-black">
                    {property.type === 'Villa' 
                      ? 'Villa' 
                      : property.type === 'Apartment' 
                        ? 'Departamento' 
                        : property.type === 'House' 
                          ? 'Casa' 
                          : property.type === 'Land' 
                            ? 'Terreno' 
                            : property.type === 'Commercial' 
                              ? 'Comercial' 
                              : property.type}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-border-gray/30 pb-1">
                  <span className="text-secondary-text font-semibold uppercase tracking-wider text-[8px]">Garaje</span>
                  <span className="font-bold text-black">{property.garage ? 'Sí' : 'No'}</span>
                </div>
                <div className="flex justify-between items-center border-b border-border-gray/30 pb-1">
                  <span className="text-secondary-text font-semibold uppercase tracking-wider text-[8px]">Año</span>
                  <span className="font-bold text-black">{property.yearBuilt}</span>
                </div>
                <div className="flex justify-between items-center border-b border-border-gray/30 pb-1">
                  <span className="text-secondary-text font-semibold uppercase tracking-wider text-[8px]">Estado</span>
                  <span className="font-bold text-black">{property.status === 'Sale' ? 'En venta' : 'En renta'}</span>
                </div>
              </div>

              {/* Description section inside the card */}
              <div className="border-t border-border-gray/50 pt-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-secondary-text font-bold block mb-1">
                  Acerca de esta propiedad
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
                    <span className="text-[8px] uppercase tracking-widest text-secondary-text font-bold block leading-none mb-0.5">Asesor</span>
                    <span className="text-xs font-bold text-black block leading-none">{featuredAgent.name}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="border border-border-gray rounded-full px-4 py-1.5 text-xs font-semibold text-black hover:bg-black hover:text-white transition-colors cursor-pointer focus:outline-none"
                >
                  Contacto
                </button>
              </div>

            </div>
          </div>





          {/* 4. Amenities Section */}
          <div className="border-t border-border-gray/50 pt-12 mb-16 font-sans">
            <h2 className="font-sans text-2xl font-bold text-black uppercase tracking-wider mb-8">
              Amenidades
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {property.amenities.map((amenity) => {
                const getAmenityIcon = (nameStr: string) => {
                  const name = nameStr.toLowerCase();
                  
                  // 1. Ubicación (MapPin)
                  if (name.includes('ubicación') || name.includes('zona') || name.includes('frente al mar')) {
                    return <MapPin size={16} className="text-black shrink-0" />;
                  }
                  // 2. Oficina / Vivienda u Oficina / Estudio (Briefcase)
                  if (name.includes('oficina') || name.includes('estudio')) {
                    return <Briefcase size={16} className="text-black shrink-0" />;
                  }
                  // 3. Piscina / Agua (Waves)
                  if (name.includes('piscina') || name.includes('pool') || name.includes('piscinas')) {
                    return <Waves size={16} className="text-black shrink-0" />;
                  }
                  // 4. Seguridad (ShieldCheck)
                  if (name.includes('seguridad')) {
                    return <ShieldCheck size={16} className="text-black shrink-0" />;
                  }
                  // 5. Terraza / Balcón / Sol (Sun)
                  if (name.includes('terraza')) {
                    return <Sun size={16} className="text-black shrink-0" />;
                  }
                  // 6. Parqueo / Garaje / Estacionamiento / Vehículos (Car)
                  if (name.includes('parqueo') || name.includes('garaje') || name.includes('estacionamiento') || name.includes('vehículo')) {
                    return <Car size={16} className="text-black shrink-0" />;
                  }
                  // 7. Jardín / Patio / Áreas Verdes / Jardineras (Leaf)
                  if (name.includes('jardín') || name.includes('jardin') || name.includes('verde') || name.includes('jardinera') || name.includes('patio') || name.includes('áreas verdes')) {
                    return <Leaf size={16} className="text-black shrink-0" />;
                  }
                  // 8. Casa Club / Apartamento independiente (Home)
                  if (name.includes('casa club') || name.includes('apartamento')) {
                    return <Home size={16} className="text-black shrink-0" />;
                  }
                  // 9. Walk-in closet / Ropa (Shirt)
                  if (name.includes('closet')) {
                    return <Shirt size={16} className="text-black shrink-0" />;
                  }
                  // 10. Clima fresco / Aire acondicionado (Snowflake)
                  if (name.includes('aire') || name.includes('clima') || name.includes('fresco')) {
                    return <Snowflake size={16} className="text-black shrink-0" />;
                  }
                  // 11. Diseño tropical (Palmtree)
                  if (name.includes('tropical') || name.includes('palmera')) {
                    return <Palmtree size={16} className="text-black shrink-0" />;
                  }
                  // 12. Alquiler vacacional (Calendar)
                  if (name.includes('vacacional') || name.includes('alquiler')) {
                    return <Calendar size={16} className="text-black shrink-0" />;
                  }
                  // 13. Exposición comercial / Tráfico / Áreas sociales / Family room (Users)
                  if (name.includes('tráfico') || name.includes('social') || name.includes('family')) {
                    return <Users size={16} className="text-black shrink-0" />;
                  }
                  // 14. Inversión / Contratos / Rentable / Premium (Award)
                  if (name.includes('inversión') || name.includes('rentable') || name.includes('contrato') || name.includes('exposición') || name.includes('premium')) {
                    return <Award size={16} className="text-black shrink-0" />;
                  }
                  
                  return <CheckCircle2 size={16} className="text-black shrink-0" />;
                };
                
                return (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 bg-hover-gray border border-border-gray/50 p-4 rounded-xl text-sm font-semibold hover:bg-hover-gray/80 hover:border-black/10 hover:shadow-sm transition-all duration-300"
                  >
                    {getAmenityIcon(amenity)}
                    <span>{amenity}</span>
                  </div>
                );
              })}
            </div>
          </div>



          {/* Editorial CTA Section */}
          <CTASection onContactClick={() => setIsContactOpen(true)} />

          {/* 6. Similar Properties Recommendations */}
          <div className="border-t border-border-gray/50 pt-12">
            <h2 className="font-sans text-2xl font-bold text-black uppercase tracking-wider mb-8">
              Propiedades Similares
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
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center px-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImageIdx(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white cursor-pointer focus:outline-none z-10"
              aria-label="Close Gallery"
            >
              <X size={32} />
            </button>

            {/* Nav Left Arrow */}
            <button
              onClick={showPrevImage}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer focus:outline-none z-10"
              aria-label="Previous Image"
            >
              <ChevronLeft size={44} strokeWidth={2.5} className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
            </button>

            {/* Main Lightbox Image with fade transition and touch gestures */}
            <div className="relative w-full max-w-5xl aspect-[16/10] max-h-[80vh] flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImageIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={(event, info) => {
                    if (info.offset.x > 50) {
                      showPrevImage();
                    } else if (info.offset.x < -50) {
                      showNextImage();
                    }
                  }}
                >
                  <Image
                    src={property.galleryImages[activeImageIdx]}
                    alt={`${property.title} - Expanded View`}
                    fill
                    sizes="100vw"
                    className="object-contain select-none pointer-events-none"
                    draggable={false}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Nav Right Arrow */}
            <button
              onClick={showNextImage}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer focus:outline-none z-10"
              aria-label="Next Image"
            >
              <ChevronRight size={44} strokeWidth={2.5} className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
            </button>

            {/* Image Indicator Counter */}
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-widest uppercase font-mono">
              {activeImageIdx + 1} / {property.galleryImages.length}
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
