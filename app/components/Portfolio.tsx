"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const categories = ["All", "Weddings", "Pre-Weddings", "Destination", "Films"];

const portfolioItems = [
  { id: 1, category: "Weddings", title: "A Royal Affair", location: "Udaipur", src: "/images/portfolio1.png", style: "col-span-1 row-span-2 aspect-[3/4]" },
  { id: 2, category: "Pre-Weddings", title: "Sunset Love", location: "Goa", src: "/images/hero.png", style: "col-span-1 row-span-1 aspect-square" },
  { id: 3, category: "Destination", title: "Palace Dreams", location: "Jaipur", src: "/images/portfolio1.png", style: "col-span-1 row-span-1 aspect-square" },
  { id: 4, category: "Films", title: "Eternal Vows", location: "Mumbai", src: "/images/hero.png", style: "col-span-1 row-span-2 aspect-[3/4]" },
  { id: 5, category: "Weddings", title: "Traditional Grace", location: "Pune", src: "/images/portfolio1.png", style: "col-span-1 row-span-1 aspect-square" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = portfolioItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-24 md:py-40 bg-matte-black text-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-4 mb-6"
          >
            <div className="h-[1px] w-8 bg-champagne"></div>
            <span className="uppercase tracking-widest text-xs font-semibold text-champagne">Selected Works</span>
            <div className="h-[1px] w-8 bg-champagne"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl mb-12"
          >
            Our Masterpieces
          </motion.h2>

          {/* Category Filter */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 md:gap-8"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm uppercase tracking-widest transition-all duration-300 pb-1 border-b-2 ${
                  activeCategory === cat ? "border-champagne text-champagne" : "border-transparent text-ivory/60 hover:text-ivory"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              key={item.id}
              className={`group relative overflow-hidden bg-white/5 cursor-pointer ${item.style}`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/90 via-matte-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-champagne text-xs uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.category}</span>
                <h3 className="font-serif text-2xl text-ivory transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.title}</h3>
                <p className="text-ivory/70 text-sm mt-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{item.location}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-16">
          <button className="px-8 py-3 border border-champagne text-champagne hover:bg-champagne hover:text-matte-black transition-colors uppercase tracking-widest text-sm">
            Load More Works
          </button>
        </div>
      </div>
    </section>
  );
}
