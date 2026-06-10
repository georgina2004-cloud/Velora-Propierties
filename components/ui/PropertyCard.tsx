'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bed, Bath, Maximize2, MapPin, ArrowUpRight } from 'lucide-react';
import { Property } from '@/types';
import { fadeUp } from '@/lib/animations';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, index = 0 }) => {
  const typeMapping: Record<string, string> = {
    Villa: 'Villa',
    Apartment: 'Departamento',
    House: 'Casa',
    Land: 'Terreno',
    Commercial: 'Comercial',
  };

  // Format price with local currency rules (includes custom check for Plaza Las Praderas per square meter rate)
  const formatPrice = (value: number, slug: string) => {
    if (slug === 'plaza-las-praderas') {
      return `$${value.toLocaleString('en-US')} / m²`;
    }
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    }
    return `$${value.toLocaleString('en-US')}`;
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      custom={index}
      className="group relative bg-white border border-border-gray/70 p-5 rounded-[32px] hover:shadow-2xl transition-all duration-500 flex flex-col h-full hover:border-black/10"
    >
      {/* Property Badge (Sale/Rent) */}
      <span className="absolute top-8 left-8 z-10 bg-black text-white text-[9px] uppercase tracking-widest px-3.5 py-1.5 font-sans font-bold rounded-full shadow-sm">
        {property.status === 'Sale' ? 'Venta' : 'Renta'}
      </span>

      {/* Image Wrap - Cinematic aspect ratio */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-50 rounded-[24px]">
        <Image
          src={property.coverImage}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transform group-hover:scale-103 transition-transform duration-700 ease-out"
        />
        {/* Subtle cinematic overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Details Container */}
      <div className="pt-6 px-1 flex flex-col flex-grow">
        
        {/* Type & City Row */}
        <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-secondary-text mb-3.5 font-sans font-bold">
          <span className="bg-gray-100 px-3 py-1 rounded-full text-black/75">{typeMapping[property.type] || property.type}</span>
          <span className="flex items-center gap-1.5 text-black/60">
            <MapPin size={11} className="stroke-[2]" />
            {property.city}
          </span>
        </div>

        {/* Title - Clean & elegant font-serif */}
        <h3 className="font-serif text-xl font-bold text-black group-hover:text-black/70 transition-colors mb-4 leading-snug tracking-tight">
          <Link href={`/properties/${property.slug}`} className="focus:outline-none">
            <span className="absolute inset-0" aria-hidden="true" />
            {property.title}
          </Link>
        </h3>

        {/* Specs Row with whitespace and elegant spacing */}
        <div className="flex gap-5 mb-5 text-[11px] text-secondary-text border-t border-border-gray/30 pt-4 font-sans font-medium">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1.5">
              <Bed size={14} className="stroke-[1.5] text-black/70" />
              <span>{property.bedrooms} {property.bedrooms === 1 ? 'Hab' : 'Habs'}</span>
            </span>
          )}
          {property.bathrooms > 0 && (
            <span className="flex items-center gap-1.5">
              <Bath size={14} className="stroke-[1.5] text-black/70" />
              <span>{property.bathrooms} {property.bathrooms === 1 ? 'Baño' : 'Baños'}</span>
            </span>
          )}
          <span className="flex items-center gap-1.5 ml-auto">
            <Maximize2 size={14} className="stroke-[1.5] text-black/70" />
            <span>{property.area} m²</span>
          </span>
        </div>

        {/* Pricing & CTA - Elegant separation */}
        <div className="mt-auto pt-4 border-t border-border-gray/40 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-secondary-text font-bold mb-0.5">Precio</span>
            <span className="font-serif text-2xl font-bold text-black leading-none">
              {formatPrice(property.price, property.slug)}
            </span>
            {property.status === 'Rent' && (
              <span className="text-[9px] uppercase tracking-widest text-secondary-text mt-1">
                por mes
              </span>
            )}
          </div>
          
          {/* Elegant View Details CTA Button */}
          <div className="w-10 h-10 rounded-full border border-border-gray group-hover:bg-black group-hover:border-black group-hover:text-white transition-all duration-300 flex items-center justify-center shrink-0">
            <ArrowUpRight size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </div>
        </div>

      </div>
    </motion.div>
  );
};
