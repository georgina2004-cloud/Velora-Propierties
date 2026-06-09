'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { properties } from '@/data/properties';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { SearchBar } from '@/components/ui/SearchBar';
import { stagger } from '@/lib/animations';

// Inner component that uses search params
const PropertiesCatalog: React.FC = () => {
  const searchParams = useSearchParams();

  // Search filter states
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [budget, setBudget] = useState(searchParams.get('budget') || '');
  const [status, setStatus] = useState(searchParams.get('status') || '');

  // Reset all filters
  const handleResetFilters = () => {
    setLocation('');
    setType('');
    setBudget('');
    setStatus('');
  };

  // Filter properties logic
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // Location
      if (location && prop.city.toLowerCase() !== location.toLowerCase()) {
        return false;
      }
      // Type
      if (type && prop.type !== type) {
        return false;
      }
      // Status
      if (status && prop.status !== status) {
        return false;
      }
      // Budget limit
      if (budget) {
        const maxBudget = parseInt(budget, 10);
        if (prop.price > maxBudget) {
          return false;
        }
      }
      return true;
    });
  }, [location, type, budget, status]);

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto font-sans">
      {/* Editorial Header */}
      <div className="mb-12 text-center md:text-left">
        <span className="text-[10px] uppercase tracking-[0.3em] text-secondary-text block mb-2 font-bold">
          Explore Catalog
        </span>
        <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-black mb-4">
          Available Properties
        </h1>
        <p className="text-secondary-text text-sm max-w-xl leading-relaxed">
          Browse through our curated selection of premier residences. Use the advanced filters to find your ideal space.
        </p>
      </div>

      {/* Embedded Search Filter Box */}
      <div className="mb-16">
        <SearchBar
          onSearch={(filters) => {
            setLocation(filters.location);
            setType(filters.type);
            setBudget(filters.budget);
          }}
          className="shadow-md"
        />
        {/* Status Pill Toggle (Sale / Rent) */}
        <div className="flex gap-3 justify-center mt-6">
          {[
            { id: '', label: 'Show All' },
            { id: 'Sale', label: 'For Sale' },
            { id: 'Rent', label: 'For Rent' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setStatus(item.id)}
              className={`px-6 py-2 rounded-full border transition-all text-xs tracking-wider uppercase cursor-pointer ${
                status === item.id
                  ? 'bg-black text-white border-black'
                  : 'bg-transparent text-secondary-text border-border-gray hover:border-black hover:text-black'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Display */}
      <AnimatePresence mode="popLayout">
        {filteredProperties.length > 0 ? (
          <motion.div
            layout
            variants={stagger}
            initial="hidden"
            animate="visible"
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
          <div className="py-24 text-center border border-dashed border-border-gray rounded-[32px]">
            <p className="text-secondary-text text-sm mb-4">
              No properties match the current search filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="text-black font-semibold text-xs tracking-widest uppercase underline focus:outline-none cursor-pointer hover:opacity-75"
            >
              View All Properties
            </button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Main Suspense Boundary wrapper for static compile security
export default function PropertiesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow bg-white min-h-screen">
        <Suspense
          fallback={
            <div className="pt-32 pb-24 px-6 text-center text-sm text-secondary-text font-sans h-screen flex items-center justify-center">
              Loading catalog...
            </div>
          }
        >
          <PropertiesCatalog />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
