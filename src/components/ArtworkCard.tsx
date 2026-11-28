import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Frame, ShoppingBag, Eye } from 'lucide-react';
import type { ArtworkItem } from '../data/artworks';

interface ArtworkCardProps {
  artwork: ArtworkItem;
  index: number;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onViewDetails: (artwork: ArtworkItem) => void;
  onAddToCart: (artwork: ArtworkItem) => void;
}

const PLACEHOLDER_STYLES = {
  gold: 'from-[#091E1A] via-[#13382F] to-[#1D4B3E] text-[#F3D37A]',
  royal: 'from-[#061512] via-[#0F3D34] to-[#174E42] text-[#F3D37A]',
  charcoal: 'from-[#141A18] via-[#1E2925] to-[#2B3A35] text-stone-200',
};

export const ArtworkCard: React.FC<ArtworkCardProps> = ({
  artwork,
  index,
  isWishlisted,
  onToggleWishlist,
  onViewDetails,
  onAddToCart,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min((index % 4) * 0.06, 0.25) }}
      whileHover={{ y: -6 }}
      className="group bg-[#FFFDF9] rounded-2xl border border-[#E5DDD0] shadow-[0_4px_20px_rgba(15,61,52,0.06)] hover:shadow-[0_14px_34px_rgba(15,61,52,0.14)] transition-shadow duration-300 overflow-hidden flex flex-col"
    >
      {/* Media Container (aspect-[3/4]) */}
      <div
        onClick={() => onViewDetails(artwork)}
        className="relative aspect-[3/4] bg-[#F2ECE1] overflow-hidden cursor-pointer flex items-center justify-center p-2"
      >
        {artwork.image ? (
          <img
            src={artwork.image}
            alt={artwork.title}
            className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${
              PLACEHOLDER_STYLES[artwork.placeholderTheme ?? 'gold']
            } flex flex-col items-center justify-center p-5 text-center relative overflow-hidden`}
          >
            <div className="absolute inset-3 border border-[#D4AF37]/30 rounded-xl pointer-events-none" />
            <div className="w-12 h-12 rounded-full bg-white/10 border border-[#F3D37A]/35 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Frame className="w-6 h-6 text-[#F3D37A]" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#F3D37A] font-semibold mb-1">
              Studio Gallery Slot
            </span>
            <p className="font-serif text-sm sm:text-base font-semibold text-white/95 leading-snug">
              {artwork.categoryLabel}
            </p>
            <span className="mt-2 text-[11px] text-white/65">
              Painting image arriving soon
            </span>
          </div>
        )}

        {/* Top-Left Stacked Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {artwork.badgePrimary && (
            <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-[#D4AF37] to-[#F3D37A] text-[#091E1A] text-[10px] font-bold tracking-wide shadow-sm">
              {artwork.badgePrimary}
            </span>
          )}
          {artwork.badgeSecondary && (
            <span className="px-2 py-0.5 rounded-md bg-[#091E1A]/90 text-white text-[10px] font-semibold tracking-wide backdrop-blur-sm">
              {artwork.badgeSecondary}
            </span>
          )}
        </div>

        {/* Top-Right Wishlist Heart */}
        <button
          type="button"
          aria-label="Save artwork to wishlist"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(artwork.id);
          }}
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 transition-all cursor-pointer ${
            isWishlisted ? 'text-red-500' : 'text-stone-600 hover:text-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col justify-between bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#F4EFE4] p-3 sm:p-4">
        <div>
          <h3
            onClick={() => onViewDetails(artwork)}
            className="font-serif text-xs sm:text-base font-bold text-[#132A24] line-clamp-2 leading-snug cursor-pointer hover:text-[#9A7B16] transition-colors"
          >
            {artwork.title}
          </h3>

          {/* Rating + Assured Row */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-bold">
              {artwork.rating}
              <Star className="w-2.5 h-2.5 fill-emerald-700 text-emerald-700" />
            </span>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#0F3D34]/10 text-[#0F3D34] text-[10px] font-semibold">
              <Sparkles className="w-2.5 h-2.5 text-[#B8860B]" />
              {artwork.assuredLabel}
            </span>
          </div>

          <p className="text-[11px] text-[#6B705C] mt-2 truncate">
            {artwork.mediumSize}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-2">
            {artwork.specs.map((spec) => (
              <span
                key={spec}
                className="px-2 py-0.5 rounded-md bg-[#EFE9DD] text-[#3D4A3D] border border-[#E2D9C8] text-[10px] font-medium"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Action Block */}
        <div className="mt-3 pt-2.5 border-t border-[#E6DFD3]">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span className="text-[10px] font-semibold text-[#6B705C] uppercase">
              {artwork.pricePrefix}
            </span>
            <span className="text-sm sm:text-base font-extrabold text-[#132A24]">
              ₹{artwork.price.toLocaleString('en-IN')}
            </span>
            {artwork.mrp && (
              <span className="text-[11px] text-stone-400 line-through">
                ₹{artwork.mrp.toLocaleString('en-IN')}
              </span>
            )}
            {artwork.discountLabel && (
              <span className="px-1.5 py-0.5 rounded bg-emerald-100/90 text-emerald-800 text-[10px] font-bold">
                {artwork.discountLabel}
              </span>
            )}
          </div>

          <p className="text-[10px] sm:text-[11px] font-medium text-[#9A7B16] mt-1 line-clamp-1">
            {artwork.customNote}
          </p>

          <div className="flex items-center justify-between gap-2 mt-2.5 mb-2.5">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {artwork.availabilityText}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#8A6D11] text-[10px] font-semibold shrink-0">
              {artwork.availabilityTag}
            </span>
          </div>

          {/* Bag-First Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => onAddToCart(artwork)}
              className="group/btn flex-1 inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 sm:py-2.5 rounded-xl bg-[#0F3D34] hover:bg-[#091E1A] text-white text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 min-h-[38px] sm:min-h-[42px] cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#F3D37A] shrink-0" />
              <span>Add to Bag</span>
            </button>
            <button
              type="button"
              aria-label="View Painting Details"
              onClick={() => onViewDetails(artwork)}
              className="w-[38px] h-[38px] sm:w-[42px] sm:h-[42px] rounded-xl border border-[#D8CEBE] bg-white hover:bg-[#FAF6EE] hover:border-[#D4AF37] text-[#132A24] flex items-center justify-center transition-colors active:scale-95 cursor-pointer shrink-0"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
