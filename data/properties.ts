import { Property } from '@/types';
import rawPropertyImages from './propertyImages.json';

const propertyImages = rawPropertyImages as Record<string, string[]>;

const getImages = (id: string, fallbackCover: string) => {
  const images = propertyImages[id] || [];
  const coverImage = images.length > 0 ? images[0] : fallbackCover;
  return {
    coverImage,
    galleryImages: images.length > 0 ? images : [fallbackCover]
  };
};

export const properties: Property[] = [
  {
    id: 'prop-acropolis',
    title: 'Casa en Acrópolis',
    slug: 'casa-en-acropolis-managua',
    description: 'Ubicada en una de las zonas residenciales más exclusivas y seguras de Managua. Esta residencia moderna destaca por sus espacios luminosos, terraza techada y acabados de primera calidad, ideal para la vida familiar en un entorno tranquilo.',
    price: 200000,
    city: 'Managua',
    country: 'Nicaragua',
    bedrooms: 3,
    bathrooms: 2.5,
    area: 241, // 241.81 m²
    type: 'House',
    status: 'Sale',
    garage: true,
    yearBuilt: 2022,
    ...getImages('prop-acropolis', '/hero-house.png'),
    featured: true,
    amenities: ['Terraza techada', 'Parqueo para 2 vehículos', 'Piscina comunal', 'Casa club', 'Seguridad 24/7']
  },
  {
    id: 'prop-praderas',
    title: 'Plaza Las Praderas',
    slug: 'plaza-las-praderas',
    description: 'Módulos comerciales en zona premium con alta exposición y tráfico vehicular. Una inversión altamente rentable con contratos de arrendamiento activos y gran plusvalía. Espacios flexibles desde 64.09 m² hasta 170.60 m².',
    price: 2200, // $2,200 por m²
    city: 'Managua',
    country: 'Nicaragua',
    bedrooms: 0,
    bathrooms: 2,
    area: 64, // desde 64.09 m²
    type: 'Commercial',
    status: 'Sale',
    garage: true,
    yearBuilt: 2021,
    ...getImages('prop-praderas', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'),
    featured: true,
    amenities: ['Excelente exposición comercial', 'Zona premium', 'Alto tráfico', 'Contratos activos', 'Inversión rentable']
  },
  {
    id: 'prop-masachapa',
    title: 'Casa en Masachapa',
    slug: 'casa-en-masachapa',
    description: 'Impresionante mansión frente al mar en Masachapa. Con diseño tropical de lujo, amplias áreas sociales y dos espectaculares piscinas privadas, esta propiedad es ideal tanto para un retiro exclusivo como para alquiler vacacional de alto nivel.',
    price: 730000,
    city: 'Masachapa',
    country: 'Nicaragua',
    bedrooms: 7,
    bathrooms: 9,
    area: 450,
    type: 'Villa',
    status: 'Sale',
    garage: true,
    yearBuilt: 2020,
    ...getImages('prop-masachapa', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'),
    featured: true,
    amenities: ['Frente al mar', 'Diseño tropical', '2 piscinas', 'Amplias áreas sociales', 'Ideal para alquiler vacacional']
  },
  {
    id: 'prop-san-juan',
    title: 'Casa Reparto San Juan',
    slug: 'casa-reparto-san-juan',
    description: 'Excelente propiedad multiusos en una de las zonas comerciales y residenciales más dinámicas de Managua. Cuenta con amplios ambientes internos y estacionamiento para 3 vehículos, perfecta para oficinas corporativas o vivienda familiar.',
    price: 225000,
    city: 'Managua',
    country: 'Nicaragua',
    bedrooms: 4,
    bathrooms: 3,
    area: 295,
    type: 'House',
    status: 'Sale',
    garage: true,
    yearBuilt: 2018,
    ...getImages('prop-san-juan', 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80'),
    featured: false,
    amenities: ['Parqueo para 3 vehículos', 'Ideal para vivienda u oficina', 'Ubicación céntrica', 'Seguridad']
  },
  {
    id: 'prop-carretera-sur',
    title: 'Casa Carretera Sur',
    slug: 'casa-carretera-sur',
    description: 'Propiedad de concepto abierto rodeada de naturaleza y clima fresco en Carretera Sur. Con un amplio terreno de 1,098 varas y un apartamento independiente completo, es el hogar perfecto para quienes buscan privacidad y confort.',
    price: 175000,
    city: 'Managua',
    country: 'Nicaragua',
    bedrooms: 3,
    bathrooms: 2,
    area: 202, // 202.38 m²
    type: 'House',
    status: 'Sale',
    garage: true,
    yearBuilt: 2019,
    ...getImages('prop-carretera-sur', 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'),
    featured: false,
    amenities: ['Apartamento independiente', 'Concepto abierto', 'Jardín amplio', 'Clima fresco']
  },
  {
    id: 'prop-colegio-americano',
    title: 'Casa Colegio Americano',
    slug: 'casa-colegio-americano',
    description: 'Residencia familiar de primer nivel ubicada estratégicamente cerca del Colegio Americano en Managua. Cuenta con amplios dormitorios, terrazas agradables, garaje techado y hermosas jardineras. Disponible tanto para venta como para alquiler.',
    price: 230000,
    city: 'Managua',
    country: 'Nicaragua',
    bedrooms: 4,
    bathrooms: 3,
    area: 260,
    type: 'House',
    status: 'Sale',
    garage: true,
    yearBuilt: 2021,
    ...getImages('prop-colegio-americano', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80'),
    featured: false,
    amenities: ['Garaje para 2 vehículos', '2 terrazas', 'Jardineras', 'Áreas verdes', 'Seguridad']
  },
  {
    id: 'prop-familiar',
    title: 'Casa Arquitectónica Familiar',
    slug: 'casa-arquitectonica-familiar',
    description: 'Espectacular obra de diseño arquitectónico pensada para la comodidad de la familia moderna. Con family room, estudio de trabajo, techos altos, amplias terrazas y un gran jardín privado ideal para actividades al aire libre.',
    price: 295000,
    city: 'Managua',
    country: 'Nicaragua',
    bedrooms: 4,
    bathrooms: 3.5,
    area: 300,
    type: 'House',
    status: 'Sale',
    garage: true,
    yearBuilt: 2023,
    ...getImages('prop-familiar', 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80'),
    featured: false,
    amenities: ['Family room', 'Estudio', 'Terraza', 'Patio amplio', 'Estacionamiento 4 vehículos']
  },
  {
    id: 'prop-santo-domingo',
    title: 'Casa en Santo Domingo',
    slug: 'casa-en-santo-domingo',
    description: 'Residencia de altísimo nivel ubicada en el corazón de Santo Domingo. Ofrece un estilo de vida de lujo con piscina privada, walk-in closets en todas las habitaciones, espectaculares jardines y los más avanzados sistemas de seguridad.',
    price: 580000,
    city: 'Managua',
    country: 'Nicaragua',
    bedrooms: 3,
    bathrooms: 3.5,
    area: 380,
    type: 'Villa',
    status: 'Sale',
    garage: true,
    yearBuilt: 2022,
    ...getImages('prop-santo-domingo', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'),
    featured: true,
    amenities: ['Walk-in closet', 'Piscina privada', 'Terraza techada', 'Jardines', 'Seguridad 24/7']
  }
];
