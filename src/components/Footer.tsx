import React from 'react';
import { Scissors, Phone, MapPin, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { GENERAL_INFO } from '../data';

export default function Footer() {
  
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: offsetTop - 70,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-zinc-950 text-zinc-400 text-sm py-16 border-t border-zinc-900" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-zinc-900 pb-12 mb-12">
          
          {/* Brand & taglines column */}
          <div className="md:col-span-4 space-y-4 text-left">
            <div className="flex items-center gap-2" id="footer-logo">
              <div className="w-9 h-9 bg-amber-500 text-zinc-950 rounded-lg flex items-center justify-center shadow-md">
                <Scissors className="w-5 h-5 -rotate-45 text-zinc-950" />
              </div>
              <div>
                <span className="block text-sm font-extrabold text-white tracking-widest leading-none uppercase">
                  Crown Heritage
                </span>
                <span className="text-[10px] text-zinc-500 tracking-wider font-extrabold uppercase mt-1 block">
                  Salon & Barber Studio
                </span>
              </div>
            </div>
            
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              Quetta's premium destination for elite hairstyles, clean wet shaves, skin therapy, and luxury hair spas. Dedicated to delivering high hygiene and artistry on Airport Road.
            </p>

            {/* Social linkages */}
            <div className="flex gap-3 pt-2" id="footer-socials">
              <a
                href={GENERAL_INFO.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-900 text-zinc-450 hover:bg-amber-500 hover:text-zinc-950 flex items-center justify-center transition-all"
                aria-label="Facebook Profile"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={GENERAL_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-900 text-zinc-450 hover:bg-amber-500 hover:text-zinc-950 flex items-center justify-center transition-all"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links columns */}
          <div className="md:col-span-3 text-left">
            <h4 className="text-white text-xs font-black tracking-widest uppercase mb-4 border-l-2 border-amber-500 pl-2">
              Menu Links
            </h4>
            <ul className="space-y-2 text-xs font-bold text-zinc-500" id="footer-navigation">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'services', label: 'Treatments & Pricing' },
                { id: 'offers', label: 'Promo Combos' },
                { id: 'booking', label: 'Book Appointment' },
                { id: 'gallery', label: 'Showcase Gallery' },
                { id: 'about', label: 'Story & Barber Team' },
                { id: 'contact', label: 'Direct Location' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleScrollToSection(item.id)}
                    className="hover:text-amber-500 transition-colors text-left cursor-pointer focus:outline-none"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact snippets */}
          <div className="md:col-span-5 text-left space-y-4">
            <h4 className="text-white text-xs font-black tracking-widest uppercase mb-1 border-l-2 border-amber-500 pl-2">
              Direct Contact
            </h4>
            
            <div className="space-y-3.5 text-xs text-zinc-500 font-semibold" id="footer-contact-details">
              <div className="flex gap-3.5 items-start">
                <MapPin className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                <span>{GENERAL_INFO.address}</span>
              </div>
              <div className="flex gap-3.5 items-center">
                <Phone className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <a href={`tel:${GENERAL_INFO.phone}`} className="hover:text-amber-500 transition-colors">
                  {GENERAL_INFO.phone}
                </a>
              </div>
              <div className="flex gap-3.5 items-center">
                <Clock className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span>Open Daily: 10:00 AM - 10:00 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits copyright bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-600 font-medium">
          <p>© {new Date().getFullYear()} Crown Heritage Salon & Barber Shop - Quetta. All rights reserved.</p>
          <div className="flex gap-4">
            <span id="footer-tagline">Main Airport Road Location • Quetta</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
