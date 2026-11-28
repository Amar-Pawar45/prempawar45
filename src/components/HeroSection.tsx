import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crown,
  Palette,
  CheckCircle,
  Award,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { STUDIO_INFO, CATEGORY_CIRCLES, type ArtworkCategory } from '../data/artworks';

interface HeroSectionProps {
  selectedCategory: ArtworkCategory;
  onSelectCategory: (cat: ArtworkCategory) => void;
  onOpenCommission: () => void;
  onExploreGallery: () => void;
}

const SHOWCASE_FRAMES = [
  {
    src: '/images/artworks/collection/art-19.jpg?v=2',
    title: 'Chhatrapati Shivaji Maharaj Royal Canvas',
    tag: 'New Arrival • Royal Heritage',
  },
  {
    src: '/images/artworks/collection/art-01.jpg',
    title: 'Royal Tusker in Cobalt & Ochre',
    tag: 'Wildlife & Vastu • Framed Original',
  },
  {
    src: '/images/artworks/collection/art-02.jpg',
    title: 'Seven Galloping Horses in Motion',
    tag: 'Vastu Favorite • Custom Sizes',
  },
  {
    src: '/images/artworks/collection/art-26.jpg',
    title: 'Misty Sahyadri Valley Watercolor',
    tag: 'New Arrival • Landscape Series',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenCommission,
  onExploreGallery,
}) => {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % SHOWCASE_FRAMES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const currentFrame = SHOWCASE_FRAMES[frameIndex];

  return (
    <section
      id="home"
      className="relative bg-[#091E1A] text-white overflow-hidden min-h-[500px] sm:min-h-[680px] lg:min-h-[750px] pb-16 sm:pb-24 lg:pb-28 pt-10 sm:pt-14 flex items-center"
    >
      {/* Ambient Animated Background Canvas */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentFrame.src}
            src={currentFrame.src}
            alt=""
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.2, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="w-full h-full object-cover object-center blur-[2px]"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-[#051411] via-[#091E1A]/90 to-[#091E1A]/65" />
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#D4AF37]/15 blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-[28rem] h-[28rem] rounded-full bg-emerald-700/25 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 w-full"
        >
          {/* Top Dual Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37]/20 via-[#F3D37A]/15 to-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F3D37A] text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase backdrop-blur-md">
              <Palette className="w-3.5 h-3.5 text-[#F3D37A]" />
              {STUDIO_INFO.brandName}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/20 text-stone-200 text-[11px] sm:text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
              <Crown className="w-3.5 h-3.5 text-[#F3D37A]" />
              {STUDIO_INFO.tagline}
            </span>
          </div>

          {/* Luxury Display Headline */}
          <h1 className="font-luxury text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal sm:font-medium tracking-[0.015em] leading-[1.06] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] mb-5">
            {STUDIO_INFO.heroHeadline}
          </h1>

          {/* Subheadline */}
          <p className="text-sm sm:text-lg text-stone-200/90 font-light max-w-xl leading-relaxed mb-6">
            {STUDIO_INFO.heroSubheadline}
          </p>

          {/* 3 Frosted Feature Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-8">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 backdrop-blur-md text-xs text-stone-100 transition-colors">
              <Sparkles className="w-3.5 h-3.5 text-[#F3D37A]" />
              100% Handmade Creations
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 backdrop-blur-md text-xs text-stone-100 transition-colors">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              Custom On-Demand Sizes
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 backdrop-blur-md text-xs text-stone-100 transition-colors">
              <Award className="w-3.5 h-3.5 text-[#F3D37A]" />
              Pan-India Insured Delivery
            </span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenCommission}
              className="group inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-[#D4AF37] via-[#F3D37A] to-[#D4AF37] text-[#091E1A] rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-[#D4AF37]/25 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span>Book a Custom Commission</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={onExploreGallery}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 bg-white/[0.08] hover:bg-white/[0.15] border border-white/25 text-white rounded-full font-semibold text-xs sm:text-sm backdrop-blur-md hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#F3D37A]" />
              <span>Explore Paintings</span>
            </button>
          </div>

          {/* Highlight Category Circles (moved below Commission CTA) */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex items-start gap-4 sm:gap-6 overflow-x-auto scrollbar-none pb-1">
              {CATEGORY_CIRCLES.map((item) => {
                const isSelected = item.id === selectedCategory;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(item.id);
                      onExploreGallery();
                    }}
                    className="group flex flex-col items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full p-[2px] bg-gradient-to-tr ${item.ringGradient} shadow-md group-hover:scale-105 transition-transform duration-300 ${
                        isSelected ? 'ring-2 ring-[#F3D37A] ring-offset-2 ring-offset-[#091E1A]' : ''
                      }`}
                    >
                      <div className="w-full h-full rounded-full overflow-hidden bg-[#091E1A] border border-white/20">
                        <img
                          src={item.image}
                          alt={item.label}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs font-medium tracking-tight transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'text-[#F3D37A] font-bold'
                          : 'text-stone-300 group-hover:text-white'
                      }`}
                    >
                      <span className="hidden sm:inline">{item.label}</span>
                      <span className="sm:hidden">{item.mobileLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Floating Gallery Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 hidden sm:flex justify-center lg:justify-end"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[360px] lg:max-w-[390px] rounded-3xl p-3 bg-gradient-to-br from-[#F3D37A]/30 via-white/10 to-[#D4AF37]/20 border border-[#F3D37A]/35 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#061512]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentFrame.src}
                  src={currentFrame.src}
                  alt={currentFrame.title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#051411]/95 via-[#051411]/60 to-transparent p-5">
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F3D37A] text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  {currentFrame.tag}
                </span>
                <p className="font-serif text-lg font-bold text-white leading-snug">
                  {currentFrame.title}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 mt-3">
              {SHOWCASE_FRAMES.map((f, i) => (
                <button
                  key={f.title}
                  type="button"
                  aria-label={`Show ${f.title}`}
                  onClick={() => setFrameIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === frameIndex ? 'w-6 bg-[#F3D37A]' : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* 3-Layer SVG Wave Transition into Warm Gallery Ivory */}
      <div className="absolute bottom-0 inset-x-0 h-12 sm:h-16 lg:h-24 pointer-events-none">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="champagneWave" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#F3D37A" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="ivoryWave" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#EFE9DD" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F7F3EA" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path d="M0,48 C360,110 1080,0 1440,64 L1440,120 L0,120 Z" fill="url(#champagneWave)" />
          <path d="M0,66 C420,10 1020,115 1440,54 L1440,120 L0,120 Z" fill="url(#ivoryWave)" />
          <path d="M0,84 C480,35 960,120 1440,72 L1440,120 L0,120 Z" fill="#FAF7F2" />
        </svg>
      </div>
    </section>
  );
};
