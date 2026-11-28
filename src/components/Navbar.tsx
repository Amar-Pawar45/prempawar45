import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  ShoppingBag,
  Menu,
  X,
  ChevronRight,
  Palette,
  Home,
  Sparkles,
  User,
} from 'lucide-react';
import { STUDIO_INFO, getWhatsAppUrl } from '../data/artworks';

interface NavbarProps {
  activeNav: string;
  onSelectNav: (id: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenCommission: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'featured', label: 'Paintings' },
  { id: 'new-arrivals', label: 'New Works' },
  { id: 'commission', label: 'Custom Order' },
  { id: 'footer', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeNav,
  onSelectNav,
  cartCount,
  onOpenCart,
  onOpenCommission,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('header');
      const offset = (header ? header.getBoundingClientRect().height : 68) + 40;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom < 80) {
        onSelectNav('footer');
        return;
      }

      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      onSelectNav(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onSelectNav]);

  const handleNavClick = (id: string) => {
    const wasMobileOpen = mobileOpen;
    onSelectNav(id);
    setMobileOpen(false);

    const scrollToTarget = () => {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        const header = document.querySelector('header');
        const headerOffset = header ? header.getBoundingClientRect().height + 8 : 72;
        const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    };

    if (wasMobileOpen) {
      setTimeout(scrollToTarget, 60);
    } else {
      scrollToTarget();
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#061512] text-stone-200 text-xs py-2 px-4 sm:px-6 lg:px-10 border-b border-[#D4AF37]/20">
        <div className="w-full max-w-[1600px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]" />
            </span>
            <p className="text-[11px] sm:text-xs font-medium tracking-wide text-[#F3D37A]/95 truncate">
              {STUDIO_INFO.announcement}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {/* 1st: Calling */}
            <a
              href={`tel:+${STUDIO_INFO.phoneRaw}`}
              title={`Call ${STUDIO_INFO.phoneDisplay}`}
              aria-label={`Call ${STUDIO_INFO.phoneDisplay}`}
              className="w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/[0.15] border border-white/10 hover:border-[#D4AF37]/50 flex items-center justify-center text-[#F3D37A] hover:scale-110 transition-all duration-200"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>

            {/* 2nd: WhatsApp */}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              title={`WhatsApp ${STUDIO_INFO.phoneDisplay}`}
              aria-label="WhatsApp Enquiry"
              className="w-7 h-7 rounded-full bg-white/[0.06] hover:bg-[#25D366]/20 border border-white/10 hover:border-[#25D366]/60 flex items-center justify-center text-[#25D366] hover:scale-110 transition-all duration-200"
            >
              <svg
                viewBox="0 0 32 32"
                fill="currentColor"
                className="w-3.5 h-3.5"
                aria-hidden="true"
              >
                <path d="M16.002 2.667C8.638 2.667 2.668 8.637 2.668 16c0 2.353.615 4.65 1.784 6.674L2.668 29.333l6.832-1.792A13.28 13.28 0 0 0 16.002 29.333c7.364 0 13.334-5.97 13.334-13.333S23.366 2.667 16.002 2.667zm7.756 18.815c-.325.915-1.908 1.751-2.633 1.86-.672.101-1.523.144-2.456-.153-.566-.18-1.292-.42-2.226-.823-3.916-1.691-6.473-5.637-6.669-5.897-.195-.26-1.592-2.118-1.592-4.041 0-1.922 1.007-2.867 1.364-3.257.358-.391.78-.488 1.04-.488.26 0 .52.002.748.013.24.012.562-.091.879.671.325.781 1.105 2.7 1.202 2.895.098.195.163.423.033.683-.13.26-.195.423-.391.651-.195.228-.411.509-.586.683-.195.195-.399.406-.171.797.228.39 1.012 1.67 2.173 2.705 1.492 1.331 2.751 1.744 3.142 1.939.39.195.618.163.846-.098.228-.26.975-1.138 1.235-1.528.26-.391.52-.325.878-.195.358.13 2.277 1.074 2.668 1.269.39.195.651.293.748.456.098.163.098.943-.227 1.858z" />
              </svg>
            </a>

            {/* 3rd: Instagram */}
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Instagram ${STUDIO_INFO.instagramHandle}`}
              aria-label={`Instagram ${STUDIO_INFO.instagramHandle}`}
              className="w-7 h-7 rounded-full bg-white/[0.06] hover:bg-pink-500/20 border border-white/10 hover:border-pink-400/60 flex items-center justify-center text-pink-400 hover:scale-110 transition-all duration-200"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* 4th: Email */}
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              title={`Email ${STUDIO_INFO.email}`}
              aria-label={`Email ${STUDIO_INFO.email}`}
              className="w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/[0.15] border border-white/10 hover:border-[#D4AF37]/50 flex items-center justify-center text-[#F3D37A] hover:scale-110 transition-all duration-200"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-30 transition-all duration-300 bg-[#091E1A]/95 backdrop-blur-md border-b border-white/10 py-3 sm:py-3.5">
        <div className="relative z-30 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand Logo & Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full p-0.5 bg-gradient-to-tr from-[#D4AF37] via-[#F3D37A] to-[#B8860B] shadow-lg group-hover:scale-105 transition-transform duration-300 shrink-0">
              <div className="w-full h-full rounded-full bg-[#091E1A] flex items-center justify-center border border-[#D4AF37]/30">
                <Palette className="w-4 h-4 sm:w-5 sm:h-5 text-[#F3D37A]" />
              </div>
            </div>
            <div>
              <div className="font-brand text-lg sm:text-2xl font-bold tracking-[0.12em] bg-gradient-to-r from-white via-[#F8E49E] to-[#D4AF37] bg-clip-text text-transparent group-hover:from-[#F3D37A] group-hover:to-white transition-all leading-tight">
                {STUDIO_INFO.brandName}
              </div>
              <div className="text-[9px] sm:text-[10px] text-[#D4AF37]/90 tracking-[0.22em] uppercase font-medium">
                {STUDIO_INFO.subBrand}
              </div>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-7 text-xs lg:text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#F3D37A] font-semibold'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-1 h-0.5 bg-[#D4AF37] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenCommission}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D37A] text-[#091E1A] text-xs font-bold whitespace-nowrap shrink-0 shadow-sm shadow-[#D4AF37]/25 hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
            >
              <span>Book Commission</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open Art Bag"
              className="relative p-2 rounded-full text-stone-200 hover:text-[#F3D37A] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#D4AF37] text-[#091E1A] text-[10px] font-bold flex items-center justify-center shadow"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
              className="md:hidden p-2 rounded-full text-stone-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Overlay Mobile Dropdown (does not shift page layout) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="md:hidden absolute top-full left-0 right-0 z-30 border-t border-white/10 border-b border-[#D4AF37]/25 bg-[#091E1A]/98 backdrop-blur-xl shadow-2xl"
            >
              <div className="px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#D4AF37]/15 text-[#F3D37A]'
                          : 'text-stone-200 hover:bg-white/5 active:bg-white/10'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-60" />
                    </button>
                  );
                })}
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenCommission();
                    }}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3D37A] text-[#091E1A] text-xs font-bold cursor-pointer active:scale-[0.99] transition-transform"
                  >
                    Book Custom Commission
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-Viewport Backdrop for Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="md:hidden fixed inset-0 z-20 bg-black/50 backdrop-blur-[2px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Fixed Floating Mobile Bottom Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[88%] max-w-xs bg-[#091E1A]/95 backdrop-blur-xl border border-[#D4AF37]/25 rounded-full p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.4)] flex items-center justify-between"
      >
        {[
          { id: 'home', icon: Home, label: 'Home', action: () => handleNavClick('home') },
          { id: 'featured', icon: Sparkles, label: 'Originals', action: () => handleNavClick('featured') },
          { id: 'bag', icon: ShoppingBag, label: 'Bag', action: onOpenCart },
          { id: 'commission', icon: User, label: 'Commission', action: onOpenCommission },
        ].map((btn) => {
          const Icon = btn.icon;
          const isActive = activeNav === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={btn.action}
              aria-label={btn.label}
              className={`relative flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200 ${
                isActive
                  ? 'bg-[#F3D37A] text-[#091E1A] scale-105 shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {btn.id === 'bag' && cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-emerald-400" />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
};
