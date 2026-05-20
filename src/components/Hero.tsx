import React from 'react';
import { Sparkles, Calendar, Star, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import heroBg from '../assets/images/salon_hero_bg_1779259545580.png';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onBookClick, onExploreClick }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center bg-stone-50 overflow-hidden py-16 sm:py-24">
      {/* Visual background patterns/decoration */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-r from-transparent to-amber-50/50 -skew-x-12 opacity-50 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero text */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Tagline */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-semibold uppercase tracking-wider mb-6"
              id="hero-tagline-wrapper"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
              <span>Quetta's Premier Grooming Destination</span>
            </motion.div>

            {/* Display title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-zinc-900 leading-[1.08] mb-6"
              id="hero-heading"
            >
              Exquisite Haircuts <br />
              & <span className="text-amber-700 italic font-normal">Heritage Shaves</span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-zinc-650 font-normal leading-relaxed max-w-xl mb-8"
              id="hero-description"
            >
              Experience the combination of premium grooming craftsmanship and classic hospitality at our luxury studio. Situated on Main Airport Road, Quetta, we offer customized styling treatments, razor sharp linings, and high-hydration premium facials.
            </motion.p>

            {/* Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-12"
              id="hero-actions-container"
            >
              <button
                onClick={onBookClick}
                className="flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-zinc-900/10 transition-all hover:scale-[1.01] cursor-pointer"
                id="hero-booking-btn"
              >
                <Calendar className="w-5 h-5 text-amber-400" />
                <span>Book Appointment</span>
              </button>
              <button
                onClick={onExploreClick}
                className="flex items-center justify-center gap-2 border border-zinc-300 hover:border-zinc-900 bg-white hover:bg-zinc-50 text-zinc-800 font-bold px-8 py-4 rounded-xl shadow-xs transition-colors cursor-pointer"
                id="hero-services-btn"
              >
                <span>View Price Catalogue</span>
              </button>
            </motion.div>

            {/* Features highlights */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-zinc-200 w-full"
              id="hero-highlights-grid"
            >
              <div className="flex items-start gap-2.5">
                <div className="mt-1 p-1 bg-amber-100 text-amber-800 rounded-lg">
                  <Star className="w-4 h-4 fill-amber-700 text-amber-700" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-zinc-800 leading-none mb-1">4.9 Star Rating</h4>
                  <p className="text-xs text-zinc-500 font-medium">Over 500+ locals reviews</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2.5">
                <div className="mt-1 p-1 bg-amber-100 text-amber-800 rounded-lg">
                  <ShieldCheck className="w-4 h-4 text-amber-800" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-zinc-800 leading-none mb-1">100% Sterile</h4>
                  <p className="text-xs text-zinc-500 font-medium">Medical-grade hygiene</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 col-span-2 sm:col-span-1">
                <div className="mt-1 p-1 bg-amber-100 text-amber-800 rounded-lg">
                  <MapPin className="w-4 h-4 text-amber-800" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-zinc-800 leading-none mb-1">Airport Road</h4>
                  <p className="text-xs text-zinc-500 font-medium">Quetta, Prime Locality</p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Hero visual image showcase */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] object-cover max-w-md mx-auto"
              id="hero-image-wrapper"
            >
              <img
                src={heroBg}
                alt="Crown Heritage Premium Salon Room"
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
                id="hero-image"
              />
              
              {/* Overlay card for credentials */}
              <div 
                className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-zinc-100 flex items-center justify-between"
                id="hero-overlay-card"
              >
                <div>
                  <span className="block text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Premium Experience</span>
                  <span className="block text-sm font-bold text-zinc-900 font-serif">Crown Heritage Quetta</span>
                </div>
                <div className="text-right">
                  <span className="block text-xs font-bold text-amber-700">Open Daily</span>
                  <span className="block text-[10px] text-zinc-500 font-medium leading-none mt-1">10:00 AM - 10:00 PM</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
