import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Offers from './components/Offers';
import BookingForm from './components/BookingForm';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Service } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [preSelectedService, setPreSelectedService] = useState<Service | null>(null);

  // Auto scroll to target element helper
  const scrollToId = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY;
      const navbarHeight = 72; // Appox height of sticky navbar
      window.scrollTo({
        top: offsetTop - navbarHeight + 2,
        behavior: 'smooth',
      });
    }
  };

  // Callback when a user clicks "Book Now" in Service Catalogue
  const handleSelectServiceToBook = (service: Service) => {
    setPreSelectedService(service);
    scrollToId('booking');
  };

  // Callback when a user claims an Offer Combo package
  const handleSelectComboToBook = (services: Service[]) => {
    // We pass the services inside standard state or simply assign the first one, or trigger the pre-selection logic
    if (services.length > 0) {
      setPreSelectedService(services[0]); // pre-select primary service
    }
    scrollToId('booking');
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-zinc-800 antialiased selection:bg-amber-100 selection:text-amber-900 scroll-smooth">
      {/* Dynamic Floating Scroll and Communication Header */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onBookNowClick={() => scrollToId('booking')}
      />

      <main className="relative">
        {/* Section 1: Home / Hero */}
        <Hero
          onBookClick={() => scrollToId('booking')}
          onExploreClick={() => scrollToId('services')}
        />

        {/* Section 2: Services / Catalogue */}
        <Services onSelectServiceToBook={handleSelectServiceToBook} />

        {/* Section 5: Offers / Packages (Placed here for logical conversion flow after general services) */}
        <Offers onSelectComboToBook={handleSelectComboToBook} />

        {/* Section 3: Book Appointment Forms */}
        <BookingForm
          preSelectedService={preSelectedService}
          onClearPreSelectedService={() => setPreSelectedService(null)}
        />

        {/* Section 4: Photo Gallery lookbook */}
        <Gallery />

        {/* Section 6: About the Salon, Team & Expertise */}
        <About />

        {/* Section 7: Location, Opening Hours & Message Dispatcher */}
        <Contact />
      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}
