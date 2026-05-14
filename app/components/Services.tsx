"use client";

import { motion } from "framer-motion";
import { Camera, Film, Heart, Plane, Users, PartyPopper } from "lucide-react";

const services = [
  {
    title: "Wedding Photography",
    description: "Candid, emotional, and timeless photography that captures the true essence of your big day.",
    icon: <Camera size={32} strokeWidth={1.5} />,
  },
  {
    title: "Wedding Films",
    description: "Cinematic storytelling through motion, creating a movie where you are the stars.",
    icon: <Film size={32} strokeWidth={1.5} />,
  },
  {
    title: "Pre-Wedding Shoots",
    description: "Creative, styled sessions in beautiful locations to tell your unique love story before the wedding.",
    icon: <Heart size={32} strokeWidth={1.5} />,
  },
  {
    title: "Destination Weddings",
    description: "We travel globally to capture your celebration, bringing our editorial aesthetic anywhere in the world.",
    icon: <Plane size={32} strokeWidth={1.5} />,
  },
  {
    title: "Couple Portraits",
    description: "Intimate and styled portrait sessions designed to highlight your chemistry.",
    icon: <Users size={32} strokeWidth={1.5} />,
  },
  {
    title: "Family Events",
    description: "Documenting the joy, rituals, and togetherness of your extended family celebrations.",
    icon: <PartyPopper size={32} strokeWidth={1.5} />,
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
              <p className="text-matte-black/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
