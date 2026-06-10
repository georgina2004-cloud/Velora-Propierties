import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Catálogo de Propiedades', href: '/properties' },
    { name: 'Sobre mí', href: '#agente' },
    { name: 'Ofertas Destacadas', href: '#ofertas' },
  ];

  const propertyLinks = [
    { name: 'Casa en Acrópolis', href: '/properties/casa-en-acropolis-managua' },
    { name: 'Plaza Las Praderas', href: '/properties/plaza-las-praderas' },
    { name: 'Casa en Masachapa', href: '/properties/casa-en-masachapa' },
    { name: 'Casa Reparto San Juan', href: '/properties/casa-reparto-san-juan' },
    { name: 'Casa Carretera Sur', href: '/properties/casa-carretera-sur' },
    { name: 'Casa Colegio Americano', href: '/properties/casa-colegio-americano' },
    { name: 'Casa Arquitectónica Familiar', href: '/properties/casa-arquitectonica-familiar' },
    { name: 'Casa en Santo Domingo', href: '/properties/casa-en-santo-domingo' },
  ];

  const companyLinks = [
    { name: 'About Us', href: '#' },
    { name: 'Concierge Service', href: '#' },
    { name: 'Editorial Blog', href: '#' },
    { name: 'Privacy Policy', href: '#' },
  ];

  return (
    <footer id="contacto" className="bg-white border-t border-border-gray pt-20 pb-12 px-6 md:px-12 lg:px-24 w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 font-sans">
        {/* Column 1: Brand & Bio */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white font-sans text-xs font-black tracking-tighter">
              RG
            </div>
            <span className="font-serif text-lg font-bold tracking-wider text-black">
              Rommel Gutiérrez
            </span>
          </div>
          <p className="text-secondary-text text-sm font-sans leading-relaxed max-w-sm font-medium">
            Propiedades exclusivas y asesoría de inversión inmobiliaria de primer nivel en Nicaragua. Curando experiencias de vida excepcionales en los destinos más codiciados.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 items-center">
            {/* Instagram */}
            <a href="#" className="text-secondary-text hover:text-black transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            {/* Twitter/X */}
            <a href="#" className="text-secondary-text hover:text-black transition-colors" aria-label="X (Twitter)">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="text-secondary-text hover:text-black transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zm15.11 13.02h-3.56v-5.6c0-1.34-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.7h-3.56V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div className="flex flex-col gap-6">
          <h4 className="font-serif text-sm font-semibold tracking-wider text-black uppercase">
            Navegación
          </h4>
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-secondary-text hover:text-black transition-colors text-sm font-sans">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Properties */}
        <div className="flex flex-col gap-6">
          <h4 className="font-serif text-sm font-semibold tracking-wider text-black uppercase">
            Propiedades
          </h4>
          <ul className="flex flex-col gap-3">
            {propertyLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-secondary-text hover:text-black transition-colors text-sm font-sans">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact & Office */}
        <div className="flex flex-col gap-6">
          <h4 className="font-serif text-sm font-semibold tracking-wider text-black uppercase">
            Contacto
          </h4>
          <ul className="flex flex-col gap-3 text-secondary-text text-sm font-sans leading-relaxed font-medium">
            <li>
              <span className="text-black font-semibold block mb-1">Oficina</span>
              Managua, Nicaragua
            </li>
            <li>
              <span className="text-black font-semibold block mb-1">Teléfono</span>
              +505 8855 4614
            </li>
            <li>
              <span className="text-black font-semibold block mb-1">Correo</span>
              rgutierrezvidanica@gmail.com
            </li>
            <li>
              <span className="text-black font-semibold block mb-1">Licencia</span>
              Licencia 0102-2025-A-9
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border-gray/50 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="text-secondary-text text-xs font-sans font-medium">
          © {currentYear} Rommel Gutiérrez. Todos los derechos reservados.
        </span>
        <div className="flex gap-6 text-xs text-secondary-text font-sans">
          <a href="#" className="hover:text-black transition-colors">Aviso Legal</a>
          <a href="#" className="hover:text-black transition-colors">Política de Privacidad</a>
          <a href="#" className="hover:text-black transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};
