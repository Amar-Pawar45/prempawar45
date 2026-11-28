import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface CommissionCTAProps {
  onOpenCommission: () => void;
}

const PERKS = [
  'Photo-to-canvas progress updates at every stage',
  'Custom dimensions, framing & palette matching',
  'Single & double-sided personalised Antarpats',
  'Insured Pan-India protective tube & crate shipping',
];

export const CommissionCTA: React.FC<CommissionCTAProps> = ({ onOpenCommission }) => {
  return (
    <section id="commission" className="py-16 sm:py-20 relative overflow-hidden bg-gallery-ivory scroll-mt-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="relative rounded-3xl p-8 sm:p-12 lg:p-14 bg-[#FFFDF9]/95 backdrop-blur-xl border border-[#DFD6C5] shadow-[0_25px_60px_-15px_rgba(15,61,52,0.14)] flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden"
        >
          {/* Top Hairline Champagne Gold Gradient & Soft Ambient Orbs */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#0F3D34]/10 blur-3xl pointer-events-none" />

          {/* Left Column */}
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#8A6D11] text-[11px] font-bold tracking-widest uppercase mb-4">
              FOR COLLECTORS, WEDDINGS &amp; BESPOKE GIFTING
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#132A24] leading-tight mb-4">
              Commission Prem Art for{' '}
              <span className="bg-gradient-to-r from-[#9A7B16] via-[#C59B27] to-[#7A5F0B] bg-clip-text text-transparent">
                Custom On-Demand Art
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#5C665A] leading-relaxed mb-6">
              Share your idea, dimensions, or reference photo—our studio will craft a bespoke
              painting, Shubh Vivah Antarpat, or portrait sketch tailored to your vision.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PERKS.map((perk) => (
                <div key={perk} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-[#132A24]">
                    {perk}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Action Button */}
          <div className="relative z-10 flex flex-col gap-3.5 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={onOpenCommission}
              className="group inline-flex items-center justify-center gap-2.5 rounded-2xl px-8 py-4 bg-gradient-to-r from-[#D4AF37] via-[#F3D37A] to-[#D4AF37] text-[#091E1A] font-bold text-sm shadow-xl shadow-[#D4AF37]/25 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
            >
              <span>Start Custom Commission</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
