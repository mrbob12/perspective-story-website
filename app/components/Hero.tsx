"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "150%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-matte-black">
      {/* Background Image with Parallax effect */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 origin-top"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-matte-black/60 via-matte-black/40 to-matte-black/90 z-10" />
        <Image
          src="/images/hero.png"
          alt="Cinematic Wedding"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 text-center px-4 sm:px-6 w-full max-w-5xl mx-auto mt-16 sm:mt-20"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-ivory leading-[1.1] sm:leading-tight tracking-wide mb-6 px-2"
        >
          We Don't Just Capture Weddings. <br className="hidden md:block" />
          <span className="text-champagne italic">We Preserve Legacies.</span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-sans text-ivory/80 text-[10px] sm:text-xs md:text-base tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-10 sm:mb-12 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-champagne/30 w-full"
        >
          <span className="pt-2 pb-1 md:py-0 md:px-4">1000+ Weddings</span>
          <span className="pt-2 pb-1 md:py-0 md:px-4">Since 2017</span>
          <span className="pt-2 pb-1 md:py-0 md:px-4">Maharashtra to Worldwide</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full px-6 sm:px-0"
        >
          <Link 
            href="#portfolio"
            className="w-full sm:w-auto px-8 py-4 bg-champagne text-matte-black uppercase tracking-widest text-xs sm:text-sm font-semibold hover:bg-ivory transition-colors duration-300"
          >
            View Portfolio
          </Link>
          <Link 
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 border border-ivory text-ivory uppercase tracking-widest text-xs sm:text-sm hover:bg-ivory hover:text-matte-black transition-colors duration-300"
          >
            Book Your Story
          </Link>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        style={{ opacity: textOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-ivory/50 tracking-widest text-[10px] sm:text-xs uppercase mb-2 sm:mb-4">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-8 sm:h-12 bg-gradient-to-b from-champagne to-transparent"
        />
      </motion.div>
    </section>
  );
}
