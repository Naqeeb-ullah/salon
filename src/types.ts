export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'beard' | 'facial' | 'styling' | 'combo';
  price: number;
  duration: number; // in minutes
  description: string;
  popular?: boolean;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  rating: number;
  avatar: string;
  specialty: string;
}

export interface PackageOffer {
  id: string;
  title: string;
  description: string;
  services: string[];
  originalPrice: number;
  offerPrice: number;
  discountBadge: string;
  popular?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'cutting' | 'styling' | 'shaving' | 'atmosphere' | 'before_after';
  imageUrl: string;
  description: string;
}

export interface Appointment {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceIds: string[];
  barberId: string;
  date: string;
  timeSlot: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
  notes?: string;
}
