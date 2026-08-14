"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rohan & Priya",
    event: "Destination Wedding, Jaipur",
    text: "They didn't just take pictures; they captured the soul of our wedding. Looking at the gallery feels like living those three days all over again. The Perspective Story team blends into your family and delivers magic.",
  },
  {
    name: "Amit & Sneha",
    event: "Traditional Wedding, Mumbai",
    text: "Gaurav, Bobby, and their team have this incredible ability to find the quiet, intimate moments amidst the chaos of an Indian wedding. The cinematic film they created left everyone in tears. Absolutely premium work.",
  },
  {
    name: "Karan & Anjali",
    event: "Pre-Wedding & Wedding, Udaipur",
    text: "We wanted something timeless, not trendy. They delivered exactly that. Their aesthetic is luxurious and emotional. Booking The Perspective Story was the best decision we made for our wedding.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-40 bg-ivory text-matte-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-champagne-light rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-champagne-light rounded-full blur-3xl opacity-50 translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-6"
          >
            Words of Love
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-matte-black/60 font-sans max-w-2xl mx-auto text-sm md:text-base"
          >
            Hear from the couples who trusted us to preserve their most cherished memories.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white p-8 md:p-10 shadow-xl shadow-champagne/5 relative group"
            >
              <Quote className="text-champagne/30 w-10 h-10 md:w-12 md:h-12 absolute top-6 right-6 group-hover:text-champagne transition-colors duration-500" />
              <div className="mt-6 md:mt-8">
                <p className="font-sans text-sm md:text-base text-matte-black/80 leading-relaxed italic mb-6 md:mb-8 relative z-10">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <h4 className="font-serif text-lg md:text-xl text-matte-black">{testimonial.name}</h4>
                  <p className="text-[10px] md:text-xs uppercase tracking-widest text-champagne mt-1">{testimonial.event}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
