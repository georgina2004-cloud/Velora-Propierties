'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { fadeUp, scaleIn, stagger } from '@/lib/animations';

interface CTASectionProps {
  onContactClick?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onContactClick }) => {
  return (
    <section className="bg-white py-28 px-6 md:px-12 lg:px-24 border-t border-border-gray/50 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center"
        >
          {/* Left Column: Content */}
          <motion.div variants={fadeUp} className="lg:col-span-7 flex flex-col justify-center font-sans">
            <span className="text-[10px] uppercase tracking-widest text-secondary-text block mb-2 font-bold">
              DA EL SIGUIENTE PASO
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-wide leading-tight mb-6">
              Exclusividad a tu alcance.
            </h2>
            <p className="text-secondary-text text-sm font-sans leading-relaxed mb-8 max-w-lg font-medium">
              Ofrezco una experiencia inmobiliaria personalizada diseñada para ayudarte a descubrir tu próximo hogar, propiedad de inversión u oportunidad exclusiva en Nicaragua.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Button 
                variant="primary" 
                onClick={onContactClick} 
                className="text-xs uppercase tracking-widest py-3.5 px-8 font-semibold cursor-pointer"
              >
                Agendar una consulta con Rommel
              </Button>
              <Button variant="outline" href="/properties" className="text-xs uppercase tracking-widest py-3.5 px-8 font-semibold">
                Explorar Propiedades
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Overlapping Images */}
          <motion.div
            variants={scaleIn}
            className="lg:col-span-5 relative h-[450px] sm:h-[550px] w-full max-w-lg mx-auto lg:max-w-none"
          >
            {/* Image 1: Bottom Left */}
            <div className="absolute left-0 bottom-4 w-[70%] aspect-[4/3] overflow-hidden border border-border-gray shadow-md z-10 bg-gray-100 rounded-[32px]">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80"
                alt="Luxury Exterior"
                fill
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="object-cover transform hover:scale-102 transition-transform duration-700 ease-out"
              />
            </div>

            {/* Image 2: Top Right (Overlapping) */}
            <div className="absolute right-0 top-4 w-[65%] aspect-[3/4] overflow-hidden border border-border-gray shadow-lg z-20 bg-gray-100 rounded-[32px]">
              <Image
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80"
                alt="Modern Living Space"
                fill
                sizes="(max-width: 1024px) 45vw, 25vw"
                className="object-cover transform hover:scale-102 transition-transform duration-700 ease-out"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
