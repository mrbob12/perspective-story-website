"use client";

import { motion } from "framer-motion";
import { Camera, Film, Heart, Plane, Users, PartyPopper } from "lucide-react";

const services = [
  {
    title: "Wedding Photography",
    description: "Candid, emotional, and timeless photography that captures the true essence of your big day.",
    icon: <Camera size={28} strokeWidth={1.5} />,
    inclusions: ["Candid & Fine-Art Masters", "Unlimited High-Res Deliveries", "Master Color Grading"],
  },
  {
    title: "Cinematic Wedding Films",
    description: "Emotion-driven cinematic storytelling through motion, creating a feature film where you are the stars.",
    icon: <Film size={28} strokeWidth={1.5} />,
    inclusions: ["4K Cinema Cameras", "Licensed Soundtrack Scoring", "Same-Day Instagram Teaser"],
  },
  {
    title: "Pre-Wedding Conceptuals",
    description: "Creative, styled sessions in dramatic locations to narrate your unique love story before the wedding.",
    icon: <Heart size={28} strokeWidth={1.5} />,
    inclusions: ["Styling & Moodboard Curation", "Location Scouting Support", "Drone Landscape Frames"],
  },
  {
    title: "Destination Weddings",
    description: "We travel globally to capture your multi-day celebration, bringing our editorial aesthetic anywhere in the world.",
    icon: <Plane size={28} strokeWidth={1.5} />,
    inclusions: ["All-Inclusive Travel Crew", "Multi-Venue Logistics", "Full Ceremony Multicam"],
  },
  {
    title: "Editorial Couple Portraits",
    description: "Intimate, high-fashion styled portrait sessions crafted with natural light and romantic compositions.",
    icon: <Users size={28} strokeWidth={1.5} />,
    inclusions: ["Posing & Lighting Direction", "Retouched Master Prints", "Digital Vault Access"],
  },
  {
    title: "Heirloom Albums & Archive",
    description: "Custom hand-bound Italian leather and linen albums designed to safeguard your family legacy forever.",
    icon: <PartyPopper size={28} strokeWidth={1.5} />,
    inclusions: ["Archival Fuji Crystal Paper", "Custom Engraved Box", "Perpetual Cloud Storage"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-40 bg-soft-beige text-matte-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-4 mb-4 md:mb-6"
          >
            <div className="h-[1px] w-8 bg-matte-black"></div>
            <span className="uppercase tracking-widest text-[10px] md:text-xs font-semibold text-matte-black">What We Do</span>
            <div className="h-[1px] w-8 bg-matte-black"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl"
          >
            Curated Experiences
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-ivory p-8 md:p-10 border border-champagne/30 hover:border-champagne transition-colors duration-500 group"
            >
              <div className="text-champagne mb-4 md:mb-6 transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl md:text-2xl mb-3 md:mb-4">{service.title}</h3>
              <p className="text-matte-black/70 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <div className="pt-4 border-t border-champagne/20 space-y-2">
                {service.inclusions.map((inc, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs text-matte-black/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-champagne shrink-0"></span>
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
