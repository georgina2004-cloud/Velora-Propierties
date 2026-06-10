'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';

interface SearchBarProps {
  onSearch?: (filters: {
    location: string;
    type: string;
    budget: string;
  }) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, className = '' }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initialize filters with URL params or empty strings
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [budget, setBudget] = useState(searchParams.get('budget') || '');

  // Custom dropdown active state
  const [activeDropdown, setActiveDropdown] = useState<'location' | 'type' | 'budget' | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const filters = { location, type, budget };

    if (onSearch) {
      onSearch(filters);
    } else {
      const params = new URLSearchParams();
      if (location) params.set('location', location);
      if (type) params.set('type', type);
      if (budget) params.set('budget', budget);

      router.push(`/properties?${params.toString()}`);
    }
  };

  return (
    <form
      onSubmit={handleSearchSubmit}
      className={`relative bg-white border border-border-gray/50 p-4 rounded-[32px] shadow-2xl w-full max-w-4xl mx-auto flex flex-col lg:flex-row gap-4 items-center font-sans ${className}`}
    >
      {/* Dropdown Backdrop Click-Outside handler */}
      {activeDropdown && (
        <div 
          className="fixed inset-0 z-20 cursor-default" 
          onClick={() => setActiveDropdown(null)} 
        />
      )}

      {/* 1. Location Pill */}
      <div className="relative flex-1 w-full z-30">
        <div 
          onClick={() => setActiveDropdown(activeDropdown === 'location' ? null : 'location')}
          className="w-full flex items-center gap-3 border border-border-gray rounded-full px-5 py-3 bg-white cursor-pointer hover:bg-hover-gray transition-colors select-none"
        >
          <MapPin size={16} className="text-secondary-text shrink-0 stroke-[1.5]" />
          <div className="flex flex-col flex-1 text-left min-w-0">
            <span className="text-[9px] uppercase tracking-widest text-secondary-text font-bold">Ubicación</span>
            <span className="text-xs font-semibold text-black truncate">
              {location ? `${location}, Nicaragua` : 'Todas las ubicaciones'}
            </span>
          </div>
        </div>

        {activeDropdown === 'location' && (
          <div className="absolute top-[110%] left-0 right-0 md:right-auto bg-white border border-border-gray/80 shadow-2xl rounded-2xl p-4 flex flex-row flex-wrap gap-2 w-full md:w-auto md:min-w-[450px]">
            {['', 'San Juan del Sur', 'Managua', 'Granada', 'León', 'Tola'].map((loc) => {
              const label = loc ? `${loc}, Nicaragua` : 'Todas las ubicaciones';
              const isSelected = location === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setLocation(loc);
                    setActiveDropdown(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer select-none ${
                    isSelected 
                      ? 'bg-black text-white border-black' 
                      : 'bg-white text-black border-border-gray hover:bg-black hover:text-white hover:border-black'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Property Type Pill */}
      <div className="relative flex-1 w-full z-30">
        <div 
          onClick={() => setActiveDropdown(activeDropdown === 'type' ? null : 'type')}
          className="w-full flex items-center gap-3 border border-border-gray rounded-full px-5 py-3 bg-white cursor-pointer hover:bg-hover-gray transition-colors select-none"
        >
          <Home size={16} className="text-secondary-text shrink-0 stroke-[1.5]" />
          <div className="flex flex-col flex-1 text-left min-w-0">
            <span className="text-[9px] uppercase tracking-widest text-secondary-text font-bold">Tipo de propiedad</span>
            <span className="text-xs font-semibold text-black truncate">
              {type ? (type === 'Apartment' ? 'Departamento' : type === 'House' ? 'Casa' : type === 'Land' ? 'Terreno' : type === 'Commercial' ? 'Comercial' : type === 'Rental' ? 'Alquiler' : type) : 'Todos los tipos'}
            </span>
          </div>
        </div>

        {activeDropdown === 'type' && (
          <div className="absolute top-[110%] left-0 right-0 md:right-auto bg-white border border-border-gray/80 shadow-2xl rounded-2xl p-4 flex flex-row flex-wrap gap-2 w-full md:w-auto md:min-w-[450px]">
            {['', 'Villa', 'Apartment', 'House', 'Land', 'Commercial', 'Rental'].map((t) => {
              const typeLabels: Record<string, string> = {
                '': 'Todos los tipos',
                'Villa': 'Villa',
                'Apartment': 'Departamento',
                'House': 'Casa',
                'Land': 'Terreno',
                'Commercial': 'Comercial',
                'Rental': 'Alquiler'
              };
              const label = typeLabels[t] || t;
              const isSelected = type === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setType(t);
                    setActiveDropdown(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer select-none ${
                    isSelected 
                      ? 'bg-black text-white border-black' 
                      : 'bg-white text-black border-border-gray hover:bg-black hover:text-white hover:border-black'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Budget Pill */}
      <div className="relative flex-1 w-full z-30">
        <div 
          onClick={() => setActiveDropdown(activeDropdown === 'budget' ? null : 'budget')}
          className="w-full flex items-center gap-3 border border-border-gray rounded-full px-5 py-3 bg-white cursor-pointer hover:bg-hover-gray transition-colors select-none"
        >
          <DollarSign size={16} className="text-secondary-text shrink-0 stroke-[1.5]" />
          <div className="flex flex-col flex-1 text-left min-w-0">
            <span className="text-[9px] uppercase tracking-widest text-secondary-text font-bold">Presupuesto máx.</span>
            <span className="text-xs font-semibold text-black truncate">
              {budget ? (parseInt(budget) >= 1000000 ? `$${(parseInt(budget) / 1000000).toFixed(1)}M` : `$${(parseInt(budget) / 1000).toFixed(0)}K`) : 'Cualquier precio'}
            </span>
          </div>
        </div>

        {activeDropdown === 'budget' && (
          <div className="absolute top-[110%] left-0 right-0 md:right-auto bg-white border border-border-gray/80 shadow-2xl rounded-2xl p-4 flex flex-row flex-wrap gap-2 w-full md:w-auto md:min-w-[320px]">
            {[
              { value: '', label: 'Cualquier precio' },
              { value: '200000', label: '$200K' },
              { value: '300000', label: '$300K' },
              { value: '600000', label: '$600K' },
              { value: '1000000', label: '$1.0M' }
            ].map((item) => {
              const isSelected = budget === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => {
                    setBudget(item.value);
                    setActiveDropdown(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer select-none ${
                    isSelected 
                      ? 'bg-black text-white border-black' 
                      : 'bg-white text-black border-border-gray hover:bg-black hover:text-white hover:border-black'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Search Action Pill */}
      <button
        type="submit"
        className="w-full lg:w-auto bg-black text-white py-4 px-8 rounded-full hover:bg-black/85 transition-colors flex items-center justify-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest cursor-pointer focus:outline-none shrink-0"
      >
        <Search size={14} />
        <span>Buscar</span>
      </button>
    </form>
  );
};
