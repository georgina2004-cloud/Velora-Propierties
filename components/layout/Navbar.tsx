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

  const realProperties = [
    { name: 'Casa en Acrópolis', href: '/properties/casa-en-acropolis-managua' },
    { name: 'Plaza Las Praderas', href: '/properties/plaza-las-praderas' },
    { name: 'Casa en Masachapa', href: '/properties/casa-en-masachapa' },
    { name: 'Casa Reparto San Juan', href: '/properties/casa-reparto-san-juan' },
    { name: 'Casa Carretera Sur', href: '/properties/casa-carretera-sur' },
    { name: 'Casa Colegio Americano', href: '/properties/casa-colegio-americano' },
    { name: 'Casa Arquitectónica Familiar', href: '/properties/casa-arquitectonica-familiar' },
    { name: 'Casa en Santo Domingo', href: '/properties/casa-en-santo-domingo' },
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
          <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white font-sans text-xs font-black group-hover:scale-95 transition-transform duration-300 tracking-tighter shrink-0">
            RG
          </div>
          <div className="flex flex-col items-start leading-[1.1]">
            <span className="font-sans text-sm md:text-base font-extrabold tracking-tight text-black">
              Rommel Gutiérrez
            </span>
            <span className="text-[8px] uppercase tracking-[0.2em] text-secondary-text font-bold">
              Asesor Inmobiliario
            </span>
          </div>
        </Link>

        {/* Center: Menu Items (Desktop) */}
        <div className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-black">
          <Link
            href="/"
            className={`hover:opacity-70 transition-opacity ${pathname === '/' ? 'underline underline-offset-4 decoration-1' : ''}`}
          >
            Inicio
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
              <span>Propiedades</span>
              <ChevronDown size={14} className={`transform transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white/95 backdrop-blur-md border border-border-gray shadow-xl p-2 rounded-2xl transition-all duration-300 flex flex-col gap-0.5 ${
                dropdownOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2'
              }`}
            >
              {realProperties.map((prop) => (
                <Link
                  key={prop.name}
                  href={prop.href}
                  className="px-4 py-2.5 hover:bg-hover-gray rounded-xl transition-all text-[11px] tracking-wider uppercase font-semibold text-black hover:pl-5 duration-200"
                  onClick={closeMenu}
                >
                  {prop.name}
                </Link>
              ))}
              <div className="border-t border-border-gray/50 my-1" />
              <Link
                href="/properties"
                className="px-4 py-2 text-center text-xs tracking-wider uppercase font-semibold text-black hover:bg-hover-gray rounded-lg transition-colors"
                onClick={closeMenu}
              >
                Ver todas
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Contact Button (Desktop) */}
        <div className="hidden md:block">
          <Button variant="primary" href="#contacto" className="text-xs uppercase tracking-widest px-6 py-2.5">
            Contacto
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
        className={`fixed inset-x-4 top-24 bg-white/95 backdrop-blur-md border border-border-gray shadow-2xl rounded-2xl p-6 transition-all duration-300 md:hidden flex flex-col gap-6 z-40 max-h-[75vh] overflow-y-auto ${
          isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-4 font-sans text-base font-semibold text-black">
          <Link
            href="/"
            className={`py-2 border-b border-border-gray/50 ${pathname === '/' ? 'text-black pl-2 border-l-2 border-l-black' : ''}`}
            onClick={closeMenu}
          >
            Inicio
          </Link>
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-secondary-text font-bold">
              Propiedades
            </span>
            <div className="flex flex-col gap-1.5 mt-1">
              {realProperties.map((prop) => (
                <Link
                  key={prop.name}
                  href={prop.href}
                  className="py-2.5 px-4 bg-hover-gray text-[11px] tracking-wider uppercase rounded-xl text-black hover:bg-black/5"
                  onClick={closeMenu}
                >
                  {prop.name}
                </Link>
              ))}
            </div>
            <Link
              href="/properties"
              className="py-2.5 mt-2 text-center text-xs tracking-widest uppercase bg-black text-white rounded-xl hover:bg-black/80"
              onClick={closeMenu}
            >
              Ver todas las propiedades
            </Link>
          </div>
        </div>

        <Button variant="outline" href="#contacto" className="w-full text-xs uppercase tracking-widest py-3 mt-2" onClick={closeMenu}>
          Contacto
        </Button>
      </div>
    </header>
  );
};
