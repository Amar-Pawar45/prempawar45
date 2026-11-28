import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES, type ArtworkCategory } from '../data/artworks';

interface PromoCarouselProps {
  onExploreCategory: (cat: ArtworkCategory) => void;
}

export const PromoCarousel: React.FC<PromoCarouselProps> = ({ onExploreCategory }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  const current = HERO_SLIDES[index];

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const handleNext = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-8"
    >
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-[#D4AF37]/25 bg-[#091E1A] min-h-[250px] sm:min-h-0 sm:aspect-[24/9] lg:aspect-[24/8]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover brightness-[0.82]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#051411]/95 via-[#091E1A]/75 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Slide Content */}
        <div className="relative z-10 h-full flex flex-col justify-center px-5 pt-6 pb-12 sm:py-0 sm:px-12 lg:px-16 max-w-2xl">
          <motion.span
            key={`tag-${index}`}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block w-fit px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F3D37A] text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2"
          >
            {current.tag}
          </motion.span>
          <p className="text-[11px] sm:text-sm text-[#F3D37A]/80 font-medium mb-1">
            {current.kicker}
          </p>
          <h2 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-4 sm:mb-5">
            {current.title}
          </h2>
          <button
            type="button"
            onClick={() => {
              onExploreCategory(current.category);
              const el = document.getElementById('featured');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="group w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D37A] text-[#091E1A] text-xs sm:text-sm font-bold shadow-lg shadow-[#D4AF37]/25 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>{current.cta}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous Slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 text-white items-center justify-center backdrop-blur-md transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next Slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 text-white items-center justify-center backdrop-blur-md transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Pill Dots */}
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === index ? 'w-6 bg-[#F3D37A]' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};
