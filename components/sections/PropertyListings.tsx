'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { properties } from '@/data/properties';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { stagger } from '@/lib/animations';

type FilterType = 'all' | 'Villa' | 'Apartment' | 'House' | 'Land' | 'Commercial';
type PriceFilter = 'all' | 'under-250k' | '250k-500k' | 'over-500k';

export const PropertyListings: React.FC = () => {
  // 1. Top Search Bar Filter States
  const [activeTab, setActiveTab] = useState<string>('Comprar');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('Sale'); // sale by default

  // Shared Filter States (linked to both top dropdowns and bottom toggles)
  const [selectedType, setSelectedType] = useState<FilterType>('all');
  const [selectedPrice, setSelectedPrice] = useState<PriceFilter>('all');

  // Active Dropdown state for top search bar
  const [activeDropdown, setActiveDropdown] = useState<'location' | 'type' | 'price' | null>(null);

  // Clear all filters handler
  const handleClearFilters = () => {
    setActiveTab('Comprar');
    setSelectedStatus('Sale');
    setSelectedLocation('');
    setSelectedType('all');
    setSelectedPrice('all');
    setActiveDropdown(null);
  };

  // Filter properties logic
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // 1. Buy / Rent Status Filter (Tab status)
      if (selectedStatus && prop.status !== selectedStatus) {
        return false;
      }

      // 2. Location (City) Filter
      if (selectedLocation && prop.city !== selectedLocation) {
        return false;
      }

      // 3. Type Filter
      if (selectedType !== 'all' && prop.type !== selectedType) {
        return false;
      }
      
      // 4. Price Filter
      if (selectedPrice === 'under-250k' && prop.price >= 250000) return false;
      if (selectedPrice === '250k-500k' && (prop.price < 250000 || prop.price > 500000)) return false;
      if (selectedPrice === 'over-500k' && prop.price <= 500000) return false;

      return true;
    });
  }, [selectedStatus, selectedLocation, selectedType, selectedPrice]);

  return (
    <section className="bg-white py-20 px-6 md:px-12 lg:px-24 w-full">
      <div className="max-w-7xl mx-auto font-sans relative">
        
        {/* Dropdown Backdrop to close click-outwards */}
        {activeDropdown && (
          <div 
            className="fixed inset-0 z-30 cursor-default" 
            onClick={() => setActiveDropdown(null)} 
          />
        )}

        {/* ========================================================
            PARTE SUPERIOR — BARRA DE BÚSQUEDA CON TABS
           ======================================================== */}
        <div className="bg-white border border-border-gray/70 rounded-[32px] shadow-lg p-6 mb-16 relative">
          
          {/* Tabs Pill row */}
          <div className="flex flex-wrap gap-2 mb-6 bg-gray-100/60 p-1.5 rounded-2xl max-w-full sm:w-max">
            {['Comprar', 'Alquilar', 'Nuevos desarrollos', 'Propiedades comerciales'].map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab);
                    if (tab === 'Alquilar') {
                      setSelectedStatus('Rent');
                    } else if (tab === 'Comprar') {
                      setSelectedStatus('Sale');
                    } else {
                      setSelectedStatus(''); // show all
                    }
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-black border border-border-gray shadow-sm'
                      : 'text-secondary-text hover:text-black'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Dropdowns row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 flex-grow">
              
              {/* Dropdown 1: All countries / locations */}
              <div className="relative z-40">
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'location' ? null : 'location')}
                  className="w-full flex items-center justify-between bg-white border border-border-gray/80 rounded-xl px-4 py-3 text-xs font-semibold text-black cursor-pointer hover:bg-hover-gray transition-colors"
                >
                  <span>{selectedLocation || 'Todas las ubicaciones'}</span>
                  <ChevronDown size={14} className="text-secondary-text" />
                </button>
                {activeDropdown === 'location' && (
                  <div className="absolute top-[110%] left-0 w-full z-50 bg-white border border-border-gray/70 shadow-xl rounded-xl p-2 flex flex-col gap-1 max-h-48 overflow-y-auto">
                    {['', 'San Juan del Sur', 'Managua', 'Granada', 'León', 'Tola'].map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => {
                          setSelectedLocation(loc);
                          setActiveDropdown(null);
                        }}
                        className="text-left w-full px-3 py-2 text-xs rounded-lg hover:bg-hover-gray text-black font-semibold"
                      >
                        {loc || 'Todas las ubicaciones'}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Dropdown 2: New property (Type) */}
              <div className="relative z-40">
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'type' ? null : 'type')}
                  className="w-full flex items-center justify-between bg-white border border-border-gray/80 rounded-xl px-4 py-3 text-xs font-semibold text-black cursor-pointer hover:bg-hover-gray transition-colors"
                >
                  <span>
                    {selectedType === 'all' 
                      ? 'Tipo de propiedad' 
                      : selectedType === 'Apartment' 
                        ? 'Departamento' 
                        : selectedType === 'House' 
                          ? 'Casa' 
                          : selectedType === 'Land' 
                            ? 'Terreno' 
                            : selectedType === 'Commercial' 
                              ? 'Comercial' 
                              : selectedType}
                  </span>
                  <ChevronDown size={14} className="text-secondary-text" />
                </button>
                {activeDropdown === 'type' && (
                  <div className="absolute top-[110%] left-0 w-full z-50 bg-white border border-border-gray/70 shadow-xl rounded-xl p-2 flex flex-col gap-1">
                    {['all', 'Villa', 'Apartment', 'House', 'Land', 'Commercial'].map((t) => {
                      const typeLabels: Record<string, string> = {
                        all: 'Tipo de propiedad',
                        Villa: 'Villa',
                        Apartment: 'Departamento',
                        House: 'Casa',
                        Land: 'Terreno',
                        Commercial: 'Comercial'
                      };
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setSelectedType(t as FilterType);
                            setActiveDropdown(null);
                          }}
                          className="text-left w-full px-3 py-2 text-xs rounded-lg hover:bg-hover-gray text-black font-semibold"
                        >
                          {typeLabels[t] || t}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Dropdown 3: Budget range */}
              <div className="relative z-40">
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'price' ? null : 'price')}
                  className="w-full flex items-center justify-between bg-white border border-border-gray/80 rounded-xl px-4 py-3 text-xs font-semibold text-black cursor-pointer hover:bg-hover-gray transition-colors"
                >
                  <span>
                    {selectedPrice === 'all' ? 'Precio' : 
                     selectedPrice === 'under-250k' ? 'Menos de $250K' : 
                     selectedPrice === '250k-500k' ? '$250K – $500K' : 'Más de $500K'}
                  </span>
                  <ChevronDown size={14} className="text-secondary-text" />
                </button>
                {activeDropdown === 'price' && (
                  <div className="absolute top-[110%] left-0 w-full z-50 bg-white border border-border-gray/70 shadow-xl rounded-xl p-2 flex flex-col gap-1">
                    {[
                      { id: 'all', label: 'Precio' },
                      { id: 'under-250k', label: 'Menos de $250K' },
                      { id: '250k-500k', label: '$250K – $500K' },
                      { id: 'over-500k', label: 'Más de $500K' }
                    ].map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setSelectedPrice(p.id as PriceFilter);
                          setActiveDropdown(null);
                        }}
                        className="text-left w-full px-3 py-2 text-xs rounded-lg hover:bg-hover-gray text-black font-semibold"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Action buttons */}
            <div className="w-full lg:w-auto flex items-center justify-end shrink-0">
              <button
                type="button"
                className="w-full lg:w-auto bg-black text-white hover:bg-black/90 py-3.5 px-6 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer focus:outline-none"
              >
                Mostrar propiedades
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================
            PARTE INFERIOR — FILTROS PILL TIPO TOGGLE & RESULTS
           ======================================================== */}
        
        {/* Header Title block */}
        <div className="flex flex-col mb-12 text-left">
          <span className="text-[10px] uppercase tracking-[0.2em] text-secondary-text block mb-2 font-bold font-sans">
            ÚLTIMAS ADICIONES
          </span>
          <h2 className="font-serif text-responsive-h2 font-bold text-black tracking-wide leading-none">
            Nuevas Propiedades
          </h2>
        </div>

        {/* Listings Display Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProperties.length > 0 ? (
            <motion.div
              layout
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProperties.map((prop, idx) => (
                <motion.div
                  key={prop.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <PropertyCard property={prop} index={idx} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-24 text-center border border-dashed border-border-gray rounded-[32px]"
            >
              <p className="text-secondary-text text-sm font-sans mb-4">
                No se encontraron propiedades que coincidan con los filtros seleccionados.
              </p>
              <button
                onClick={handleClearFilters}
                className="text-black font-bold text-xs tracking-widest uppercase underline focus:outline-none cursor-pointer hover:opacity-70"
              >
                Restablecer filtros
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default PropertyListings;
