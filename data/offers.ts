import { Offer } from '@/types';
import { properties } from './properties';

const getPropertyCover = (slug: string, fallback: string): string => {
  const prop = properties.find((p) => p.slug === slug);
  return prop ? prop.coverImage : fallback;
};

export const offers: Offer[] = [
  {
    id: 'offer-1',
    title: 'Casa en Masachapa',
    slug: 'casa-en-masachapa',
    location: 'Masachapa, Nicaragua',
    price: 730000,
    type: 'Villa',
    bedrooms: 7,
    coverImage: getPropertyCover('casa-en-masachapa', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80')
  },
  {
    id: 'offer-2',
    title: 'Casa en Santo Domingo',
    slug: 'casa-en-santo-domingo',
    location: 'Santo Domingo, Managua',
    price: 580000,
    type: 'Villa',
    bedrooms: 3,
    coverImage: getPropertyCover('casa-en-santo-domingo', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80')
  },
  {
    id: 'offer-3',
    title: 'Casa Arquitectónica Familiar',
    slug: 'casa-arquitectonica-familiar',
    location: 'Managua, Nicaragua',
    price: 295000,
    type: 'House',
    bedrooms: 4,
    coverImage: getPropertyCover('casa-arquitectonica-familiar', 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=800&q=80')
  },
  {
    id: 'offer-4',
    title: 'Casa en Acrópolis',
    slug: 'casa-en-acropolis-managua',
    location: 'Acrópolis, Managua',
    price: 200000,
    type: 'House',
    bedrooms: 3,
    coverImage: getPropertyCover('casa-en-acropolis-managua', '/hero-house.png')
  }
];
