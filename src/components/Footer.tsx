import React from 'react';
import { Palette, Award, Truck, ShieldCheck, MapPin, Mail, Phone, ArrowRight } from 'lucide-react';
import { STUDIO_INFO, getWhatsAppUrl, type ArtworkCategory } from '../data/artworks';

interface FooterProps {
  onSelectCategory: (cat: ArtworkCategory) => void;
  onOpenCommission: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenCommission,
}) => {
  const jumpToCatalog = (cat: ArtworkCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('featured');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      id="footer"
      className="bg-[#061512] text-stone-300 pt-16 pb-24 md:pb-12 border-t border-[#D4AF37]/20 scroll-mt-20"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Tier 1: 3-Column Glassmorphic Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-white/10">
          {[
            {
              icon: ShieldCheck,
              title: '100% Handmade Artistry',
              desc: 'Every canvas, Antarpat & sketch is crafted by hand—never printed.',
            },
            {
              icon: Award,
              title: 'Direct Studio Pricing',
              desc: 'Transparent starting rates from ₹1,500 with custom size flexibility.',
            },
            {
              icon: Truck,
              title: 'Pan-India Safe Dispatch',
              desc: 'Moisture-sealed, shockproof packaging delivered across India.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-white/[0.03] border border-white/10 hover:border-[#D4AF37]/35 rounded-2xl p-5 flex items-start gap-4 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#F3D37A]" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tier 2: 5-Column Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-[#D4AF37] to-[#F3D37A]">
                <div className="w-full h-full rounded-full bg-[#061512] flex items-center justify-center">
                  <Palette className="w-5 h-5 text-[#F3D37A]" />
                </div>
              </div>
              <div>
                <div className="font-brand text-lg sm:text-xl font-bold tracking-[0.12em] bg-gradient-to-r from-white via-[#F8E49E] to-[#D4AF37] bg-clip-text text-transparent">
                  {STUDIO_INFO.brandName}
                </div>
                <div className="text-[10px] text-[#D4AF37] tracking-[0.2em] uppercase">
                  {STUDIO_INFO.tagline}
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm mb-5">
              Dedicated to transforming cherished memories, sacred devotion, and wedding
              traditions into heirloom-quality handmade paintings, Antarpats, and sketches.
            </p>
            <button
              type="button"
              onClick={onOpenCommission}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D37A] text-[#091E1A] text-xs font-bold shadow-lg shadow-[#D4AF37]/20 hover:scale-105 transition-transform cursor-pointer"
            >
              <span>Request Custom Artwork</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4">
              NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#home" className="hover:text-[#F3D37A] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCatalog('all')}
                  className="hover:text-[#F3D37A] transition-colors cursor-pointer"
                >
                  All Artworks
                </button>
              </li>
              <li>
                <a href="#commission" className="hover:text-[#F3D37A] transition-colors">
                  Custom Commissions
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCommission}
                  className="text-[#F3D37A] hover:text-white font-medium transition-colors cursor-pointer"
                >
                  100% Handmade Guarantee
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4">
              COLLECTIONS
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCatalog('figurative')}
                  className="hover:text-[#F3D37A] transition-colors cursor-pointer"
                >
                  Heritage &amp; Figurative
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCatalog('landscapes')}
                  className="hover:text-[#F3D37A] transition-colors cursor-pointer"
                >
                  Nature &amp; Landscapes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCatalog('wildlife')}
                  className="hover:text-[#F3D37A] transition-colors cursor-pointer"
                >
                  Wildlife &amp; Vastu Art
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCatalog('contemporary')}
                  className="hover:text-[#F3D37A] transition-colors cursor-pointer"
                >
                  Contemporary &amp; Folk
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4">
              STUDIO &amp; CONTACT
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-stone-300">{STUDIO_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`tel:+${STUDIO_INFO.phoneRaw}`}
                  className="text-[#F3D37A] hover:text-white font-semibold transition-colors"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  className="w-4 h-4 text-[#25D366] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M16.002 2.667C8.638 2.667 2.668 8.637 2.668 16c0 2.353.615 4.65 1.784 6.674L2.668 29.333l6.832-1.792A13.28 13.28 0 0 0 16.002 29.333c7.364 0 13.334-5.97 13.334-13.333S23.366 2.667 16.002 2.667zm7.756 18.815c-.325.915-1.908 1.751-2.633 1.86-.672.101-1.523.144-2.456-.153-.566-.18-1.292-.42-2.226-.823-3.916-1.691-6.473-5.637-6.669-5.897-.195-.26-1.592-2.118-1.592-4.041 0-1.922 1.007-2.867 1.364-3.257.358-.391.78-.488 1.04-.488.26 0 .52.002.748.013.24.012.562-.091.879.671.325.781 1.105 2.7 1.202 2.895.098.195.163.423.033.683-.13.26-.195.423-.391.651-.195.228-.411.509-.586.683-.195.195-.399.406-.171.797.228.39 1.012 1.67 2.173 2.705 1.492 1.331 2.751 1.744 3.142 1.939.39.195.618.163.846-.098.228-.26.975-1.138 1.235-1.528.26-.391.52-.325.878-.195.358.13 2.277 1.074 2.668 1.269.39.195.651.293.748.456.098.163.098.943-.227 1.858z" />
                </svg>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-emerald-200 font-medium transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-pink-400 shrink-0"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-300 hover:text-pink-200 font-medium transition-colors"
                >
                  {STUDIO_INFO.instagramHandle}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="hover:text-[#F3D37A] transition-colors break-all"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Tier 3: Bottom Copyright Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>© 2026 {STUDIO_INFO.brandName}. All rights reserved.</p>
          <p>100% Handmade Creations • Pan-India Delivery</p>
        </div>
      </div>
    </footer>
  );
};
