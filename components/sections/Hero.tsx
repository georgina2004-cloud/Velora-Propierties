'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeIn, fadeUp, stagger } from '@/lib/animations';

interface HeroProps {
  onContactClick?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt="Hero Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark overlay gradient for readable text */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/50 z-10" />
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
            Rommel Gutiérrez — Propiedades Exclusivas
          </motion.span>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="font-serif text-responsive-hero-title font-bold tracking-tight text-white leading-[1.05] max-w-5xl text-balance"
          >
            Encuentra tu lugar perfecto para llamar hogar
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="font-sans text-white/90 text-responsive-hero-desc max-w-2xl font-light leading-relaxed text-balance"
          >
            Una colección curada de residencias extraordinarias y terrenos únicos en las ubicaciones más codiciadas de Nicaragua.
          </motion.p>
        </motion.div>
      </div>

      {/* Decorative indicator at bottom */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/60 font-sans text-[9px] uppercase tracking-[0.2em]">Deslizar</span>
        <div className="w-[1px] h-8 bg-white/40" />
      </div>
    </section>
  );
};

export default Hero;
