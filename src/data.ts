import { Service, Barber, PackageOffer, GalleryItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Classic Precision Haircut',
    category: 'hair',
    price: 800,
    duration: 30,
    description: 'Customized precision haircut from our master styling team, followed by hair wash, hot towel wrap, and final styling styling.',
    popular: true
  },
  {
    id: 's2',
    name: 'Royale Hair Spa & Scissors Cut',
    category: 'hair',
    price: 1500,
    duration: 50,
    description: 'Our top-tier haircut experience including a soothing oil head massage, deep cleaning shampoo, hair conditioning mask, and custom styling line-up.',
    popular: false
  },
  {
    id: 's3',
    name: 'Executive Beard Sculpt & Trim',
    category: 'beard',
    price: 400,
    duration: 25,
    description: 'Detailed beard trim, shaping, edge line-up with a straight razor, followed by natural beard oil application.',
    popular: true
  },
  {
    id: 's4',
    name: 'Traditional Hot Towel Wet Shave',
    category: 'beard',
    price: 500,
    duration: 30,
    description: 'Classic wet shave experience using high-grade pre-shave cream, rich lather, double straight razor strokes, finished with an ice cold towel and soothing cologne.',
    popular: false
  },
  {
    id: 's5',
    name: 'Charcoal Deep Cleansing Facial',
    category: 'facial',
    price: 1200,
    duration: 40,
    description: 'Deep pore purification treatment targeting pollutants and oils. Includes facial steaming, manual blackhead extraction, and a peel-off charcoal mask.',
    popular: true
  },
  {
    id: 's6',
    name: 'Luxury 24K Gold Facial',
    category: 'facial',
    price: 2500,
    duration: 60,
    description: 'Premium absolute glow package. Features double scrubbing, gold serum hydration, collagen sheets, face massaging, and dynamic lifting therapy.',
    popular: false
  },
  {
    id: 's7',
    name: 'Keratin Nourishing Therapy',
    category: 'styling',
    price: 3000,
    duration: 90,
    description: 'Smooth and straighten frizzy hair with professional semi-permanent organic protein Keratin application. Results last for weeks.',
    popular: false
  },
  {
    id: 's8',
    name: 'Premium Hair Coloring (Organic)',
    category: 'styling',
    price: 2000,
    duration: 60,
    description: 'Full hair dye or custom gray coverage utilizing gentle, scalp-safe organic pigments recommended for healthy long-lasting shine.',
    popular: false
  }
];

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'Asad Khan',
    role: 'Master Barber & Beard Sculptor',
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop',
    specialty: 'Razor Fades & Beard Linings'
  },
  {
    id: 'b2',
    name: 'Zain-ul-Abidin',
    role: 'Senior Hair Stylist',
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&fit=crop',
    specialty: 'Modern Crop Cuts & Keratin Styling'
  },
  {
    id: 'b3',
    name: 'Haris Ahmed',
    role: 'Aesthetician & Therapy Specialist',
    rating: 5.0,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&fit=crop',
    specialty: 'Gold Facials & Head Rejuvenation Spa'
  }
];

export const OFFERS: PackageOffer[] = [
  {
    id: 'p1',
    title: 'The Gentleman Suite (Combo)',
    description: 'Our daily signature combo designed to keep you fresh and sharp with maximum value.',
    services: ['Classic Precision Haircut', 'Executive Beard Sculpt & Trim', 'Charcoal Deep Cleansing Facial'],
    originalPrice: 2400,
    offerPrice: 1800,
    discountBadge: 'Save 25%',
    popular: true
  },
  {
    id: 'p2',
    title: 'Imperial Wedding Package',
    description: 'Complete elite styling and skin hydration for the groom. Be perfect on your biggest day.',
    services: ['Royale Hair Spa & Scissors Cut', 'Traditional Hot Towel Wet Shave', 'Luxury 24K Gold Facial', 'Premium Hair Coloring (Organic)'],
    originalPrice: 7000,
    offerPrice: 5200,
    discountBadge: 'Save 1800 PKR',
    popular: false
  },
  {
    id: 'p3',
    title: 'Unwind Weekend Spa',
    description: 'Saturdays and Sundays only. Elevate your weekend relaxation mood after a demanding busy week.',
    services: ['Royale Hair Spa & Scissors Cut', 'Executive Beard Sculpt & Trim', 'Charcoal Deep Cleansing Facial'],
    originalPrice: 3100,
    offerPrice: 2600,
    discountBadge: 'Weekend Special',
    popular: false
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Gentleman Shrap Side-Part',
    category: 'cutting',
    imageUrl: '/src/assets/images/gallery_hair_1_1779259567029.png',
    description: 'A classic mid-fade combined with a clean-parted pomp.'
  },
  {
    id: 'g2',
    title: 'Luxury Grooming Workbench',
    category: 'atmosphere',
    imageUrl: '/src/assets/images/gallery_tools_2_1779259590163.png',
    description: 'Using sterilized, elite-tier tools for perfect outcomes.'
  },
  {
    id: 'g3',
    title: 'Classic Textured Crop Cut',
    category: 'cutting',
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop',
    description: 'Modern textured top crop cut designed for low-maintenance style.'
  },
  {
    id: 'g4',
    title: 'Premium Styling Salon Interior',
    category: 'atmosphere',
    imageUrl: '/src/assets/images/salon_hero_bg_1779259545580.png',
    description: 'Our luxurious Airport Road location in Quetta, built for absolute comfort.'
  },
  {
    id: 'g5',
    title: 'Perfect Beard Linealignment',
    category: 'shaving',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop',
    description: 'Sleek edge alignment using moisturizing shave oils.'
  },
  {
    id: 'g6',
    title: 'Luxury Facial Care Mask',
    category: 'styling',
    imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop',
    description: 'Relaxing herbal scrubbing and advanced facials.'
  }
];

export const GENERAL_INFO = {
  name: 'Crown Heritage Salon & Barber Shop',
  shortName: 'Crown Heritage',
  phone: '03155689645',
  whatsapp: '923155689645', // Pakistan country code WhatsApp link format without + or leading zeros of number
  address: 'Commercial Block, Main Airport Road, Quetta, Balochistan, Pakistan',
  city: 'Quetta',
  hours: [
    { days: 'Monday - Friday', time: '10:00 AM - 10:00 PM' },
    { days: 'Saturday', time: '09:00 AM - 11:00 PM' },
    { days: 'Sunday', time: '02:00 PM - 10:00 PM' }
  ],
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com'
};

export const TIME_SLOTS = [
  '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM',
  '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM', '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM'
];
