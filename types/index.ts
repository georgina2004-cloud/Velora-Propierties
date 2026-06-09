export interface Property {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  city: string;
  country: string;
  bedrooms: number;
  bathrooms: number;
  area: number; // in square meters (m²)
  type: 'House' | 'Apartment' | 'Villa' | 'Land' | 'Commercial' | 'Rental';
  status: 'Sale' | 'Rent';
  garage: boolean;
  yearBuilt: number;
  coverImage: string;
  galleryImages: string[];
  featured: boolean;
  amenities: string[];
}

export interface Agent {
  id: string;
  name: string;
  photo: string;
  bio: string;
  phone: string;
  email: string;
  specialties: string[];
  yearsExperience: number;
  propertiesSold: number;
  clientSatisfaction: number; // percentage (e.g., 98)
}

export interface Offer {
  id: string;
  title: string;
  slug: string;
  location: string;
  price: number;
  type: string;
  bedrooms: number;
  coverImage: string;
}
