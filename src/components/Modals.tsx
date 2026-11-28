import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Sparkles,
  ArrowRight,
  Frame,
  MessageCircle,
  ChevronDown,
  Check,
} from 'lucide-react';
import { STUDIO_INFO, getWhatsAppUrl, type ArtworkItem } from '../data/artworks';

const ARTWORK_TYPE_OPTIONS = [
  {
    value: 'Heritage / Chhatrapati Shivaji Maharaj Painting (Custom Size)',
    label: 'Heritage / Chhatrapati Shivaji Maharaj Painting',
    tag: 'Custom Size',
  },
  {
    value: 'Custom Portrait / Figurative Oil Painting (From ₹5,000)',
    label: 'Custom Portrait / Figurative Oil Painting',
    tag: 'From ₹5,000',
  },
  {
    value: 'Seven Horses / Royal Tusker Vastu Painting (Custom Size)',
    label: 'Seven Horses / Royal Tusker Vastu Painting',
    tag: 'Custom Size',
  },
  {
    value: 'Custom Nature & Landscape Painting (Watercolor / Oil)',
    label: 'Custom Nature & Landscape Painting',
    tag: 'Watercolor / Oil',
  },
  {
    value: 'Contemporary / Folk Motif Custom Canvas',
    label: 'Contemporary / Folk Motif Custom Canvas',
    tag: 'Bespoke',
  },
  {
    value: 'Customised Wedding Antarpat (Single / Double-Sided)',
    label: 'Customised Wedding Antarpat',
    tag: 'Single / Double',
  },
  {
    value: 'Custom Pencil / Stippling Portrait Sketch',
    label: 'Custom Pencil / Stippling Portrait Sketch',
    tag: 'Handmade',
  },
  {
    value: 'Other',
    label: 'Other (Specify Your Custom Idea)',
    tag: 'Custom',
  },
];

export interface CartItem {
  artwork: ArtworkItem;
  quantity: number;
}

/* 1. Custom Commission Modal -> Direct WhatsApp with Customer + Custom Order Details */
interface CommissionModalProps {
  isOpen: boolean;
  initialCategory?: string;
  onClose: () => void;
}

