
import { Vehicle, Review } from './types';

export const vehicles: Vehicle[] = [
  // --- Cars: Manual & Automatic Group ---
  {
    id: 'ignis',
    name: 'Maruti Ignis',
    type: 'car',
    category: 'Compact Hatchback',
    pricePerDay: 1500,
    image: 'https://images.unsplash.com/photo-1621345472190-25e4c05e1927?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    features: ['Manual/Auto Available', 'Compact Design', 'Touchscreen', 'Reverse Sensors']
  },
  {
    id: 'swift',
    name: 'Maruti Swift',
    type: 'car',
    category: 'Premium Hatchback',
    pricePerDay: 1800,
    image: 'https://images.unsplash.com/photo-1631481358042-3e3c042217f2?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    features: ['Manual/Auto Available', 'Sporty Drive', 'Keyless Entry', 'Bluetooth']
  },
  {
    id: 'baleno',
    name: 'Maruti Baleno',
    type: 'car',
    category: 'Luxury Hatchback',
    pricePerDay: 2000,
    image: 'https://images.unsplash.com/photo-1624564858031-6e3e536104e1?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    features: ['Manual/Auto Available', 'Spacious Cabin', '360 Camera', 'Cruise Control']
  },
  {
    id: 'i20',
    name: 'Hyundai i20',
    type: 'car',
    category: 'Luxury Hatchback',
    pricePerDay: 2100,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    features: ['Manual/Auto Available', 'Sunroof', 'Premium Audio', 'Air Purifier']
  },
  {
    id: 'brezza',
    name: 'Maruti Brezza',
    type: 'car',
    category: 'Compact SUV',
    pricePerDay: 2500,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    features: ['Manual/Auto Available', 'Sunroof', 'High Ground Clearance', 'Smart Hybrid']
  },
  {
    id: 'creta',
    name: 'Hyundai Creta',
    type: 'car',
    category: 'Premium SUV',
    pricePerDay: 3000,
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 5,
    features: ['Manual/Auto Available', 'Panoramic Sunroof', 'Ventilated Seats', 'Bose Speakers']
  },
  {
    id: 'ertiga',
    name: 'Maruti Ertiga',
    type: 'car',
    category: 'MUV / 7 Seater',
    pricePerDay: 2800,
    image: 'https://images.unsplash.com/photo-1632245889027-8a060b2fe200?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 7,
    features: ['Manual/Auto Available', 'Perfect for Families', 'Rear AC Vents', 'Flexible Seating']
  },
  {
    id: 'carens',
    name: 'Kia Carens',
    type: 'car',
    category: 'Premium MUV',
    pricePerDay: 3200,
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 7,
    features: ['Manual/Auto Available', '6 Airbags', 'Ambient Lighting', 'Smart Storage']
  },
  {
    id: 'crysta',
    name: 'Toyota Innova Crysta',
    type: 'car',
    category: 'Luxury MUV',
    pricePerDay: 4500,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
    transmission: 'Manual',
    fuel: 'Diesel',
    seats: 7,
    features: ['Manual/Auto Available', 'Maximum Comfort', 'Legendary Reliability', 'Premium Leather']
  },
  {
    id: 'thar-ht',
    name: 'Mahindra Thar Hardtop',
    type: 'car',
    category: 'Adventure SUV',
    pricePerDay: 3500,
    image: 'https://images.unsplash.com/photo-1620857321670-36f8750a92d4?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 4,
    features: ['Manual/Auto Available', '4x4 Drivetrain', 'Rugged Build', 'Touchscreen']
  },
  {
    id: 'thar-conv',
    name: 'Mahindra Thar Convertible',
    type: 'car',
    category: 'Adventure SUV',
    pricePerDay: 3800,
    image: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 4,
    features: ['Manual/Auto Available', 'Convertible Top', 'Iconic Style', 'All Terrain Tires']
  },

  // --- Cars: Automatic ONLY Group ---
  {
    id: 'thar-roxx',
    name: 'Mahindra Thar Roxx',
    type: 'car',
    category: 'Premium 4x4 SUV',
    pricePerDay: 4500,
    image: 'https://images.unsplash.com/photo-1636120539121-509536098f98?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 5,
    features: ['Automatic Only', 'Premium Interiors', 'Powerful Engine', 'Advanced Safety']
  },
  {
    id: 'fortuner',
    name: 'Toyota Fortuner',
    type: 'car',
    category: 'Luxury SUV',
    pricePerDay: 7500,
    image: 'https://images.unsplash.com/photo-1617469767053-d3b508a0d182?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 7,
    features: ['Automatic Only', 'Road Dominance', '4x4 Capability', 'VIP Presence']
  },
  {
    id: 'hycross',
    name: 'Toyota Innova Hycross',
    type: 'car',
    category: 'Luxury Hybrid MUV',
    pricePerDay: 5500,
    image: 'https://images.unsplash.com/photo-1619405020182-69078101f32e?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol Hybrid',
    seats: 7,
    features: ['Automatic Only', 'Hybrid Efficiency', 'Ottoman Seats', 'ADAS Tech']
  },
  {
    id: 'audi-a6',
    name: 'Audi A6',
    type: 'car',
    category: 'Luxury Sedan',
    pricePerDay: 12000,
    image: 'https://images.unsplash.com/photo-1606152424101-ad2f9a287bd6?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    features: ['Automatic Only', 'German Engineering', 'Matrix LED', 'Virtual Cockpit']
  },
  {
    id: 'mini-cooper',
    name: 'Mini Cooper',
    type: 'car',
    category: 'Luxury Icon',
    pricePerDay: 9000,
    image: 'https://images.unsplash.com/photo-1611175694989-4870ca44694a?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 4,
    features: ['Automatic Only', 'Go-Kart Handling', 'British Icon', 'Premium Style']
  },

  // --- Bikes: Request Specifically only Activa, Fascino, Hunter, Bullet ---
  {
    id: 'activa',
    name: 'Honda Activa 6G',
    type: 'bike',
    category: 'Scooter',
    pricePerDay: 500,
    image: 'https://images.unsplash.com/photo-1485902733230-019e07246869?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 2,
    features: ['Comfortable Ride', 'Easy Handling', 'Great Mileage', 'Under-seat Storage']
  },
  {
    id: 'fascino',
    name: 'Yamaha Fascino 125',
    type: 'bike',
    category: 'Premium Scooter',
    pricePerDay: 600,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 2,
    features: ['Retro Styling', 'Lightweight', 'Fuel Efficient', 'Smooth Engine']
  },
  {
    id: 'hunter',
    name: 'Royal Enfield Hunter 350',
    type: 'bike',
    category: 'Cruiser',
    pricePerDay: 1200,
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800',
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 2,
    features: ['Agile Handling', 'Modern Retro', 'Punchy Engine', 'Comfort Seating']
  },
  {
    id: 'bullet',
    name: 'Royal Enfield Bullet 350',
    type: 'bike',
    category: 'Classic Cruiser',
    pricePerDay: 1300,
    image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=800',
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 2,
    features: ['Iconic Thump', 'Vintage Design', 'Heavy Presence', 'Built for Roads']
  }
];

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Arjun Sharma',
    rating: 5,
    comment: 'Best rental service in Goa! The Thar was in top condition and delivered right to Madgao station. Highly recommended for a hassle-free trip.',
    date: '2024-03-15',
    avatar: 'https://i.pravatar.cc/150?u=arjun'
  },
  {
    id: 'r2',
    name: 'Priya Verma',
    rating: 5,
    comment: 'The Hycross was exceptionally clean and smooth. Professional service and transparent pricing.',
    date: '2024-03-20',
    avatar: 'https://i.pravatar.cc/150?u=priya'
  },
  {
    id: 'r3',
    name: 'Rahul Iyer',
    rating: 5,
    comment: 'Audi A6 made our anniversary trip special. Arrived on time at the station. Truly premium experience.',
    date: '2024-03-22',
    avatar: 'https://i.pravatar.cc/150?u=rahul'
  }
];
