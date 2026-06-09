'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bed, Bath, Maximize2, MapPin } from 'lucide-react';
import { Property } from '@/types';
import { fadeUp } from '@/lib/animations';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, index = 0 }) => {
  // Format price as Currency (USD) with English notation
  const formatPrice = (value: number) => {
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
      className="group relative bg-white border border-border-gray p-4 rounded-[32px] hover:shadow-xl transition-all duration-500 flex flex-col h-full"
    >
      {/* Property Badge (Sale/Rent) */}
      <span className="absolute top-8 left-8 z-10 bg-black text-white text-[9px] uppercase tracking-widest px-3 py-1 font-sans rounded-full">
        {property.status === 'Sale' ? 'For Sale' : 'For Rent'}
      </span>

      {/* Image Wrap */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 rounded-[24px]">
        <Image
          src={property.coverImage}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Subtle Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Details Container */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Type & City */}
        <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-secondary-text mb-2 font-sans font-semibold">
          <span>{property.type}</span>
          <span className="flex items-center gap-1">
            <MapPin size={10} />
            {property.city}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-lg font-bold text-black group-hover:opacity-75 transition-opacity mb-4 leading-snug tracking-tight">
          <Link href={`/properties/${property.slug}`} className="focus:outline-none">
            <span className="absolute inset-0" aria-hidden="true" />
            {property.title}
          </Link>
        </h3>

        {/* Specs Row */}
        {property.area > 0 && (
          <div className="flex gap-4 mb-4 text-[11px] text-secondary-text border-t border-border-gray/30 pt-3 font-sans">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1">
                <Bed size={13} className="stroke-[1.5]" />
                {property.bedrooms} {property.bedrooms === 1 ? 'bed' : 'beds'}
              </span>
            )}
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1">
                <Bath size={13} className="stroke-[1.5]" />
                {property.bathrooms} {property.bathrooms === 1 ? 'bath' : 'baths'}
              </span>
            )}
            <span className="flex items-center gap-1 ml-auto">
              <Maximize2 size={13} className="stroke-[1.5]" />
              {property.area} m²
            </span>
          </div>
        )}

        {/* Pricing & Link Arrow */}
        <div className="mt-auto pt-4 border-t border-border-gray flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold text-black leading-none">
              {formatPrice(property.price)}
            </span>
            {property.status === 'Rent' && (
              <span className="text-[9px] uppercase tracking-widest text-secondary-text mt-1">
                per month
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
