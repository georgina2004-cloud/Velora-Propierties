import { Property } from '@/types';

export const properties: Property[] = [
  {
    id: 'prop-1',
    title: 'San Juan Vista Estate',
    slug: 'villa-esmeralda-oasis',
    description: 'Located on the exclusive cliffside of San Juan del Sur, this estate is a masterpiece of contemporary tropical design. This property blends clean minimalist lines with local materials like teak wood and volcanic stone. Enjoy uninterrupted Pacific Ocean views and a heated infinity pool that merges seamlessly with the horizon.',
    price: 4850000,
    city: 'San Juan del Sur',
    country: 'Nicaragua',
    bedrooms: 5,
    bathrooms: 6,
    area: 620,
    type: 'Villa',
    status: 'Sale',
    garage: true,
    yearBuilt: 2023,
    coverImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80', // Premium tropical villa exterior
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80', // Heated infinity pool overlooking ocean
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80', // Clean teak and stone kitchen
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'  // Premium master bathroom with standing tub
    ],
    featured: true,
    amenities: ['Infinity Pool', 'Private Cinema', 'Smart Home Automation', 'Wine Cellar', '24/7 Security', 'Ocean Views', 'Private Gym']
  },
  {
    id: 'prop-2',
    title: 'Managua Heights Duplex',
    slug: 'aurelia-penthouse-duplex',
    description: 'Situated in the heart of the exclusive Santo Domingo district in Managua, Aurelia redefines luxury urban living. This duplex penthouse features 6-meter double-height ceilings, floor-to-ceiling windows, and a 150-square-meter private terrace overlooking the city skyline. The interiors are custom-furnished with premium contemporary designer pieces.',
    price: 2950000,
    city: 'Managua',
    country: 'Nicaragua',
    bedrooms: 3,
    bathrooms: 4,
    area: 340,
    type: 'Apartment',
    status: 'Sale',
    garage: true,
    yearBuilt: 2022,
    coverImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80', // Double-height living area
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80', // High-end contemporary kitchen
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80', // Modern bathroom with walk-in shower
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'  // Luxury master bedroom
    ],
    featured: true,
    amenities: ['Private Jacuzzi', 'Panoramic Terrace', '24/7 Concierge', 'Robotized Garage', 'Underfloor Heating', 'Fireplace']
  },
  {
    id: 'prop-3',
    title: 'Colonial Plaza Mansion',
    slug: 'minimalist-stone-house',
    description: 'Embedded directly into the colonial beauty of Granada near the Plaza de la Independencia, this property is an architectural feat. Its design in raw concrete and colonial clay roof tiles minimizes the boundary between the historic interior courtyard and modern luxury spaces.',
    price: 3600000,
    city: 'Granada',
    country: 'Nicaragua',
    bedrooms: 4,
    bathrooms: 4,
    area: 480,
    type: 'House',
    status: 'Sale',
    garage: true,
    yearBuilt: 2024,
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', // Raw concrete design facade
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80', // Granada style interior pool courtyard
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80', // Concrete texture empty kitchen
      'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1200&q=80'  // Concrete minimalist bathroom
    ],
    featured: true,
    amenities: ['Glass Elevator', 'Exposed Concrete', 'Cantilevered Pool', 'Solar Panels', 'Air Filtration System', 'Historic Courtyard']
  },
  {
    id: 'prop-4',
    title: 'Lumina Corporate Center',
    slug: 'lumina-corporate-building',
    description: 'Excellent investment opportunity in commercial real estate in León. This boutique office building stands out for its high-tech bioclimatic glass facade and flexible, open-plan workspaces. It features solar power backup and a shared rooftop terrace for private corporate events.',
    price: 8900000,
    city: 'León',
    country: 'Nicaragua',
    bedrooms: 0,
    bathrooms: 12,
    area: 1850,
    type: 'Commercial',
    status: 'Sale',
    garage: true,
    yearBuilt: 2021,
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80', // Bioclimatic glass facade building
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80', // Open-plan work desk area (no people)
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80'  // Premium office meeting room
    ],
    featured: false,
    amenities: ['LEED Gold Certification', 'Bioclimatic Facade', '24/7 Security', 'Subterranean Parking', 'Rooftop Event Space', 'Dedicated Fiber Optic']
  },
  {
    id: 'prop-5',
    title: 'Eco-Sustainable Tola Land',
    slug: 'eco-sustainable-valldemossa-land',
    description: 'Stunning plot of development land of 25,000 square meters in the picturesque coast of Tola, near world-class surf breaks. Includes approved project and building permit for a luxury eco-efficient villa of up to 500m² with its own water well and unobstructed ocean views.',
    price: 1200000,
    city: 'Tola',
    country: 'Nicaragua',
    bedrooms: 0,
    bathrooms: 0,
    area: 25000,
    type: 'Land',
    status: 'Sale',
    garage: false,
    yearBuilt: 2025,
    coverImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80', // Tola coastal development fields
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', // Unobstructed ocean coastline
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'  // Tola green hillsides
    ],
    featured: false,
    amenities: ['Active Building Permit', 'Natural Water Well', 'Ocean Views', 'Surfing Access', 'Absolute Privacy']
  },
  {
    id: 'prop-6',
    title: 'Playa Gigante Luxury Apartment',
    slug: 'frontline-marina-luxury-apartment',
    description: 'Exclusive seasonal rental apartment in the prestigious Playa Gigante bay of Tola. It features a 40m² furnished terrace with front views of the Pacific Ocean and the local marina. Modern decoration with local hardwood finishes and light stone.',
    price: 8500,
    city: 'Tola',
    country: 'Nicaragua',
    bedrooms: 2,
    bathrooms: 2,
    area: 120,
    type: 'Rental',
    status: 'Rent',
    garage: true,
    yearBuilt: 2020,
    coverImage: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80', // Terrace balcony overlooking pool & sea
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80', // Contemporary hardwood living spaces
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80'  // Clean marble-stone bathroom
    ],
    featured: true,
    amenities: ['Ocean Views', 'Direct Beach Access', 'Communal Pool', 'Private Garage', 'Optional Services']
  },
  {
    id: 'prop-7',
    title: 'Pacific Crest Residence',
    slug: 'bellver-contemporary-residence',
    description: 'Spectacular family villa with a cutting-edge geometric design in San Juan del Sur. Equipped with the latest home automation technology and sustainable solar installations. Features a glazed central courtyard that bathes all rooms in natural light.',
    price: 3800000,
    city: 'San Juan del Sur',
    country: 'Nicaragua',
    bedrooms: 6,
    bathrooms: 7,
    area: 550,
    type: 'Villa',
    status: 'Sale',
    garage: true,
    yearBuilt: 2023,
    coverImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80', // Geometric exterior facade with pool
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', // Interior adjacent to glazed central courtyard
      'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1200&q=80', // Clean master bathroom
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80'  // Empty personal home gym
    ],
    featured: false,
    amenities: ['Solar Power', 'Glass Courtyard', 'Heated Outdoor Pool', 'Dry Sauna', 'Private Gym', 'Ocean Breeze Layout']
  },
  {
    id: 'prop-8',
    title: 'Colonial Courtyard Penthouse',
    slug: 'designer-penthouse-in-chamberi',
    description: 'Penthouse fully renovated by a prestigious architecture studio in Granada. Original 19th-century colonial plasterwork has been preserved, blending it with an extreme minimalist design. Offered fully furnished and equipped with high-end appliances.',
    price: 4500,
    city: 'Granada',
    country: 'Nicaragua',
    bedrooms: 2,
    bathrooms: 2,
    area: 110,
    type: 'Rental',
    status: 'Rent',
    garage: false,
    yearBuilt: 1895,
    coverImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80', // Preserved plaster ceiling detailing
      'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=80', // Minimalist empty kitchen design
      'https://images.unsplash.com/photo-1600121848594-d8644e57abad?auto=format&fit=crop&w=1200&q=80'  // Preserved colonial brickwork loft room
    ],
    featured: false,
    amenities: ['Historic Building', 'Original Details', 'High-end Kitchen', 'Central Air Conditioning', 'Fully Furnished Premium']
  }
];
