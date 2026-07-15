import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_DATA } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'styling' | 'makeup' | 'nails' | 'spa' | 'interior'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterCategories = [
    { id: 'all', name: 'ALL PORTFOLIOS' },
    { id: 'styling', name: 'HAIR STYLING' },
    { id: 'makeup', name: 'COUTURE MAKEUP' },
    { id: 'nails', name: 'NAIL ART' },
    { id: 'spa', name: 'WELLNESS & SPA' },
    { id: 'interior', name: 'SALON INTERIOR' },
  ];

  // Map filters dynamically
  const filteredItems = activeFilter === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => {
        if (activeFilter === 'spa') return item.category === 'spa';
        if (activeFilter === 'interior') return item.category === 'interior';
        return item.category === activeFilter;
      });

  const handleOpenLightbox = (index: number) => {
    // Find the actual item in the global GALLERY_DATA to maintain global index sequence,
    // or keep it scoped to the filtered list. Let's keep it scoped to the active filtered items
    // for intuitive navigation!
    setLightboxIndex(index);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1));
    }
  };

  return (
    <section
      id="gallery"
      className="relative py-24 bg-white border-b border-beige-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm text-gold-500 font-semibold tracking-[0.25em] uppercase">
            VALI ARTISTRY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-dark-lux tracking-tight mt-2 mb-4">
            Visual Salon <span className="italic font-normal gold-gradient-text">Gallery</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold-400/50 mx-auto mb-4" />
          <p className="text-sm text-zinc-500 font-light leading-relaxed">
            A showcase of sheer grace, immaculate details, and beauty transformations executed within our pristine luxury sanctuary.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id as any)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[9px] sm:text-xs tracking-widest font-semibold uppercase transition-all duration-300 border cursor-pointer ${
                activeFilter === cat.id
                  ? 'bg-gold-400 text-white border-gold-400 shadow-sm'
                  : 'bg-beige-100 text-zinc-600 border-beige-300 hover:text-dark-lux hover:border-gold-400/45'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Portfolio Masonry/Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                onClick={() => handleOpenLightbox(index)}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-beige-100 border border-gold-400/10 cursor-pointer shadow-md hover:shadow-lg transition-all duration-500"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Overlap Gradient & Info on Hover */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  {/* Floating Eye Icon */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-gold-400/20 border border-gold-400/50 flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                      <Eye className="w-6 h-6 text-gold-400" />
                    </div>
                  </div>

                  <span className="text-[9px] tracking-[0.2em] font-semibold text-gold-400 uppercase mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg text-white font-light tracking-wide line-clamp-2">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-neutral-900/80 border border-gold-400/20 text-zinc-400 hover:text-gold-300 transition-colors z-50 focus:outline-none"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Slider Content Wrapper */}
            <div className="relative w-full max-w-4xl max-h-[80vh] flex items-center justify-center">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:left-4 p-3 rounded-full bg-neutral-900/80 border border-gold-400/10 text-zinc-300 hover:text-gold-400 z-50 focus:outline-none"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Central Image Container */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative rounded-2xl overflow-hidden border border-gold-400/20 shadow-2xl max-h-[75vh]"
              >
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-w-full max-h-[75vh] object-contain rounded-2xl"
                  referrerPolicy="no-referrer"
                />

                {/* Subtitle Caption */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-12">
                  <span className="text-[10px] tracking-[0.2em] font-semibold text-gold-400 uppercase mb-1 block">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-white font-light">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-4 p-3 rounded-full bg-neutral-900/80 border border-gold-400/10 text-zinc-300 hover:text-gold-400 z-50 focus:outline-none"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Counter badge */}
            <div className="mt-4 px-4 py-1.5 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-zinc-400 uppercase tracking-widest">
              IMAGE {lightboxIndex + 1} OF {filteredItems.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
