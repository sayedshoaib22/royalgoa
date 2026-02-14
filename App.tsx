
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Car, Bike, Phone, MapPin, 
  Calendar, Star, ChevronRight, MessageSquare, 
  Sun, Moon, Search, SlidersHorizontal, Info, Mail,
  CheckCircle2, Send
} from 'lucide-react';
import { vehicles, reviews } from './data';
import { Page, Vehicle, VehicleType } from './types';
import { getTravelRecommendation } from './geminiService';

// --- Components ---

const Navbar = ({ currentPage, setPage, isDark, toggleDark }: { 
  currentPage: Page, 
  setPage: (p: Page) => void, 
  isDark: boolean, 
  toggleDark: () => void 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string, page: Page }[] = [
    { name: 'Home', page: 'home' },
    { name: 'Cars', page: 'cars' },
    { name: 'Bikes', page: 'bikes' },
    { name: 'Booking', page: 'booking' },
    { name: 'Contact', page: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => setPage('home')}
          >
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Car className="text-white w-6 h-6" />
            </div>
            <span className={`text-2xl font-black font-serif tracking-tight ${
              isScrolled || isDark ? 'text-slate-900 dark:text-white' : 'text-slate-900'
            }`}>
              PrimeGoa<span className="text-primary">.</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <button
                key={link.page}
                onClick={() => setPage(link.page)}
                className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                  currentPage === link.page 
                    ? 'text-primary' 
                    : isScrolled || isDark ? 'text-slate-600 dark:text-slate-300 hover:text-primary' : 'text-slate-800 hover:text-primary'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={toggleDark}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>
            <button 
              onClick={() => setPage('booking')}
              className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105"
            >
              Book Now
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button onClick={toggleDark}>
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-slate-200 dark:border-slate-800 animate-fade-in-down">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map(link => (
              <button
                key={link.page}
                onClick={() => { setPage(link.page); setIsOpen(false); }}
                className="block w-full text-left px-4 py-3 text-lg font-bold border-b border-slate-100 dark:border-slate-800"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4">
              <button 
                onClick={() => { setPage('booking'); setIsOpen(false); }}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const VehicleCard = ({ vehicle, onBook }: { vehicle: Vehicle, onBook: (v: Vehicle) => void }) => (
  <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all group border border-slate-100 dark:border-slate-800 flex flex-col h-full">
    <div className="relative h-60 overflow-hidden">
      <img 
        src={vehicle.image} 
        alt={vehicle.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
        <span className="text-primary font-bold">₹{vehicle.pricePerDay}</span>
        <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">/ day</span>
      </div>
      <div className="absolute top-4 left-4 bg-primary px-3 py-1 rounded-full shadow-sm">
        <span className="text-white text-xs font-bold uppercase tracking-tighter">{vehicle.category}</span>
      </div>
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-xl font-bold mb-4 font-serif">{vehicle.name}</h3>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
          <SlidersHorizontal className="w-4 h-4 mr-2 text-primary" />
          {vehicle.transmission}
        </div>
        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
          <Sun className="w-4 h-4 mr-2 text-primary" />
          {vehicle.fuel}
        </div>
        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
          <Info className="w-4 h-4 mr-2 text-primary" />
          {vehicle.seats} Seats
        </div>
      </div>
      <div className="mt-auto">
        <button 
          onClick={() => onBook(vehicle)}
          className="w-full bg-slate-50 dark:bg-slate-800 hover:bg-primary hover:text-white dark:hover:bg-primary transition-all py-3 rounded-xl font-bold flex items-center justify-center group"
        >
          Select Vehicle
          <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </div>
);

const SectionHeading = ({ title, subtitle, centered = true }: { title: string, subtitle: string, centered?: boolean }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <span className="text-primary font-black uppercase tracking-widest text-sm mb-2 block">{subtitle}</span>
    <h2 className="text-3xl md:text-5xl font-black font-serif text-slate-900 dark:text-white">{title}</h2>
    {centered && <div className="w-20 h-1.5 bg-primary mx-auto mt-6 rounded-full" />}
  </div>
);

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => (
  <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Car className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-black font-serif text-white">PrimeGoa.</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Goa's elite vehicle rental service. Explore the emerald land with unmatched style, comfort, and professional support.
          </p>
          <div className="flex space-x-4">
            {['FB', 'IG', 'TW', 'LI'].map(social => (
              <div key={social} className="w-10 h-10 border border-slate-700 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary cursor-pointer transition-all">
                <span className="text-xs font-bold">{social}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            {['home', 'cars', 'bikes', 'booking', 'contact'].map(p => (
              <li key={p} className="capitalize hover:text-primary cursor-pointer" onClick={() => setPage(p as Page)}>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm">
            <li className="hover:text-primary cursor-pointer">FAQs</li>
            <li className="hover:text-primary cursor-pointer">Terms of Service</li>
            <li className="hover:text-primary cursor-pointer">Privacy Policy</li>
            <li className="hover:text-primary cursor-pointer">Refund Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start">
              <MapPin className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
              <span>PrimeGoa Rentals, Near Madgao Railway Station, Margao, Goa 403601</span>
            </li>
            <li className="flex items-center">
              <Phone className="w-5 h-5 text-primary mr-3" />
              <span>+91 99753 56697</span>
            </li>
            <li className="flex items-center">
              <Mail className="w-5 h-5 text-primary mr-3" />
              <span>bookings@primegoa.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-8 text-center text-xs tracking-widest uppercase">
        © 2024 PrimeGoa Rentals. All rights reserved. Professionalism on wheels ❤️
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = ({ setPage, onSelectVehicle }: { setPage: (p: Page) => void, onSelectVehicle: (v: Vehicle) => void }) => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResult, setAiResult] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);

  const handleAiHelp = async () => {
    if (!aiPrompt) return;
    setLoadingAi(true);
    const result = await getTravelRecommendation(aiPrompt);
    setAiResult(result || '');
    setLoadingAi(false);
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover brightness-50"
            alt="Goa Beach"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-2xl">
            <span className="bg-primary/20 backdrop-blur-md border border-primary/30 text-primary-light px-4 py-1.5 rounded-full text-sm font-bold tracking-widest uppercase mb-6 inline-block">
              Premium Goa Rentals
            </span>
            <h1 className="text-6xl md:text-8xl font-black font-serif mb-6 leading-tight">
              Drive the <span className="text-primary">Prime</span> Experience.
            </h1>
            <p className="text-xl mb-10 text-slate-200 leading-relaxed font-light">
              Professional car and bike rentals delivered to Madgao Station and across Goa. Luxury, comfort, and transparency guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setPage('cars')}
                className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl hover:shadow-primary/50 flex items-center justify-center"
              >
                View Cars <Car className="ml-3 w-6 h-6" />
              </button>
              <button 
                onClick={() => setPage('bikes')}
                className="bg-white hover:bg-slate-100 text-slate-900 px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl flex items-center justify-center"
              >
                View Bikes <Bike className="ml-3 w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* AI Concierge floating box */}
        <div className="absolute bottom-10 right-10 z-20 hidden lg:block w-96">
          <div className="glass p-6 rounded-3xl shadow-2xl border-primary/20">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4" />
              </div>
              <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-tighter">Travel Assistant</h4>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Need help picking a ride? Ask me!</p>
            <div className="space-y-3">
              <input 
                type="text" 
                placeholder="e.g. Best car for 4 people to visit Dudhsagar?"
                className="w-full bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
              />
              <button 
                onClick={handleAiHelp}
                disabled={loadingAi}
                className="w-full bg-slate-900 text-white dark:bg-primary py-3 rounded-xl text-sm font-bold hover:bg-black transition-colors"
              >
                {loadingAi ? 'Thinking...' : 'Get Recommendation'}
              </button>
              {aiResult && (
                <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-xl text-sm italic text-primary-dark dark:text-primary-light">
                  {aiResult}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="Our Premier Fleet" 
            subtitle="Top Rated" 
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.slice(0, 6).map(v => (
              <VehicleCard key={v.id} vehicle={v} onBook={onSelectVehicle} />
            ))}
          </div>
          <div className="text-center mt-12">
            <button 
              onClick={() => setPage('cars')}
              className="text-primary font-bold hover:underline flex items-center mx-auto"
            >
              Explore Full Collection <ChevronRight className="ml-1 w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { icon: <MapPin />, title: 'Madgao Station Delivery', desc: 'Arrive by train? We meet you at the platform exit.' },
              { icon: <Calendar />, title: 'Instant Confirmation', desc: 'Real-time availability and fast responses.' },
              { icon: <Phone />, title: 'Elite Support', desc: 'Dedicated concierge for all your road needs.' },
              { icon: <Star />, title: 'Premium Condition', desc: 'Pristine, well-maintained vehicles only.' },
            ].map((f, i) => (
              <div key={i} className="text-center group">
                <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-md group-hover:bg-primary group-hover:text-white transition-all text-primary">
                  {React.cloneElement(f.icon as React.ReactElement<any>, { className: "w-8 h-8" })}
                </div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <div className="text-slate-500 text-sm leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const VehiclesPage = ({ type, onSelectVehicle }: { type: VehicleType, onSelectVehicle: (v: Vehicle) => void }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filtered = vehicles
    .filter(v => v.type === type)
    .filter(v => 
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      v.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto animate-fade-in">
      <SectionHeading 
        title={type === 'car' ? 'Our Premium Cars' : 'Our Iconic Bikes'} 
        subtitle={type === 'car' ? 'Elegance in Motion' : 'Freedom on Two Wheels'} 
        centered={false}
      />
      
      {/* Search Bar Section */}
      <div className="mb-12 relative group max-w-2xl">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
        </div>
        <input
          type="text"
          placeholder={`Search ${type === 'car' ? 'cars' : 'bikes'} by name or category (e.g. SUV, Cruiser)...`}
          className="w-full pl-14 pr-5 py-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none focus:ring-2 focus:ring-primary shadow-xl shadow-slate-200/50 dark:shadow-none text-lg transition-all"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-5 flex items-center text-slate-400 hover:text-primary transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(v => (
            <VehicleCard key={v.id} vehicle={v} onBook={onSelectVehicle} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-100/50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
          <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-600 dark:text-slate-400">No vehicles match your search.</h3>
          <p className="text-slate-500">Try searching for something else or browse our full collection.</p>
          <button 
            onClick={() => setSearchQuery('')}
            className="mt-6 text-primary font-bold hover:underline"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
};

const BookingPage = ({ selectedVehicle, setPage }: { selectedVehicle: Vehicle | null, setPage: (p: Page) => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickup: 'Madgao Railway Station',
    date: '',
    duration: '1'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const vehicleName = selectedVehicle ? selectedVehicle.name : 'Not specified';
    const message = `*New Booking Request from PrimeGoa*%0A%0A` +
      `*Customer:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Vehicle:* ${vehicleName}%0A` +
      `*Pickup:* ${formData.pickup}%0A` +
      `*Date:* ${formData.date}%0A` +
      `*Duration:* ${formData.duration} days%0A%0A` +
      `Please confirm availability for this ride.`;
    
    const ownerPhone = "919975356697"; 
    window.open(`https://wa.me/${ownerPhone}?text=${message}`, '_blank');
    setStep(2);
  };

  if (step === 2) {
    return (
      <div className="pt-32 pb-24 px-4 flex justify-center items-center min-h-[60vh]">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-2xl text-center border-t-8 border-primary">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-green-600 w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black mb-4">Request Sent!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Your booking details have been sent to our concierge via WhatsApp. We will confirm your ride within minutes!
          </p>
          <button 
            onClick={() => setPage('home')}
            className="w-full bg-primary py-4 rounded-xl text-white font-bold hover:bg-primary-dark transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <SectionHeading title="Confirm Your Journey" subtitle="Booking" centered={false} />
          
          {selectedVehicle ? (
            <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6 mb-10 flex items-center space-x-6">
              <img src={selectedVehicle.image} alt={selectedVehicle.name} className="w-24 h-24 object-cover rounded-2xl" />
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-1 block">Selected Vehicle</span>
                <h4 className="text-xl font-bold">{selectedVehicle.name}</h4>
                <p className="text-sm text-slate-500">₹{selectedVehicle.pricePerDay} per day</p>
              </div>
            </div>
          ) : (
            <p className="text-lg text-slate-500 mb-10 leading-relaxed">
              Arriving at Madgao Station? We specialize in quick handovers right at the station exit.
            </p>
          )}

          <div className="space-y-6">
            {[
              { icon: <MapPin />, text: 'Pickup at Madgao Station' },
              { icon: <MessageSquare />, text: 'Direct Concierge Contact' },
              { icon: <CheckCircle2 />, text: 'Verified Premium Fleet' },
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  {item.icon}
                </div>
                <span className="font-bold">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Phone</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+91 99..."
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Station / Pickup</label>
              <select 
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary"
                value={formData.pickup}
                onChange={e => setFormData({...formData, pickup: e.target.value})}
              >
                <option>Madgao Railway Station (Main Exit)</option>
                <option>Madgao Railway Station (PFC Exit)</option>
                <option>Mopa International Airport</option>
                <option>Dabolim Airport</option>
                <option>Margao City Center</option>
                <option>Colva Beach</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Date</label>
                <input 
                  type="date" 
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary"
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Days</label>
                <input 
                  type="number" 
                  min="1"
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary"
                  value={formData.duration}
                  onChange={e => setFormData({...formData, duration: e.target.value})}
                />
              </div>
            </div>
            <button 
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white py-5 rounded-2xl font-black text-xl shadow-lg transition-all flex items-center justify-center space-x-3"
            >
              <span>Request on WhatsApp</span>
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => (
  <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto animate-fade-in">
    <SectionHeading title="Connect With Us" subtitle="Contact" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
      <div className="glass p-10 rounded-3xl text-center hover:border-primary transition-colors">
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
          <Phone />
        </div>
        <h3 className="font-bold mb-2">Concierge</h3>
        <p className="text-slate-500 font-bold">+91 99753 56697</p>
      </div>
      <div className="glass p-10 rounded-3xl text-center hover:border-primary transition-colors">
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail />
        </div>
        <h3 className="font-bold mb-2">Corporate</h3>
        <p className="text-slate-500">bookings@primegoa.com</p>
      </div>
      <div className="glass p-10 rounded-3xl text-center hover:border-primary transition-colors">
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
          <MapPin />
        </div>
        <h3 className="font-bold mb-2">Location</h3>
        <p className="text-slate-500 text-sm">Madgao Railway Station, Goa</p>
      </div>
    </div>
    <div className="rounded-3xl overflow-hidden h-[450px] shadow-2xl border-4 border-white dark:border-slate-900">
      <iframe 
        title="Madgao Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15392.378931765275!2d73.96805252871093!3d15.269477000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfb38914b43939%3A0xe54e60123512b9d0!2sMadgaon%20Junction!5e0!3m2!1sen!2sin!4v1709400000000!5m2!1sen!2sin" 
        className="w-full h-full"
        style={{ border: 0 }}
        loading="lazy"
      ></iframe>
    </div>
  </div>
);

// --- App Main ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const toggleDark = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const setPage = (p: Page) => {
    setCurrentPage(p);
    window.scrollTo(0, 0);
  };

  const handleSelectVehicle = (v: Vehicle) => {
    setSelectedVehicle(v);
    setPage('booking');
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-slate-900 flex flex-col items-center justify-center z-[100]">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-8"></div>
        <div className="text-white font-serif text-3xl font-black tracking-widest animate-pulse">
          PrimeGoa<span className="text-primary">.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar 
        currentPage={currentPage} 
        setPage={setPage} 
        isDark={isDark} 
        toggleDark={toggleDark} 
      />

      <main>
        {currentPage === 'home' && <HomePage setPage={setPage} onSelectVehicle={handleSelectVehicle} />}
        {currentPage === 'cars' && <VehiclesPage type="car" onSelectVehicle={handleSelectVehicle} />}
        {currentPage === 'bikes' && <VehiclesPage type="bike" onSelectVehicle={handleSelectVehicle} />}
        {currentPage === 'booking' && <BookingPage selectedVehicle={selectedVehicle} setPage={setPage} />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer setPage={setPage} />

      <a 
        href="https://wa.me/919975356697" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 left-8 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center"
      >
        <MessageSquare className="w-8 h-8" />
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold">1</span>
      </a>
    </div>
  );
}
