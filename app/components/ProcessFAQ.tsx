"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, Sparkles, Compass, Camera, Film } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery & Vision Alignment",
    description: "Every legacy begins with conversation. We learn your love story, rituals, family dynamics, and visual preferences to curate a personalized roadmap.",
    icon: <Sparkles className="w-5 h-5 text-champagne" />,
  },
  {
    number: "02",
    title: "Moodboard & Style Direction",
    description: "From romantic sunset lighting to editorial color palettes and attire synergy, we craft moodboards ensuring every frame feels magazine-worthy.",
    icon: <Compass className="w-5 h-5 text-champagne" />,
  },
  {
    number: "03",
    title: "The Celebration & Unfiltered Art",
    description: "Our discrete, high-caliber crew captures every quiet tear, joyful burst of laughter, and grand celebration using cutting-edge 4K cinema cameras and drones.",
    icon: <Camera className="w-5 h-5 text-champagne" />,
  },
  {
    number: "04",
    title: "Heirloom Delivery & Color Grading",
    description: "Master colorists and sound designers shape your cinematic film, accompanied by hand-bound Italian leather photobooks created to last generations.",
    icon: <Film className="w-5 h-5 text-champagne" />,
  },
];

const faqs = [
  {
    q: "How far in advance should we reserve our wedding dates?",
    a: "Because we commit to an exclusive number of weddings each season to guarantee uncompromising artistic attention, we recommend booking 4 to 9 months ahead of your wedding date.",
  },
  {
    q: "Do you travel across India and internationally for destination weddings?",
    a: "Absolutely. We are based in Maharashtra (Nagpur, Mumbai, Pune) and regularly document destination celebrations across Jaipur, Udaipur, Goa, Kerala, and international destinations.",
  },
  {
    q: "What is your typical turnaround timeline for deliverables?",
    a: "We deliver a curated Same-Day / 48-Hour Instagram Teaser reel so you can share your joy immediately. The complete fine-art digital gallery is delivered within 4–6 weeks, and full-length feature films within 8–10 weeks.",
  },
  {
    q: "Can we customize our photography and filmmaking package?",
    a: "Yes. Every wedding has its own unique cadence. We tailor our crew size (candid specialists, traditional masters, drone cinematographers, lighting directors) precisely to your itinerary.",
  },
  {
    q: "Do you provide raw unedited footage and high-resolution files?",
    a: "Yes, all high-resolution color-graded photographs and full-length documentary multicam coverage of rituals and performances are delivered via private cloud vaults and archival hard drives.",
  },
];

export default function ProcessFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="process" className="py-20 md:py-36 bg-matte-black text-ivory relative overflow-hidden">
      {/* Background subtle radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-champagne/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section 1: The Creative Journey */}
        <div className="mb-28 md:mb-36">
          <div className="text-center mb-16 md:mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center space-x-4 mb-4"
            >
              <div className="h-[1px] w-8 bg-champagne/40"></div>
              <span className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold text-champagne">The Experience</span>
              <div className="h-[1px] w-8 bg-champagne/40"></div>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-wide text-ivory mb-4"
            >
              How We Preserve Your Story
            </motion.h2>
            <p className="text-ivory/60 max-w-xl mx-auto text-sm md:text-base font-sans">
              From our first consultation to the moment you open your heirloom album, our process is seamless, collaborative, and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="bg-white/[0.02] border border-white/5 hover:border-champagne/30 rounded-2xl p-6 md:p-8 relative group transition-all duration-500 hover:-translate-y-1.5"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="font-serif text-3xl md:text-4xl text-champagne/40 group-hover:text-champagne transition-colors font-light">
                    {step.number}
                  </span>
                  <div className="p-2.5 rounded-full bg-white/5 border border-white/10 group-hover:border-champagne/40 transition-colors">
                    {step.icon}
                  </div>
                </div>
                <h3 className="font-serif text-lg md:text-xl text-ivory mb-3 group-hover:text-champagne transition-colors">
                  {step.title}
                </h3>
                <p className="text-ivory/70 text-xs md:text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 2: Frequently Asked Questions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-[1px] w-8 bg-champagne"></div>
              <span className="uppercase tracking-widest text-[10px] md:text-xs font-semibold text-champagne">Common Questions</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.2] mb-6">
              Everything you need to know.
            </h2>
            <p className="text-ivory/70 text-sm md:text-base leading-relaxed mb-8">
              Have specific questions about dates, destinations, or cinematic gear? We are always here to walk you through the details.
            </p>
            <a 
              href="#contact"
              className="inline-flex items-center space-x-3 px-6 py-3.5 rounded-full border border-champagne/40 text-champagne text-xs uppercase tracking-widest font-semibold hover:bg-champagne hover:text-matte-black transition-all duration-300"
            >
              <span>Ask a Custom Question</span>
              <span>→</span>
            </a>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`border rounded-xl transition-colors duration-300 overflow-hidden ${
                    isOpen ? "bg-white/[0.04] border-champagne/40" : "bg-white/[0.01] border-white/5 hover:border-white/15"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 px-6 flex justify-between items-center text-left gap-4"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-base md:text-lg text-ivory tracking-wide font-medium">
                      {faq.q}
                    </span>
                    <span className="shrink-0 p-1 rounded-full bg-white/5 text-champagne">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-6 pb-6 pt-1 text-ivory/70 text-xs md:text-sm leading-relaxed border-t border-white/5">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
