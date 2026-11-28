import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { PromoCarousel } from './components/PromoCarousel';
import { ArtworkCard } from './components/ArtworkCard';
import { CommissionCTA } from './components/CommissionCTA';
import { Footer } from './components/Footer';
import {
  CommissionModal,
  ArtworkDetailModal,
  CartDrawer,
  FloatingWhatsAppButton,
  type CartItem,
} from './components/Modals';
import { ARTWORKS, type ArtworkCategory, type ArtworkItem } from './data/artworks';

const FILTER_TABS: { id: ArtworkCategory; label: string }[] = [
  { id: 'all', label: 'All Paintings' },
  { id: 'figurative', label: 'Heritage & Figurative' },
  { id: 'landscapes', label: 'Nature & Landscapes' },
  { id: 'wildlife', label: 'Wildlife & Vastu' },
  { id: 'contemporary', label: 'Contemporary & Folk' },
];

export const App: React.FC = () => {
  const [activeNav, setActiveNav] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<ArtworkCategory>('all');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [commissionPreset, setCommissionPreset] = useState<string | undefined>(undefined);
  const [detailArtwork, setDetailArtwork] = useState<ArtworkItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2600);
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const addToCart = (artwork: ArtworkItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.artwork.id === artwork.id);
      if (existing) {
        return prev.map((i) =>
          i.artwork.id === artwork.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { artwork, quantity: 1 }];
    });
    showToast(`Added "${artwork.title}" to Art Bag`);
    setCartOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.artwork.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.artwork.id !== id));
  };

  const openCommission = (preset?: string) => {
    setCommissionPreset(preset);
    setCommissionOpen(true);
  };

  const featuredArtworks = useMemo(() => {
    return selectedCategory === 'all'
      ? ARTWORKS
      : ARTWORKS.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const newArrivalArtworks = useMemo(
    () => ARTWORKS.filter((a) => a.isNewArrival),
    [],
  );

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#132A24]">
      <Navbar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenCommission={() => openCommission()}
      />

      <main className="flex-1">
        {/* Section 1: Hero Section with Category Highlights */}
        <HeroSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenCommission={() => openCommission()}
          onExploreGallery={() => {
            const el = document.getElementById('featured');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />

        {/* Section 3: 4-Column Trust & Value Strip */}
        <TrustStrip />

        {/* Section 4: Promotional Highlight Carousel Banner */}
        <div className="bg-gallery-ivory">
          <PromoCarousel onExploreCategory={setSelectedCategory} />
        </div>

        {/* Section 5: Featured Paintings & Custom Creations Grid */}
        <section id="featured" className="py-12 sm:py-16 bg-white scroll-mt-20">
          <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B16]">
                    FLAGSHIP STUDIO COLLECTION
                  </span>
                  <span className="w-8 h-[1.5px] bg-[#D4AF37]/60" />
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#132A24]">
                  Featured Paintings &amp; Creations
                </h2>
                <p className="text-sm text-[#6B705C] mt-1">
                  Add any painting to your Art Bag to send a complete WhatsApp order enquiry.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F3D34] hover:text-[#9A7B16] transition-colors cursor-pointer w-fit"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-4 mb-6">
              {FILTER_TABS.map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#091E1A] text-[#F3D37A] shadow-md'
                        : 'bg-[#FAF6EE] text-[#4A554C] border border-[#E6DFD3] hover:border-[#D4AF37]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* 4-Column Responsive Artwork Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {featuredArtworks.map((art, idx) => (
                <ArtworkCard
                  key={art.id}
                  artwork={art}
                  index={idx}
                  isWishlisted={wishlist.includes(art.id)}
                  onToggleWishlist={toggleWishlist}
                  onViewDetails={setDetailArtwork}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: New Arrivals & Custom Commissions */}
        <section
          id="new-arrivals"
          className="py-12 sm:py-20 bg-[#F4EFE6]/60 border-t border-[#E6DFD3] scroll-mt-20"
        >
          <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B16]">
                    FRESH FROM THE EASEL
                  </span>
                  <span className="w-8 h-[1.5px] bg-[#D4AF37]/60" />
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#132A24]">
                  New Arrivals &amp; Custom Slots
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openCommission()}
                className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F3D34] hover:text-[#9A7B16] transition-colors cursor-pointer w-fit"
              >
                <span>Request Custom Artwork</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {newArrivalArtworks.map((art, idx) => (
                <ArtworkCard
                  key={art.id}
                  artwork={art}
                  index={idx}
                  isWishlisted={wishlist.includes(art.id)}
                  onToggleWishlist={toggleWishlist}
                  onViewDetails={setDetailArtwork}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Custom Commission Partner CTA Card */}
        <CommissionCTA onOpenCommission={() => openCommission()} />
      </main>

      <Footer
        onSelectCategory={setSelectedCategory}
        onOpenCommission={() => openCommission()}
      />

      {/* Icon-Only Floating WhatsApp Button */}
      <FloatingWhatsAppButton />

      {/* Custom Commission Modal */}
      <CommissionModal
        isOpen={commissionOpen}
        initialCategory={commissionPreset}
        onClose={() => setCommissionOpen(false)}
      />

      {/* Artwork Detail Modal */}
      <ArtworkDetailModal
        artwork={detailArtwork}
        onClose={() => setDetailArtwork(null)}
        onAddToCart={addToCart}
        onCommissionSimilar={(art) => openCommission(art.categoryLabel)}
      />

      {/* Art Bag Drawer (with Customer Details -> WhatsApp Enquiry) */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#091E1A] text-white text-xs font-semibold shadow-xl border border-[#D4AF37]/40 flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
