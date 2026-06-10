'use client';

import React from 'react';
import Image from 'next/image';
import { Phone, Mail, Award, Calendar, BarChart } from 'lucide-react';
import { Agent } from '@/types';

interface AgentCardProps {
  agent: Agent;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  return (
    <div className="bg-white border border-border-gray p-8 rounded-[32px] flex flex-col md:flex-row gap-8 items-center md:items-start hover:shadow-lg transition-all duration-300">
      {/* Agent Photo */}
      <div className="relative w-48 h-48 md:w-56 md:h-56 shrink-0 overflow-hidden bg-gray-100 rounded-[24px] border border-border-gray">
        <Image
          src={agent.photo}
          alt={agent.name}
          fill
          sizes="(max-width: 768px) 192px, 224px"
          className="object-cover object-center"
        />
      </div>

      {/* Agent Info */}
      <div className="flex-grow flex flex-col">
        {/* Header */}
        <div className="text-center md:text-left mb-4">
          <span className="text-[10px] uppercase tracking-widest text-secondary-text block mb-1 font-semibold">
            Asesor Destacado
          </span>
          <h3 className="font-serif text-3xl font-bold text-black tracking-wide">
            {agent.name}
          </h3>
        </div>

        {/* Bio */}
        <p className="text-secondary-text text-sm font-sans leading-relaxed mb-6 text-center md:text-left">
          {agent.bio}
        </p>

        {/* Specialties */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start">
          {agent.specialties.map((spec) => (
            <span
              key={spec}
              className="text-[10px] uppercase tracking-wider text-black border border-black/10 bg-hover-gray px-3 py-1 rounded-full font-sans font-medium"
            >
              {spec}
            </span>
          ))}
        </div>

        {/* Contact info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-border-gray pt-6 mb-6">
          <a
            href={`tel:${agent.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-3 text-xs text-black hover:opacity-70 transition-opacity font-sans"
          >
            <Phone size={14} className="stroke-[1.5] text-secondary-text" />
            <span>{agent.phone}</span>
          </a>
          <a
            href={`mailto:${agent.email}`}
            className="flex items-center gap-3 text-xs text-black hover:opacity-70 transition-opacity font-sans"
          >
            <Mail size={14} className="stroke-[1.5] text-secondary-text" />
            <span>{agent.email}</span>
          </a>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 border-t border-border-gray/50 pt-6">
          <div className="text-center md:text-left">
            <span className="flex items-center justify-center md:justify-start gap-1.5 text-[10px] uppercase tracking-wider text-secondary-text mb-1">
              <Calendar size={12} className="stroke-[1.5]" /> Exp.
            </span>
            <span className="font-serif text-xl font-bold text-black">
              {agent.yearsExperience} Años
            </span>
          </div>

          <div className="text-center md:text-left">
            <span className="flex items-center justify-center md:justify-start gap-1.5 text-[10px] uppercase tracking-wider text-secondary-text mb-1">
              <BarChart size={12} className="stroke-[1.5]" /> Ventas
            </span>
            <span className="font-serif text-xl font-bold text-black">
              {agent.propertiesSold} +
            </span>
          </div>

          <div className="text-center md:text-left">
            <span className="flex items-center justify-center md:justify-start gap-1.5 text-[10px] uppercase tracking-wider text-secondary-text mb-1">
              <Award size={12} className="stroke-[1.5]" /> Sat.
            </span>
            <span className="font-serif text-xl font-bold text-black">
              {agent.clientSatisfaction}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
