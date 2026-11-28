import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Truck, Palette } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: '100% Handmade',
    subtitle: 'Original Studio Craft',
    boxClass: 'bg-[#D4AF37]/15 text-[#9A7B16]',
  },
  {
    icon: Award,
    title: 'Archival Pigments',
    subtitle: 'Museum-Grade Longevity',
    boxClass: 'bg-[#0F3D34]/10 text-[#0F3D34]',
  },
  {
    icon: Truck,
    title: 'Pan-India Dispatch',
    subtitle: 'Insured Safe Packaging',
    boxClass: 'bg-emerald-100 text-emerald-800',
  },
  {
    icon: Palette,
    title: 'Custom On Demand',
    subtitle: 'Portraits, Antarpat & Gods',
    boxClass: 'bg-[#D4AF37]/15 text-[#9A7B16]',
  },
];

export const TrustStrip: React.FC = () => {
  return (
    <section className="bg-[#FAF7F2] border-b border-[#E6DFD3] py-6">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                className="flex items-center gap-3.5 group"
              >
                <div
                  className={`rounded-xl p-2.5 shrink-0 ${item.boxClass} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#132A24] leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#6B705C] mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
