
export type VehicleType = 'car' | 'bike';

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  category: string; // e.g., 'SUV', 'Scooter', 'Luxury'
  pricePerDay: number;
  image: string;
  transmission: 'Manual' | 'Automatic';
  // Added 'Petrol Hybrid' to allow hybrid vehicles defined in data.ts
  fuel: 'Petrol' | 'Diesel' | 'EV' | 'Petrol Hybrid';
  seats: number;
  features: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export type Page = 'home' | 'cars' | 'bikes' | 'booking' | 'contact';