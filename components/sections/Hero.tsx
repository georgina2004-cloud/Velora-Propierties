'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeIn, fadeUp, stagger } from '@/lib/animations';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury Architecture"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/25 z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 py-32 flex flex-col items-center justify-center text-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Tagline */}
          <motion.span
            variants={fadeIn}
            className="text-white/80 font-sans text-xs tracking-[0.3em] uppercase"
          >
            Velora Properties — Exclusive Living
          </motion.span>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.05] max-w-5xl text-balance"
          >
            Find Your Perfect Place To Call Home
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="font-sans text-white/90 text-base md:text-lg max-w-2xl font-light leading-relaxed text-balance"
          >
            A curated collection of extraordinary residences and unique land plots in Nicaragua's most coveted locations.
          </motion.p>
        </motion.div>
      </div>

      {/* Decorative indicator at bottom */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/60 font-sans text-[9px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-[1px] h-8 bg-white/40" />
      </div>
    </section>
  );
};
export default Hero;
