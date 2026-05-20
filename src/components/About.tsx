import React from 'react';
import { Award, ShieldCheck, HeartHandshake, Smile, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { BARBERS } from '../data';

export default function About() {
  
  const coreValues = [
    {
      icon: <Award className="w-5 h-5 text-amber-700" />,
      title: 'Master Artistry',
      desc: 'Our staff of barbers and skincare experts undergo continuous advanced training in vintage scissoring and modern chemical styling.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-amber-700" />,
      title: 'Supreme Hygiene',
      desc: 'Every scissor, razor blade, clipper socket, comb, and brush are medically sterilized under UV sanitization machines for every single client.'
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-amber-700" />,
      title: 'Humble Hospitality',
      desc: 'Enjoy complimentary tea, premium coffee, soft relaxing massage chairs, and soothing room perfumes during your session.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Description Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20" id="about-intro-grid">
          
          <div className="lg:col-span-6 text-left">
            <span className="text-xs font-extrabold text-amber-700 tracking-widest uppercase block mb-3">Our Legacy & Mission</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 mb-6">
              A Blend of Class, Heritage & Modern Grooming
            </h2>
            <div className="w-16 h-1 bg-amber-700 mb-6"></div>
            
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-5 font-medium">
              Founded with the goal of elevating the male grooming standard in Quetta, Crown Heritage is more than just a place to get a trim. It is a premier lounge where classic grooming values meet modern-day facial styling and styling artistry.
            </p>
            <p className="text-stone-500 text-sm leading-relaxed mb-6">
              Nestled in the prime local workspace on Airport Road, our luxury boutique barber studio serves thousands of esteemed customers who value sharpness, precision, and hygienic detail. From our double-steam hot-shaves to professional gold-cleansing facials, we treat your hair and skin like royalty.
            </p>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-200" id="about-metrics">
              <div>
                <span className="block text-3xl font-black text-zinc-900 leading-none mb-1">15+ Yrs</span>
                <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Expertise Combined</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-zinc-900 leading-none mb-1">15k+</span>
                <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Grooms Style</span>
              </div>
            </div>
          </div>

          {/* Visual card showcasing our core values */}
          <div className="lg:col-span-6 space-y-5 text-left bg-stone-50 border border-zinc-200 rounded-2xl p-6 sm:p-8" id="about-values">
            <h3 className="font-bold text-lg text-zinc-900 mb-5 border-b border-zinc-200 pb-3 uppercase tracking-wider">
              Why Quetta Locals Trust Crown Heritage
            </h3>
            {coreValues.map((val, idx) => (
              <div key={idx} className="flex gap-4 items-start" id={`value-item-${idx}`}>
                <div className="p-2 bg-amber-100 text-amber-850 rounded-xl shrink-0 mt-0.5">
                  {val.icon}
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 text-sm mb-1">{val.title}</h4>
                  <p className="text-stone-500 text-xs leading-relaxed font-semibold">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Master Stylists / Specialists team Section */}
        <div className="border-t border-zinc-200 pt-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold text-amber-700 tracking-widest uppercase block mb-2">The Stylists</span>
            <h3 className="font-serif text-3xl font-semibold tracking-tight text-zinc-900 mb-3">Meet Our Expert Team</h3>
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Passionate Artisans Dedicated to Your Fresh Look</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8" id="about-team-grid">
            {BARBERS.map((barb, idx) => (
              <motion.div
                key={barb.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-stone-50 rounded-2xl border border-zinc-200 p-6 text-center shadow-xs"
                id={`team-card-${barb.id}`}
              >
                <div className="relative w-24 h-24 mx-auto mb-4 select-none">
                  <img
                    src={barb.avatar}
                    alt={barb.name}
                    className="w-full h-full rounded-full object-cover border-4 border-white shadow bg-zinc-400"
                    referrerPolicy="no-referrer"
                  />
                  {/* Skill Badge */}
                  <div className="absolute -bottom-1 -right-1 bg-zinc-900 text-amber-400 p-1.5 rounded-full shadow-md">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                </div>

                <h4 className="text-base font-black text-zinc-900 mb-1 leading-none">{barb.name}</h4>
                <p className="text-xs font-black uppercase text-amber-800 tracking-wider mb-2">{barb.specialty}</p>
                <p className="text-zinc-500 text-xs leading-relaxed font-semibold px-2">
                  Role: <b>{barb.role}</b>
                </p>

                <div className="flex items-center justify-center gap-1 mt-4 text-xs font-extrabold text-zinc-800" id={`team-rating-${barb.id}`}>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-505" />
                    ))}
                  </div>
                  <span className="ml-1.5 bg-white px-2 py-0.5 rounded-md border text-[11px]">{barb.rating} Rating</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
