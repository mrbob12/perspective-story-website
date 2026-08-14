"use client";

import { motion } from "framer-motion";

const brands = [
  "TAJ HOTELS & PALACES",
  "THE OBEROI",
  "MARRIOTT LUXURY",
  "SONY ALPHA CINEMA",
  "DJI PRO CREATIVE",
  "VOGUE WEDDINGS",
  "ZEISS CINEMA OPTICS",
];

export default function ClientTrust() {
  return (
    <section className="py-12 bg-black/40 border-y border-white/5 text-ivory/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-4 text-center">
        <span className="text-[9px] uppercase tracking-[0.35em] text-champagne/70 font-semibold">
          Trusted by Luxury Venues, Brands & Worldwide Couples
        </span>
      </div>

      <div className="relative w-full flex overflow-x-hidden py-4">
        {/* Infinite Marquee Animation */}
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
          className="flex space-x-12 sm:space-x-20 whitespace-nowrap will-change-transform"
        >
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={i}
              className="font-serif text-sm sm:text-base tracking-[0.25em] text-ivory/40 hover:text-champagne transition-colors cursor-default"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
