"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { Play, X, Sparkles, Award, Film } from "lucide-react";

export default function Showreel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="showreel" className="py-20 md:py-32 bg-matte-black text-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <span className="w-2 h-2 rounded-full bg-champagne animate-ping"></span>
              <span className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold text-champagne">
                The Master Showreel
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory">
              Cinematic Vision in Motion
            </h2>
          </div>

          <div className="flex items-center space-x-6 text-xs text-ivory/60">
            <div className="flex items-center space-x-2">
              <Film size={16} className="text-champagne" />
              <span>4K Cinema Production</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award size={16} className="text-champagne" />
              <span>Editorial Color Graded</span>
            </div>
          </div>
        </div>

        {/* Cinematic Theater Player Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          onClick={() => setIsOpen(true)}
          className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.9)] bg-black group cursor-pointer"
        >
          {/* Cover Poster Image */}
          <Image
            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop"
            alt="Director Master Showreel"
            fill
            quality={85}
            priority={false}
            className="object-cover opacity-80 transition-transform duration-1000 group-hover:scale-105"
          />

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40 pointer-events-none" />

          {/* Center Play Button */}
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-champagne text-matte-black flex items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.5)] group-hover:scale-110 transition-transform duration-300">
              <Play size={32} fill="currentColor" className="ml-1.5" />
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-20">
            <div className="flex items-center space-x-3">
              <span className="text-xs uppercase tracking-widest text-ivory font-semibold bg-black/70 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/15">
                Play Director&apos;s Showreel (4K)
              </span>
            </div>

            <div className="hidden sm:flex items-center space-x-3 bg-black/70 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/15 text-xs">
              <Sparkles size={14} className="text-champagne" />
              <span className="tracking-wider uppercase text-[10px] text-ivory/90">Director&apos;s Cut • 2026</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Fullscreen Video Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="fixed top-6 right-6 z-60 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-ivory hover:text-champagne hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-champagne/30 bg-black shadow-2xl"
            >
              <iframe
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&modestbranding=1&rel=0"
                title="The Perspective Story Showreel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
