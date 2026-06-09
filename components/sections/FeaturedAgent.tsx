'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { featuredAgent } from '@/data/agents';
import { Button } from '@/components/ui/Button';
import { fadeUp, scaleIn, stagger } from '@/lib/animations';

interface FeaturedAgentProps {
  onContactClick?: () => void;
}

export const FeaturedAgent: React.FC<FeaturedAgentProps> = ({ onContactClick }) => {
  return (
    <section id="agente" className="bg-white py-24 px-6 md:px-12 lg:px-24 border-t border-border-gray/50 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >
          {/* Left Column: Photo */}
          <motion.div
            variants={scaleIn}
            className="lg:col-span-5 relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none bg-gray-100 overflow-hidden border border-border-gray shadow-md rounded-[32px]"
          >
            <Image
              src={featuredAgent.photo}
              alt={featuredAgent.name}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center transform hover:scale-102 transition-transform duration-700 ease-out"
            />
          </motion.div>

          {/* Right Column: Info */}
          <motion.div variants={fadeUp} className="lg:col-span-7 flex flex-col justify-center font-sans">
            <span className="text-[10px] uppercase tracking-widest text-secondary-text block mb-2 font-bold">
              Trusted Advisory
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-black tracking-wide leading-tight mb-6">
              Meet Your Trusted Real Estate Advisor
            </h2>
            <h3 className="font-serif text-2xl font-bold text-black mb-4">
              {featuredAgent.name}
            </h3>
            <p className="text-secondary-text text-sm font-sans leading-relaxed mb-8">
              {featuredAgent.bio}
            </p>

            {/* Specialties */}
            <div className="mb-8">
              <span className="text-[10px] uppercase tracking-widest text-black font-bold font-sans block mb-3">
                Specialties
              </span>
              <div className="flex flex-wrap gap-2">
                {featuredAgent.specialties.map((spec) => (
                  <span
                    key={spec}
                    className="text-[10px] uppercase tracking-wider text-black border border-black/15 bg-hover-gray px-4 py-1.5 rounded-full font-sans font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button 
                variant="primary" 
                onClick={onContactClick} 
                className="text-xs uppercase tracking-widest py-3 px-8 cursor-pointer"
              >
                Schedule Consultation
              </Button>
              <Button variant="outline" href="/properties" className="text-xs uppercase tracking-widest py-3 px-8">
                View Listings
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 border-t border-border-gray pt-8">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-secondary-text font-sans block mb-1">
                  Properties Sold
                </span>
                <span className="font-serif text-3xl font-bold text-black">
                  {featuredAgent.propertiesSold} +
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-secondary-text font-sans block mb-1">
                  Years Experience
                </span>
                <span className="font-serif text-3xl font-bold text-black">
                  {featuredAgent.yearsExperience}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-secondary-text font-sans block mb-1">
                  Client Satisfaction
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
