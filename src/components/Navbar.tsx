import React, { useState, useEffect } from 'react';
import { Menu, X, Scissors, Phone, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GENERAL_INFO } from '../data';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onBookNowClick: () => void;
}

export default function Navbar({ activeSection, setActiveSection, onBookNowClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'offers', label: 'Offers' },
    { id: 'booking', label: 'Book Appointment' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavItemClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY;
      const navbarHeight = scrolled ? 72 : 88;
      window.scrollTo({
        top: offsetTop - navbarHeight + 2,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-zinc-900 text-zinc-300 text-xs py-2 px-4 border-b border-zinc-800 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5" id="top-bar-location">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              Airport Road, Quetta
            </span>
            <span className="flex items-center gap-1.5" id="top-bar-hours">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              10:00 AM - 10:00 PM
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${GENERAL_INFO.phone}`} className="hover:text-amber-500 transition-colors flex items-center gap-1" id="top-bar-call">
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              {GENERAL_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-zinc-200 py-3.5'
            : 'bg-white/90 backdrop-blur-md border-b border-zinc-100 py-5'
        }`}
        id="main-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => handleNavItemClick('home')}
            className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
            id="nav-logo"
          >
            <div className="w-10 h-10 bg-zinc-900 text-amber-400 rounded-lg flex items-center justify-center shadow-md shadow-zinc-900/10 transition-transform group-hover:scale-105">
              <Scissors className="w-5.5 h-5.5 -rotate-45" />
            </div>
            <div>
              <span className="block text-base font-bold text-zinc-900 tracking-tight leading-none">
                CROWN HERITAGE
              </span>
              <span className="text-[10px] text-zinc-500 tracking-wider font-medium uppercase">
                Premium Salon & Barber
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavItemClick(item.id)}
                className={`px-4 py-2 text-sm font-semibold tracking-wide rounded-md transition-all cursor-pointer ${
                  activeSection === item.id
                    ? 'text-amber-900 bg-amber-50'
                    : 'text-zinc-650 hover:text-zinc-905 hover:bg-zinc-50'
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBookNowClick}
              className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold tracking-wide text-xs uppercase px-5 py-2.5 rounded-lg transition-all transform hover:scale-[1.02] shadow-sm cursor-pointer hidden sm:block"
              id="cta-book-now"
            >
              Book Now
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-lg text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden cursor-pointer focus:outline-none"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden border-t border-zinc-200 bg-white overflow-hidden"
              id="mobile-drawer"
            >
              <div className="px-4 pt-2.5 pb-5 space-y-1.5">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavItemClick(item.id)}
                    className={`block w-full py-3 px-4 text-left text-sm font-semibold rounded-lg ${
                      activeSection === item.id
                        ? 'text-amber-900 bg-amber-50 font-bold'
                        : 'text-zinc-700 hover:bg-zinc-50'
                    }`}
                    id={`mobile-nav-${item.id}`}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-3 px-4">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onBookNowClick();
                    }}
                    className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold text-center text-sm py-3 rounded-lg shadow-sm transition-colors cursor-pointer"
                    id="mobile-cta-book-now"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