export const CommissionModal: React.FC<CommissionModalProps> = ({
  isOpen,
  initialCategory = 'Heritage / Chhatrapati Shivaji Maharaj Painting (Custom Size)',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialCategory);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [otherType, setOtherType] = useState('');
  const [sizeNotes, setSizeNotes] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialCategory) setService(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedCategory =
      service === 'Other'
        ? `Other — ${otherType.trim() || 'Custom Idea'}`
        : service;

    const msg = [
      `*Custom Art Commission Enquiry — ${STUDIO_INFO.brandName}*`,
      `Customer Name: ${name}`,
      `Mobile / WhatsApp: ${phone}`,
      `Artwork Category: ${resolvedCategory}`,
      `Size / Customisation Details: ${sizeNotes || 'Will share details on chat'}`,
    ].join('\n');

    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm overflow-y-auto flex items-start sm:items-center justify-center p-4 py-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#FFFDF9] border border-[#DFD6C5] shadow-2xl my-auto"
          >
            <div className="bg-[#091E1A] rounded-t-3xl px-6 py-4 flex items-center justify-between border-b border-[#D4AF37]/25">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  CUSTOM COMMISSION • WHATSAPP {STUDIO_INFO.phoneShort}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-0.5">
                  Book Your Custom Artwork
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#132A24] mb-1">
                    Your Name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Avinash Kulkarni"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEBE] text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#132A24] mb-1">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEBE] text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div ref={dropdownRef} className="relative">
                <label className="block text-xs font-bold text-[#132A24] mb-1">
                  Custom Artwork Type *
                </label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    dropdownOpen
                      ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/20'
                      : 'border-[#D8CEBE] hover:border-[#D4AF37]'
                  }`}
                >
                  <span className="truncate font-medium text-[#132A24]">
                    {ARTWORK_TYPE_OPTIONS.find((o) => o.value === service)?.label ?? service}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#6B705C] shrink-0 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180 text-[#9A7B16]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 right-0 mt-1.5 z-40 rounded-2xl bg-[#091E1A] border border-[#D4AF37]/45 shadow-[0_20px_50px_rgba(0,0,0,0.45)] max-h-80 overflow-y-auto scrollbar-none"
                    >
                      <div className="p-1.5 space-y-0.5">
                        {ARTWORK_TYPE_OPTIONS.map((opt) => {
                          const isSelected = service === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                setService(opt.value);
                                setDropdownOpen(false);
                              }}
                              className={`w-full px-3 py-2 rounded-xl text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#D4AF37]/20 text-[#F3D37A] font-semibold'
                                  : 'text-stone-200 hover:bg-white/10'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                    isSelected ? 'bg-[#F3D37A]' : 'bg-[#D4AF37]/50'
                                  }`}
                                />
                                <span className="text-xs sm:text-[13px] leading-snug truncate">
                                  {opt.label}
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#F3D37A] font-medium">
                                  {opt.tag}
                                </span>
                                {isSelected && (
                                  <Check className="w-3.5 h-3.5 text-[#F3D37A]" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <AnimatePresence>
                {service === 'Other' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <label className="block text-xs font-bold text-[#132A24] mb-1">
                      Specify Custom Artwork Type *
                    </label>
                    <input
                      required
                      value={otherType}
                      onChange={(e) => setOtherType(e.target.value)}
                      placeholder="e.g. Wall Mural, God Painting, Pet Portrait, Couple Canvas..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEBE] text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label className="block text-xs font-bold text-[#132A24] mb-1">
                  Preferred Size, Couple Names &amp; Customisation Details *
                </label>
                <textarea
                  required
                  rows={3}
                  value={sizeNotes}
                  onChange={(e) => setSizeNotes(e.target.value)}
                  placeholder="Share canvas size, couple names for Antarpat, or portrait details..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEBE] text-sm focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#1FB858] text-white font-bold text-sm shadow-lg shadow-[#25D366]/25 hover:-translate-y-0.5 transition-all cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Commission Enquiry on WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 2. Artwork Detail Modal -> Bag-First Flow */
interface ArtworkDetailModalProps {
  artwork: ArtworkItem | null;
  onClose: () => void;
  onAddToCart: (artwork: ArtworkItem) => void;
  onCommissionSimilar: (artwork: ArtworkItem) => void;
}

export const ArtworkDetailModal: React.FC<ArtworkDetailModalProps> = ({
  artwork,
  onClose,
  onAddToCart,
  onCommissionSimilar,
}) => {
  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl bg-[#FFFDF9] border border-[#DFD6C5] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
          >
            <div className="bg-[#091E1A] aspect-[3/4] md:aspect-auto flex items-center justify-center overflow-hidden">
              {artwork.image ? (
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-8 text-center text-[#F3D37A] flex flex-col items-center">
                  <Frame className="w-12 h-12 mb-3 text-[#D4AF37]" />
                  <p className="font-serif text-lg font-bold">{artwork.categoryLabel}</p>
                  <p className="text-xs text-stone-400 mt-1">
                    Custom painting slot — image coming soon
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#D4AF37]/15 text-[#8A6D11] text-[10px] font-bold uppercase tracking-wider">
                    {artwork.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#132A24] mt-3 leading-snug">
                  {artwork.title}
                </h3>
                <p className="text-xs text-[#6B705C] mt-1">{artwork.mediumSize}</p>

                <div className="flex items-baseline gap-2 mt-4 pb-4 border-b border-[#E6DFD3]">
                  <span className="text-xs font-semibold text-[#6B705C]">
                    {artwork.pricePrefix}
                  </span>
                  <span className="text-2xl font-extrabold text-[#132A24]">
                    ₹{artwork.price.toLocaleString('en-IN')}
                  </span>
                  {artwork.mrp && (
                    <span className="text-sm text-stone-400 line-through">
                      ₹{artwork.mrp.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#4A554C] leading-relaxed mt-4">
                  {artwork.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {artwork.specs.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF6EE] border border-[#E6DFD3] text-xs font-medium text-[#132A24]"
                    >
                      <Sparkles className="w-3 h-3 text-[#B8860B]" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(artwork);
                    onClose();
                  }}
                  className="w-full py-3 rounded-xl bg-[#0F3D34] hover:bg-[#091E1A] text-white font-bold text-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-[#F3D37A]" />
                  <span>Add Painting to Bag &amp; Enquire</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onCommissionSimilar(artwork);
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3D37A] text-[#091E1A] font-bold text-sm cursor-pointer"
                >
                  Customise Size / Personalisation
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 3. Slide-Over Art Bag Drawer -> Collects Customer Name & Number, sends ALL listed paintings to WhatsApp */
interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearCart?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNote, setCustomerNote] = useState('');

  const total = items.reduce((sum, item) => sum + item.artwork.price * item.quantity, 0);

  const handleBagEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const paintingsList = items
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.artwork.title}*\n   Category: ${item.artwork.categoryLabel}\n   Medium/Size: ${item.artwork.mediumSize}\n   Qty: ${item.quantity} × ${item.artwork.pricePrefix} ₹${item.artwork.price.toLocaleString('en-IN')}`,
      )
      .join('\n\n');

    const message = [
      `*New Painting Order Enquiry — ${STUDIO_INFO.brandName}*`,
      ``,
      `*Customer Details:*`,
      `Name: ${customerName}`,
      `Mobile / WhatsApp: ${customerPhone}`,
      customerNote ? `City / Note: ${customerNote}` : '',
      ``,
      `*Selected Paintings (${items.reduce((s, i) => s + i.quantity, 0)} items):*`,
      paintingsList,
      ``,
      `*Estimated Total:* ₹${total.toLocaleString('en-IN')}`,
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FFFDF9] h-full flex flex-col shadow-2xl border-l border-[#DFD6C5]"
          >
            <div className="px-6 py-4 bg-[#091E1A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#F3D37A]" />
                <h3 className="font-serif text-lg font-bold">
                  Art Bag ({items.reduce((s, i) => s + i.quantity, 0)})
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#FAF6EE] border border-[#E6DFD3] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#6B705C]" />
                  </div>
                  <p className="font-serif text-xl font-bold text-[#132A24]">
                    Your art bag is empty
                  </p>
                  <p className="text-xs text-[#6B705C] mt-1 mb-6 max-w-xs">
                    Add any painting or artwork to your bag first, then send your complete
                    order enquiry directly on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full bg-[#0F3D34] text-white text-xs font-bold tracking-wider uppercase cursor-pointer"
                  >
                    Explore Gallery
                  </button>
                </div>
              ) : (
                items.map(({ artwork, quantity }) => (
                  <div
                    key={artwork.id}
                    className="flex gap-3.5 p-3 rounded-2xl bg-white border border-[#E6DFD3]"
                  >
                    <div className="w-16 h-20 rounded-xl overflow-hidden bg-[#FAF6EE] shrink-0 flex items-center justify-center">
                      {artwork.image ? (
                        <img
                          src={artwork.image}
                          alt={artwork.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Frame className="w-6 h-6 text-[#B8860B]" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-sm font-bold text-[#132A24] truncate">
                        {artwork.title}
                      </h4>
                      <p className="text-[11px] text-[#6B705C] truncate">
                        {artwork.categoryLabel}
                      </p>
                      <p className="text-xs font-bold text-[#0F3D34] mt-0.5">
                        {artwork.pricePrefix} ₹{artwork.price.toLocaleString('en-IN')}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center gap-2 border border-[#D8CEBE] rounded-lg px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(artwork.id, -1)}
                            className="p-0.5 text-[#132A24] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(artwork.id, 1)}
                            className="p-0.5 text-[#132A24] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(artwork.id)}
                          className="text-stone-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <form
                onSubmit={handleBagEnquiry}
                className="p-5 border-t border-[#E6DFD3] bg-white space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#F0EAE0]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#6B705C]">
                    Estimated Total
                  </span>
                  <span className="text-xl font-extrabold text-[#132A24]">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#D8CEBE] text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                  <input
                    required
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Mobile / WhatsApp *"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#D8CEBE] text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <input
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="City or customisation note (optional)"
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#D8CEBE] text-xs focus:outline-none focus:border-[#D4AF37]"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#1FB858] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/25 cursor-pointer transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Bag Enquiry on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 4. Icon-Only Floating WhatsApp Logo Button (Bottom-Right) */
export const FloatingWhatsAppButton: React.FC = () => (
  <a
    href={getWhatsAppUrl(
      'Hello! I visited Prem Art and would like to enquire about a painting / custom artwork.',
    )}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-22 sm:bottom-6 right-3.5 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white shadow-[0_8px_28px_rgba(37,211,102,0.45)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
  >
    <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className="w-6 h-6 sm:w-7 sm:h-7 relative z-10"
      aria-hidden="true"
    >
      <path d="M16.002 2.667C8.638 2.667 2.668 8.637 2.668 16c0 2.353.615 4.65 1.784 6.674L2.668 29.333l6.832-1.792A13.28 13.28 0 0 0 16.002 29.333c7.364 0 13.334-5.97 13.334-13.333S23.366 2.667 16.002 2.667zm7.756 18.815c-.325.915-1.908 1.751-2.633 1.86-.672.101-1.523.144-2.456-.153-.566-.18-1.292-.42-2.226-.823-3.916-1.691-6.473-5.637-6.669-5.897-.195-.26-1.592-2.118-1.592-4.041 0-1.922 1.007-2.867 1.364-3.257.358-.391.78-.488 1.04-.488.26 0 .52.002.748.013.24.012.562-.091.879.671.325.781 1.105 2.7 1.202 2.895.098.195.163.423.033.683-.13.26-.195.423-.391.651-.195.228-.411.509-.586.683-.195.195-.399.406-.171.797.228.39 1.012 1.67 2.173 2.705 1.492 1.331 2.751 1.744 3.142 1.939.39.195.618.163.846-.098.228-.26.975-1.138 1.235-1.528.26-.391.52-.325.878-.195.358.13 2.277 1.074 2.668 1.269.39.195.651.293.748.456.098.163.098.943-.227 1.858z" />
    </svg>
  </a>
);
