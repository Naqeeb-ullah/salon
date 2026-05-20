import React from 'react';
import { Tag, Sparkles, Check, ArrowRight, CornerDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { OFFERS, SERVICES } from '../data';
import { PackageOffer, Service } from '../types';

interface OffersProps {
  onSelectComboToBook: (services: Service[]) => void;
}

export default function Offers({ onSelectComboToBook }: OffersProps) {
  
  // Custom utility to grab actual service items corresponding to an offer's service name strings
  const getServiceItemsForOffer = (offerServices: string[]): Service[] => {
    return SERVICES.filter(s => offerServices.includes(s.name));
  };

  const handleClaimComboClick = (offer: PackageOffer) => {
    const serviceItems = getServiceItemsForOffer(offer.services);
    onSelectComboToBook(serviceItems);
  };

  return (
    <section id="offers" className="py-24 bg-stone-50 border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-amber-700 tracking-widest uppercase block mb-3">Limited Promotions</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 mb-5">
            Exclusive Packages & Combos
          </h2>
          <div className="w-16 h-1 bg-amber-700 mx-auto mb-6"></div>
          <p className="text-stone-500 font-medium text-base">
            Take advantage of our custom-arranged premium combo selections. Save money and receive the complete royal treatment from head to toe. Valid daily at Crown Heritage Airport Road.
          </p>
        </div>

        {/* Combo Deals Grid */}
        <div className="grid md:grid-cols-3 gap-8" id="offers-deals-grid">
          {OFFERS.map((offer, index) => {
            const savings = offer.originalPrice - offer.offerPrice;
            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`rounded-2xl overflow-hidden border p-6 flex flex-col justify-between text-left relative transition-all duration-300 translate-y-0 hover:-translate-y-1.5 ${
                  offer.popular
                    ? 'bg-zinc-900 text-white border-zinc-900 shadow-xl'
                    : 'bg-white text-zinc-900 border-zinc-200 hover:border-amber-500/30'
                }`}
                id={`offer-card-${offer.id}`}
              >
                {/* Promo Ribbon Tag */}
                <span className={`absolute top-4 right-4 text-[9px] font-black tracking-widest uppercase px-3 py-1 rounded-full ${
                  offer.popular ? 'bg-amber-500 text-zinc-950 shadow-sm' : 'bg-amber-100 text-amber-900'
                }`}>
                  {offer.discountBadge}
                </span>

                <div>
                  {/* Title and tagline description */}
                  <div className="flex items-center gap-2 mb-3 mt-2">
                    <Tag className={`w-4 h-4 ${offer.popular ? 'text-amber-400 font-extrabold' : 'text-amber-700'}`} />
                    <span className={`text-[10px] font-black tracking-widest uppercase ${offer.popular ? 'text-amber-400' : 'text-amber-700'}`}>Combo Package</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold leading-tight mb-2">
                    {offer.title}
                  </h3>
                  <p className={`text-xs mb-6 max-w-xs ${offer.popular ? 'text-zinc-400' : 'text-stone-500 font-medium'}`}>
                    {offer.description}
                  </p>

                  {/* Included Services Bullet list */}
                  <div className="space-y-2.5 mb-8 border-t border-dashed py-5 border-zinc-700/10" id={`offer-services-${offer.id}`}>
                    <span className="block text-[10px] uppercase tracking-wider font-extrabold text-zinc-400 mb-2">Treatments Included:</span>
                    {offer.services.map((serv, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs">
                        <Check className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
                        <span className={`font-semibold ${offer.popular ? 'text-zinc-300' : 'text-zinc-700'}`}>{serv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing & instant check CTA */}
                <div className="pt-4 border-t border-zinc-700/10 mt-auto">
                  <div className="flex items-baseline gap-2 mb-4">
                    <div className="text-zinc-400 text-xs line-through font-medium">PKR {offer.originalPrice}</div>
                    <div className="flex items-baseline gap-0.5" id={`offer-rate-box-${offer.id}`}>
                      <span className={`text-xs font-bold ${offer.popular ? 'text-amber-500' : 'text-amber-800'}`}>PKR</span>
                      <span className="text-2xl font-black tracking-tight">{offer.offerPrice}</span>
                    </div>
                  </div>
                  
                  {/* Savings summary snippet */}
                  <span className="block text-[10px] text-emerald-500 font-extrabold uppercase tracking-wide mb-4">
                    🎉 Instant savings of PKR {savings}
                  </span>

                  <button
                    onClick={() => handleClaimComboClick(offer)}
                    className={`w-full text-center font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl cursor-pointer shadow-sm transition-colors flex items-center justify-center gap-1.5 focus:outline-none ${
                      offer.popular
                        ? 'bg-amber-500 hover:bg-amber-600 text-zinc-950 font-black'
                        : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                    }`}
                    id={`claim-offer-${offer.id}`}
                  >
                    <span>Activate Combo Discount</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Regular student/veteran weekly discount notice */}
        <div className="mt-16 text-center max-w-2xl mx-auto bg-stone-100 p-6 rounded-2xl border border-zinc-200/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎓</span>
            <div className="text-left">
              <h4 className="text-sm font-extrabold text-zinc-900 leading-none mb-1">Weekday Student Discount</h4>
              <p className="text-xs text-zinc-500 font-medium">Present student ID card on Airport Road Monday–Wednesday for flat <b>15% Off</b> basic cuts.</p>
            </div>
          </div>
          <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold tracking-widest px-3 py-1.5 rounded-lg whitespace-nowrap uppercase">Students - 15% OFF</span>
        </div>

      </div>
    </section>
  );
}
