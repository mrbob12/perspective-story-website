"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  return (
    <section id="contact" className="py-20 md:py-40 bg-matte-black text-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Text Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center space-x-4 mb-4 md:mb-6">
              <div className="h-[1px] w-8 md:w-12 bg-champagne"></div>
              <span className="uppercase tracking-widest text-[10px] md:text-xs font-semibold text-champagne">Inquire</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl mb-6 md:mb-8 leading-[1.2] md:leading-tight">
              Let's create <br className="hidden md:block" />
              <span className="text-champagne italic">magic together.</span>
            </h2>
            <p className="font-sans text-sm md:text-base text-ivory/70 leading-relaxed mb-8 md:mb-12 max-w-md">
              We take on a limited number of weddings each year to ensure we give our couples the attention and artistic dedication they deserve. Reach out to check our availability.
            </p>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    className="w-full bg-transparent border-b border-ivory/30 py-3 text-ivory focus:outline-none focus:border-champagne transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required 
                    className="w-full bg-transparent border-b border-ivory/30 py-3 text-ivory focus:outline-none focus:border-champagne transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="date" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">Wedding Date</label>
                  <input 
                    type="date" 
                    id="date" 
                    className="w-full bg-transparent border-b border-ivory/30 py-3 text-ivory focus:outline-none focus:border-champagne transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="location" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">Location / Venue</label>
                  <input 
                    type="text" 
                    id="location" 
                    className="w-full bg-transparent border-b border-ivory/30 py-3 text-ivory focus:outline-none focus:border-champagne transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="type" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">Event Type</label>
                <select 
                  id="type" 
                  className="w-full bg-transparent border-b border-ivory/30 py-3 text-ivory focus:outline-none focus:border-champagne transition-colors appearance-none"
                >
                  <option value="" className="bg-matte-black">Select an option...</option>
                  <option value="wedding" className="bg-matte-black">Wedding Photography & Films</option>
                  <option value="prewedding" className="bg-matte-black">Pre-Wedding Shoot</option>
                  <option value="destination" className="bg-matte-black">Destination Wedding</option>
                  <option value="other" className="bg-matte-black">Other Event</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">Tell us your story</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  required
                  className="w-full bg-transparent border-b border-ivory/30 py-3 text-ivory focus:outline-none focus:border-champagne transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="mt-6 md:mt-8 px-10 py-4 bg-champagne text-matte-black uppercase tracking-widest text-xs md:text-sm font-semibold hover:bg-ivory transition-colors duration-300 w-full disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Let's Tell Your Story"}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
