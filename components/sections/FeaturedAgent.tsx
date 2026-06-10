'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { featuredAgent } from '@/data/agents';
import { Button } from '@/components/ui/Button';
import { fadeUp, scaleIn, stagger } from '@/lib/animations';
import { Shield, Phone, Mail, Globe } from 'lucide-react';

interface FeaturedAgentProps {
  onContactClick?: () => void;
}

export const FeaturedAgent: React.FC<FeaturedAgentProps> = ({ onContactClick }) => {
  return (
    <section id="agente" className="bg-white py-28 px-6 md:px-12 lg:px-24 border-t border-border-gray/50 w-full overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center"
        >
          {/* Left Column: Photo with premium luxury realtor background framing */}
          <motion.div
            variants={scaleIn}
            className="lg:col-span-5 relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none bg-gradient-to-tr from-gray-100 to-gray-50/50 overflow-hidden border border-border-gray/60 shadow-lg rounded-[32px] flex items-end justify-center group"
          >
            {/* Ambient background blur circle behind the transparent portrait */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-white/60 filter blur-3xl opacity-80 group-hover:scale-105 transition-transform duration-700" />
            
            <div className="relative w-full h-[95%]">
              <Image
                src={featuredAgent.photo}
                alt={featuredAgent.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain object-bottom transform group-hover:scale-102 transition-transform duration-700 ease-out z-10"
              />
            </div>
            {/* Soft border indicator at bottom */}
            <div className="absolute bottom-6 left-6 right-6 border border-black/5 bg-white/70 backdrop-blur-md px-4 py-2.5 rounded-2xl flex items-center gap-2.5 z-20 shadow-sm">
              <Shield size={14} className="text-black/60 shrink-0" />
              <span className="text-[10px] uppercase tracking-wider font-bold text-black/70">
                Licencia: 0102-2025-A-9
              </span>
            </div>
          </motion.div>

          {/* Right Column: Info */}
          <motion.div variants={fadeUp} className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary-text block mb-3 font-bold font-sans">
              Asesor Inmobiliario
            </span>
            
            <h2 className="font-serif text-responsive-h2 font-bold text-black tracking-wide leading-tight mb-2">
              {featuredAgent.name}
            </h2>
            
            <span className="text-sm font-semibold tracking-wider uppercase text-black/50 mb-6 block font-sans">
              Bienes Raíces de Lujo en Nicaragua
            </span>
            
            <p className="text-secondary-text text-sm leading-relaxed mb-8 max-w-xl font-light">
              {featuredAgent.bio}
            </p>

            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 border-y border-border-gray/30 py-6 max-w-xl">
              <a
                href={`tel:${featuredAgent.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3.5 group hover:text-black transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-hover-gray flex items-center justify-center border border-border-gray/50 group-hover:border-black transition-colors shrink-0">
                  <Phone size={13} className="text-black/75 stroke-[2]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[8px] uppercase tracking-wider text-secondary-text font-bold">Llamar</span>
                  <span className="text-xs font-semibold text-black">{featuredAgent.phone}</span>
                </div>
              </a>

              <a
                href={`mailto:${featuredAgent.email}`}
                className="flex items-center gap-3.5 group hover:text-black transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-hover-gray flex items-center justify-center border border-border-gray/50 group-hover:border-black transition-colors shrink-0">
                  <Mail size={13} className="text-black/75 stroke-[2]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[8px] uppercase tracking-wider text-secondary-text font-bold">Correo</span>
                  <span className="text-xs font-semibold text-black truncate max-w-[220px]">{featuredAgent.email}</span>
                </div>
              </a>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button 
                variant="primary" 
                onClick={onContactClick} 
                className="text-xs uppercase tracking-widest py-3.5 px-8 font-semibold cursor-pointer rounded-full"
              >
                Agendar una consulta con Rommel
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-xl">
              <div>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-secondary-text font-sans block mb-1 font-bold">
                  Propiedades Vendidas
                </span>
                <span className="font-serif text-3xl font-bold text-black">
                  {featuredAgent.propertiesSold} +
                </span>
              </div>
              <div>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-secondary-text font-sans block mb-1 font-bold">
                  Años de Experiencia
                </span>
                <span className="font-serif text-3xl font-bold text-black">
                  {featuredAgent.yearsExperience}
                </span>
              </div>
              <div>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-secondary-text font-sans block mb-1 font-bold">
                  Satisfacción
                </span>
                <span className="font-serif text-3xl font-bold text-black">
                  {featuredAgent.clientSatisfaction}%
                </span>
              </div>
            </div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedAgent;
