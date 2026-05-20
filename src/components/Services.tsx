import React, { useState } from 'react';
import { Sparkles, Clock, Check, ArrowRight, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onSelectServiceToBook: (service: Service) => void;
}

export default function Services({ onSelectServiceToBook }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'hair' | 'beard' | 'facial' | 'styling'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'hair', label: 'Haircuts' },
    { id: 'beard', label: 'Beard & Shave' },
    { id: 'facial', label: 'Skincare / Facials' },
    { id: 'styling', label: 'Hair Styling & Spa' },
  ];

  const filteredServices = SERVICES.filter((service) => {
    const matchesTab = activeTab === 'all' || service.category === activeTab;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="services" className="py-24 bg-white border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-amber-700 tracking-widest uppercase block mb-3">Service Menu</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 mb-5">
            Artisanal Treatments & Rates
          </h2>
          <div className="w-16 h-1 bg-amber-700 mx-auto mb-6"></div>
          <p className="text-stone-500 font-medium text-base">
            Every service at Crown Heritage begins with a complimentary consultation and sensory clean-up experience. Enjoy premium products selected for your specific hair and skin type.
          </p>
        </div>

        {/* Categories Tabs & Search Input */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-zinc-200 pb-6" id="services-filter-bar">
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-2" id="services-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as any)}
                className={`px-4.5 py-2.5 rounded-lg text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                  activeTab === cat.id
                    ? 'bg-zinc-900 text-white shadow-md'
                    : 'bg-stone-55/70 text-zinc-650 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
                id={`tab-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:max-w-xs" id="services-search-container">
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-50 text-zinc-800 text-sm pl-10 pr-4 py-2.5 rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all font-medium"
              id="services-search-input"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
          </div>
        </div>

        {/* Services Grid list view */}
        {filteredServices.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8" id="services-items-grid">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative p-6 bg-stone-50/50 hover:bg-stone-50 rounded-xl border border-zinc-200/60 hover:border-amber-500/30 transition-all duration-350 flex flex-col justify-between"
                id={`service-card-${service.id}`}
              >
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute top-4 right-4 bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 fill-amber-700 text-amber-700" />
                    <span>Popular Selection</span>
                  </div>
                )}

                <div>
                  {/* Category Indicator */}
                  <span className="text-[10px] text-amber-800 font-extrabold uppercase tracking-wide">
                    {service.category} SPECIFIC
                  </span>
                  
                  {/* Title and Price */}
                  <div className="flex justify-between items-baseline gap-4 mt-2 mb-3">
                    <h3 className="text-lg font-bold text-zinc-900 group-hover:text-amber-800 transition-colors">
                      {service.name}
                    </h3>
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-xs text-zinc-500 font-bold">PKR</span>
                      <span className="text-2xl font-semibold text-zinc-900 tracking-tight">{service.price}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-zinc-500 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                {/* Footer Controls of service card */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-200/50 mt-4">
                  <div className="flex items-center text-zinc-500 text-xs gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Approx. {service.duration} mins</span>
                  </div>

                  <button
                    onClick={() => onSelectServiceToBook(service)}
                    className="flex items-center gap-1.5 bg-white hover:bg-zinc-900 text-zinc-800 hover:text-white font-bold text-xs py-2 px-3.5 rounded-lg border border-zinc-300 hover:border-zinc-900 shadow-xs transition-all cursor-pointer"
                    id={`book-service-${service.id}`}
                  >
                    <span>Instant Planner</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-stone-50 rounded-xl border border-dashed border-zinc-300" id="services-empty-state">
            <p className="text-zinc-500 font-medium">We couldn't find any services matching your filters.</p>
            <button
              onClick={() => { setActiveTab('all'); setSearchQuery(''); }}
              className="text-amber-700 underline font-semibold text-sm mt-2 hover:text-amber-800"
              id="reset-services-filter"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Complimentary service notice in margin */}
        <div className="mt-16 bg-amber-50/50 border border-amber-500/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="text-zinc-900 font-serif font-bold text-lg mb-1.5 flex items-center gap-2">
              <span className="p-1 bg-amber-100 text-amber-800 rounded-md">🌟</span>
              Custom Bride / Groom consult or customized service requests?
            </h4>
            <p className="text-zinc-500 text-sm font-medium">
              We cater professional customized events, groom crew packages, and external style shootings. Reach our direct service coordinates.
            </p>
          </div>
          <a
            href="tel:03155689645"
            className="whitespace-nowrap bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase px-5 py-3 rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-2"
            id="consult-direct-call"
          >
            <span>Dial 03155689645</span>
          </a>
        </div>

      </div>
    </section>
  );
}
