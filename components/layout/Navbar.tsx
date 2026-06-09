'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Scroll detection to adjust styles if needed
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
    setDropdownOpen(false);
  };

  const propertyTypes = [
    { name: 'Houses', href: '/properties?type=House' },
    { name: 'Apartments', href: '/properties?type=Apartment' },
    { name: 'Villas', href: '/properties?type=Villa' },
    { name: 'Lands', href: '/properties?type=Land' },
    { name: 'Commercial', href: '/properties?type=Commercial' },
    { name: 'Rentals', href: '/properties?status=Rent' },
  ];

  return (
    <header className="fixed top-6 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
      {/* Pill shape navbar */}
      <nav
        className={`w-full bg-white/90 backdrop-blur-md border border-border-gray/80 rounded-full px-6 py-3.5 flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'shadow-md py-3' : 'shadow-sm'
        }`}
      >
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none" onClick={closeMenu}>
          <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white font-serif text-sm font-semibold group-hover:scale-95 transition-transform duration-300">
            V
          </div>
          <span className="font-serif text-lg md:text-xl font-bold tracking-wider text-black">
            Velora Properties
          </span>
        </Link>

        {/* Center: Menu Items (Desktop) */}
        <div className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-black">
          <Link
            href="/"
            className={`hover:opacity-70 transition-opacity ${pathname === '/' ? 'underline underline-offset-4 decoration-1' : ''}`}
          >
            Home
          </Link>

          {/* Properties Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              className={`flex items-center gap-1.5 hover:opacity-70 transition-opacity focus:outline-none cursor-pointer py-1 ${
                pathname.startsWith('/properties') ? 'underline underline-offset-4 decoration-1' : ''
              }`}
            >
              <span>Properties</span>
              <ChevronDown size={14} className={`transform transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white border border-border-gray shadow-lg p-2 rounded-xl transition-all duration-300 flex flex-col gap-1 ${
                dropdownOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2'
              }`}
            >
              {propertyTypes.map((type) => (
                <Link
                  key={type.name}
                  href={type.href}
                  className="px-4 py-2 hover:bg-hover-gray rounded-lg transition-colors text-xs tracking-wider uppercase"
                  onClick={closeMenu}
                >
                  {type.name}
                </Link>
              ))}
              <div className="border-t border-border-gray/50 my-1" />
              <Link
                href="/properties"
                className="px-4 py-2 text-center text-xs tracking-wider uppercase font-semibold text-black hover:bg-hover-gray rounded-lg transition-colors"
                onClick={closeMenu}
              >
                View All
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Contact Button (Desktop) */}
        <div className="hidden md:block">
          <Button variant="primary" href="#contacto" className="text-xs uppercase tracking-widest px-6 py-2.5">
            Contact Us
          </Button>
        </div>

        {/* Hamburger Menu Toggle (Mobile) */}
        <button
          className="md:hidden text-black focus:outline-none cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-x-4 top-24 bg-white border border-border-gray shadow-2xl rounded-2xl p-6 transition-all duration-300 md:hidden flex flex-col gap-6 z-40 ${
          isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-4 font-sans text-base font-semibold text-black">
          <Link
            href="/"
            className={`py-2 border-b border-border-gray/50 ${pathname === '/' ? 'text-black pl-2 border-l-2 border-l-black' : ''}`}
            onClick={closeMenu}
          >
            Home
          </Link>
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-secondary-text font-bold">
              Properties
            </span>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {propertyTypes.map((type) => (
                <Link
                  key={type.name}
                  href={type.href}
                  className="py-1.5 px-3 bg-hover-gray text-xs tracking-wider uppercase rounded-md text-black hover:bg-black/5"
                  onClick={closeMenu}
                >
                  {type.name}
                </Link>
              ))}
            </div>
            <Link
              href="/properties"
              className="py-2 mt-2 text-center text-xs tracking-widest uppercase bg-black text-white rounded-lg hover:bg-black/80"
              onClick={closeMenu}
            >
              View All Properties
            </Link>
          </div>
        </div>

        <Button variant="outline" href="#contacto" className="w-full text-xs uppercase tracking-widest py-3 mt-2" onClick={closeMenu}>
          Contact Us
        </Button>
      </div>
    </header>
  );
};
