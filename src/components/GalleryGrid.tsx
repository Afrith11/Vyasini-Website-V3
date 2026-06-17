import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

const categories = [
  { id: 'all', name: 'All Photos' },
  { id: 'building', name: 'Hospital Building' },
  { id: 'doctors', name: 'Doctors' },
  { id: 'facilities', name: 'Facilities' },
  { id: 'equipment', name: 'Equipment' },
  { id: 'care', name: 'Patient Care' }
];

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: 'Hospital Main Glass Building Rendering',
    category: 'building',
    image: '/images/hospital-building.png'
  },
  {
    id: 2,
    title: 'Advanced Diagnostic Analytics Laboratory',
    category: 'equipment',
    image: '/images/hospital-laboratory.png'
  },
  {
    id: 3,
    title: 'Chief Physician Clinical Cabinet',
    category: 'doctors',
    image: '/images/doctor-male-1.png'
  },
  {
    id: 4,
    title: 'Prenatal Counselling & Maternal Office',
    category: 'facilities',
    image: '/images/doctor-female-1.png'
  },
  {
    id: 5,
    title: 'Emergency Trauma Ward Entrance',
    category: 'facilities',
    image: '/images/hospital-building.png'
  },
  {
    id: 6,
    title: 'Automated Blood Analysis Instrumentation',
    category: 'equipment',
    image: '/images/hospital-laboratory.png'
  },
  {
    id: 7,
    title: 'Compassionate Pediatric Consultation',
    category: 'care',
    image: '/images/doctor-female-1.png'
  },
  {
    id: 8,
    title: 'Geriatric Outpatient Evaluation',
    category: 'care',
    image: '/images/doctor-male-1.png'
  }
];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (index: number) => {
    // Find absolute index in the original items array
    const originalItem = filteredItems[index];
    const originalIndex = galleryItems.findIndex(item => item.id === originalItem.id);
    setLightboxIndex(originalIndex >= 0 ? originalIndex : null);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev !== null && prev > 0 ? prev - 1 : galleryItems.length - 1));
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev !== null && prev < galleryItems.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="space-y-12">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-300 ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-primary to-secondary text-white border-transparent shadow-lg shadow-primary/10'
                : 'bg-slate-900/40 text-slate-400 border-white/5 hover:text-white hover:border-primary/20'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Gallery Masonry-like Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              className="group glass-card rounded-2xl overflow-hidden cursor-pointer border border-white/5 relative aspect-[4/3]"
              onClick={() => openLightbox(idx)}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Blur Hover overlay */}
              <div className="absolute inset-0 bg-darkbg/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <span className="text-primary text-[10px] font-bold uppercase tracking-wider mb-1">
                  {categories.find(c => c.id === item.category)?.name}
                </span>
                <h4 className="text-white font-bold text-sm tracking-wide mb-3">{item.title}</h4>
                <div className="text-slate-400 text-xs flex items-center gap-1">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Click to Expand</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#070B19]/95 flex items-center justify-center p-4 backdrop-blur-md"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 border border-white/5 text-slate-300 hover:text-white hover:border-primary/20 z-50"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left Nav */}
            <button
              onClick={prevImage}
              className="absolute left-6 p-3 rounded-full bg-slate-900/60 border border-white/5 text-slate-300 hover:text-white hover:border-primary/20 z-50 hidden sm:block"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Image Wrapper */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center justify-center z-10"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={galleryItems[lightboxIndex].image}
                alt={galleryItems[lightboxIndex].title}
                className="max-w-full max-h-[70vh] rounded-xl object-contain border border-white/10"
              />
              <div className="mt-4 text-center">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">
                  {categories.find(c => c.id === galleryItems[lightboxIndex].category)?.name}
                </span>
                <p className="text-white text-base font-semibold mt-1">
                  {galleryItems[lightboxIndex].title}
                </p>
                <div className="text-slate-500 text-xs mt-1">
                  {lightboxIndex + 1} / {galleryItems.length}
                </div>
              </div>
            </motion.div>

            {/* Right Nav */}
            <button
              onClick={nextImage}
              className="absolute right-6 p-3 rounded-full bg-slate-900/60 border border-white/5 text-slate-300 hover:text-white hover:border-primary/20 z-50 hidden sm:block"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
