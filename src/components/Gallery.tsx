import React, { useState } from 'react';
import { Sparkles, Eye, X, ArrowLeftRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'cutting' | 'shaving' | 'atmosphere'>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  // Before/After comparison active slider
  const [compareSliderVal, setCompareSliderVal] = useState<number>(50);

  const filters = [
    { id: 'all', label: 'All Showcase' },
    { id: 'cutting', label: 'Hairstyles' },
    { id: 'shaving', label: 'Grooming & beard' },
    { id: 'atmosphere', label: 'Salon Studio' },
  ];

  const filteredItems = GALLERY.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  return (
    <section id="gallery" className="py-24 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-amber-700 tracking-widest uppercase block mb-3">Portfolio Lookbook</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 mb-5">
            Hairstyles & Transformations
          </h2>
          <div className="w-16 h-1 bg-amber-700 mx-auto mb-6"></div>
          <p className="text-stone-500 font-medium text-base">
            Take a look at the precise cutting lines, beard sculpts, and healthy hair transformations completed by our specialists. Experience our hygienic salon atmosphere on Airport Road.
          </p>
        </div>

        {/* Before / After Interactive Slider Highlight */}
        <div className="max-w-4xl mx-auto mb-20 bg-stone-50 border border-zinc-200 rounded-2xl p-6 sm:p-8" id="before-after-spotlight">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-5 text-left">
              <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5 mb-4">
                <ArrowLeftRight className="w-3 h-3 text-amber-900" />
                <span>Before & After Transformation</span>
              </span>
              <h3 className="font-serif text-2xl font-bold text-zinc-900 leading-tight mb-3">
                Watch the Complete Transformation
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6 font-medium">
                Drag the interactive centerline slider to witness the difference made by our Master precision scissor cut and intensive natural charcoal skin scrubbing treatment.
              </p>
              <div className="space-y-2 text-xs font-bold text-zinc-700">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-700 rounded-full"></span>
                  <span>Classic Low taper fade haircut</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-700 rounded-full"></span>
                  <span>Crispy straight-razor cheek lines</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-700 rounded-full"></span>
                  <span>Hydrated skin & pore purification</span>
                </div>
              </div>
            </div>

            {/* Slider Showcase Box */}
            <div className="md:col-span-7 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square rounded-xl overflow-hidden shadow-lg select-none border-2 border-white" id="sliding-compare-sandbox">
                
                {/* Underneath Image: BEFORE */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src="https://images.unsplash.com/photo-1517832606299-7ab9b7672af0?q=80&w=800&auto=format&fit=crop"
                    alt="Before Treatment"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-3 left-3 bg-red-600/90 text-white font-bold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider">Before</span>
                </div>

                {/* Overlaid Image: AFTER */}
                <div 
                  className="absolute inset-0 w-full h-full overflow-hidden transition-all duration-75"
                  style={{ width: `${compareSliderVal}%` }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop"
                    alt="After Styling Treatment"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: '384px', height: '384px' }} // Lock to parent size
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-3 right-3 bg-emerald-600/90 text-white font-bold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider">After Cut</span>
                </div>

                {/* Vertical Divider Line */}
                <div 
                  className="absolute inset-y-0 w-0.5 bg-white cursor-ew-resize flex items-center justify-center pointer-events-none"
                  style={{ left: `${compareSliderVal}%` }}
                >
                  <div className="w-8 h-8 rounded-full bg-zinc-900 border-2 border-white flex items-center justify-center text-white shadow-md shadow-black/25">
                    <ArrowLeftRight className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Range Slider Overlay Input */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={compareSliderVal}
                  onChange={(e) => setCompareSliderVal(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  id="before-after-comparer"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Gallery Image Filter buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 pb-4 border-b border-zinc-100" id="gallery-filters">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id as any)}
              className={`px-4.5 py-2 rounded-lg text-xs font-black tracking-widest uppercase transition-all cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'bg-stone-50 text-zinc-650 hover:bg-zinc-105'
              }`}
              id={`gallery-filter-${filter.id}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Portfolio Images Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" id="portfolio-items-grid">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setSelectedImage(item)}
              className="group relative cursor-pointer overflow-hidden rounded-xl bg-stone-100 aspect-square shadow-sm select-none border border-zinc-200"
              id={`portfolio-item-${item.id}`}
            >
              {/* Main Photo */}
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Cover overlay details (fades in on hover) */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                <span className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold mb-1">
                  {item.category}
                </span>
                <h4 className="text-base font-extrabold text-white leading-tight mb-1">{item.title}</h4>
                <p className="text-zinc-300 text-xs line-clamp-2 mb-3 font-medium">{item.description}</p>
                
                <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase text-amber-500 tracking-wider">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Enlarge Detail View</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal Sandbox */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm" id="gallery-lightbox">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-zinc-900/50 text-white hover:bg-zinc-800 transition-colors focus:outline-none cursor-pointer"
              id="close-lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-3xl w-full bg-white rounded-xl overflow-hidden shadow-2xl border border-zinc-800"
            >
              <div className="grid md:grid-cols-2">
                <div className="aspect-square bg-zinc-900 max-h-[85vh]">
                  <img
                    src={selectedImage.imageUrl}
                    alt={selectedImage.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    id="lightbox-image"
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col justify-between text-left">
                  <div>
                    <span className="text-xs bg-amber-100 text-amber-900 font-extrabold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-4">
                      {selectedImage.category} Showcase
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-zinc-900 leading-tight mb-3">
                      {selectedImage.title}
                    </h3>
                    <p className="text-zinc-550 leading-relaxed text-sm font-medium">
                      {selectedImage.description}
                    </p>
                  </div>

                  <div className="border-t border-zinc-200 pt-6 mt-8">
                    <p className="text-xs text-zinc-400 font-semibold mb-3">Liked this styling look? Request this exact service at checkout!</p>
                    <button
                      onClick={() => {
                        setSelectedImage(null);
                        const bookingBlock = document.getElementById('booking');
                        if (bookingBlock) {
                          bookingBlock.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="w-full text-center bg-zinc-900 hover:bg-zinc-800 text-white font-extrabold text-xs uppercase tracking-wide py-3.5 rounded-xl shadow-md transition-colors cursor-pointer"
                      id="lightbox-book-now-cta"
                    >
                      Book Hair Appointment Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
