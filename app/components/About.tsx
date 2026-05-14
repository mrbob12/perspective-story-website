"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-40 bg-ivory text-matte-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="space-y-6 md:space-y-8 order-2 lg:order-1"
          >
            <div className="flex items-center space-x-4">
              <div className="h-[1px] w-8 md:w-12 bg-champagne"></div>
              <span className="uppercase tracking-widest text-[10px] md:text-xs font-semibold text-champagne">Our Story</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.2] md:leading-tight">
              Capturing authentic emotions & timeless stories.
            </h2>
            
            <p className="font-sans text-sm md:text-base text-matte-black/70 leading-relaxed">
              Founded in 2017 by Gaurav Raut and Bobby Raut, The Perspective Story was born from a shared passion for cinematic storytelling. We believe that every wedding is a unique piece of art waiting to be framed. 
            </p>
            <p className="font-sans text-sm md:text-base text-matte-black/70 leading-relaxed">
              As destination wedding specialists, we travel across Maharashtra and the globe to freeze your fleeting moments into eternal memories. Our approach blends luxury editorial aesthetics with raw, unfiltered emotions.
            </p>
            
            <div className="pt-4 md:pt-6 grid grid-cols-2 gap-4 md:gap-8">
              <div>
                <h4 className="font-serif text-2xl md:text-3xl text-champagne mb-1 md:mb-2">1000+</h4>
                <p className="text-[10px] md:text-xs uppercase tracking-wider text-matte-black/60">Weddings Captured</p>
              </div>
              <div>
                <h4 className="font-serif text-2xl md:text-3xl text-champagne mb-1 md:mb-2">8+</h4>
                <p className="text-[10px] md:text-xs uppercase tracking-wider text-matte-black/60">Years Experience</p>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative h-[400px] sm:h-[500px] md:h-[600px] w-full order-1 lg:order-2 mb-8 lg:mb-0"
          >
            <div className="absolute top-0 right-0 w-4/5 h-4/5 bg-soft-beige -z-10 translate-x-3 -translate-y-3 md:translate-x-4 md:-translate-y-4"></div>
            <div className="relative w-full h-full overflow-hidden shadow-2xl">
              <Image
                src="/images/founder.png"
                alt="Gaurav & Bobby Raut - Founders"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-matte-black/90 via-matte-black/60 to-transparent p-6 md:p-8">
                <p className="text-ivory font-serif text-lg md:text-xl">Gaurav Raut & Bobby Raut</p>
                <p className="text-champagne text-[10px] md:text-xs uppercase tracking-widest mt-1">Founders & Lead Artists</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
