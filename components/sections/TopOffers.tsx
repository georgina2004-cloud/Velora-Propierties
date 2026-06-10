'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Bed, MapPin } from 'lucide-react';
import { offers } from '@/data/offers';
import { Button } from '@/components/ui/Button';

export const TopOffers: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const formatPrice = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    }
    return `$${value.toLocaleString('en-US')}`;
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = 350 + 32; // card width + gap
      const scrollAmount = direction === 'left' ? -cardWidth * 2 : cardWidth * 2;
      container.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="ofertas" className="bg-white py-24 px-6 md:px-12 lg:px-24 border-t border-border-gray/50 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto font-sans">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-secondary-text font-sans block mb-2 font-bold">
              Oportunidades Seleccionadas
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-black tracking-wide leading-none">
              Ofertas Destacadas
            </h2>
          </div>
          <div className="flex gap-4 items-center self-end">
            <div className="hidden sm:flex gap-2 mr-4">
              <button
                onClick={() => scroll('left')}
                className="w-10 h-10 rounded-full border border-border-gray flex items-center justify-center text-black hover:bg-black hover:text-white transition-all cursor-pointer focus:outline-none"
                aria-label="Previous"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-10 h-10 rounded-full border border-border-gray flex items-center justify-center text-black hover:bg-black hover:text-white transition-all cursor-pointer focus:outline-none"
                aria-label="Next"
              >
                <ArrowRight size={16} />
              </button>
            </div>
            <Button variant="outline" href="/properties" className="text-xs uppercase tracking-widest">
              Ver todas las propiedades
            </Button>
          </div>
        </div>

        {/* Scroll Snap Slider */}
        <div
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-6"
        >
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="w-[300px] sm:w-[350px] shrink-0 snap-start bg-white border border-border-gray p-4 rounded-[32px] group relative hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 rounded-[24px]">
                <Image
                  src={offer.coverImage}
                  alt={offer.title}
                  fill
                  sizes="(max-width: 640px) 300px, 350px"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Offer Details */}
              <div className="p-4 flex-grow flex flex-col">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-secondary-text mb-2 font-sans font-semibold">
                  <span>
                    {offer.type === 'Villa' 
                      ? 'Villa' 
                      : offer.type === 'Apartment' 
                        ? 'Departamento' 
                        : offer.type === 'House' 
                          ? 'Casa' 
                          : offer.type === 'Land' 
                            ? 'Terreno' 
                            : offer.type === 'Commercial' 
                              ? 'Comercial' 
                              : offer.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={10} />
                    {offer.location.split(',')[0]}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-black group-hover:opacity-80 transition-opacity mb-4 line-clamp-1">
                  <Link href={`/properties/${offer.slug}`} className="focus:outline-none">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {offer.title}
                  </Link>
                </h3>

                <div className="mt-auto pt-4 border-t border-border-gray/30 flex items-center justify-between font-sans">
                  <span className="flex items-center gap-1.5 text-xs text-secondary-text">
                    <Bed size={13} className="stroke-[1.5]" />
                    {offer.bedrooms} {offer.bedrooms === 1 ? 'habitación' : 'habitaciones'}
                  </span>
                  
                  <span className="font-serif text-lg font-bold text-black leading-none">
                    {formatPrice(offer.price)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default TopOffers;
