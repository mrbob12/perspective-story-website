"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

// Curated high-resolution hero stills
const HERO_IMAGES = [
  {
    src: "/images/new-gallery/prewedding/1.jpg",
    title: "Cinematic Pre-Wedding Still",
    location: "Nagpur, Maharashtra",
  },
  {
    src: "/images/new-gallery/portraits/couple/1.jpg",
    title: "Regal Heritage Union",
    location: "Maharashtra",
  },
  {
    src: "/images/new-gallery/portraits/bride/12.jpg",
    title: "Editorial Bridal Portrait",
    location: "Nagpur Studio",
  },
];

export default function Hero() {
  const ref = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Subtle ambient image cycle every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      ref={ref} 
      id="home" 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-matte-black text-ivory pt-28 pb-16"
    >
      {/* Background Ambient Cinema with Parallax & Fade Transition */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 origin-top"
      >
        {HERO_IMAGES.map((img, idx) => (
          <div
            key={img.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentImageIndex ? "opacity-40 scale-105" : "opacity-0 scale-100"
            }`}
          >
            <Image
              src={img.src}
              alt={img.title}
              fill
              priority={idx === 0}
              quality={85}
              className="object-cover transition-transform duration-[8000ms] ease-out"
            />
          </div>
        ))}

        {/* Cinematic Vignette & Radial Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-matte-black/90 via-matte-black/60 to-matte-black z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-black z-10" />
      </motion.div>

      {/* Main Editorial Hero Content */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 text-center px-4 sm:px-6 w-full max-w-6xl mx-auto flex flex-col items-center justify-center"
      >
        {/* Luxury Brand Insignia & Micro-Annotation */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center space-x-3 text-champagne/80 mb-6"
        >
          <Sparkles size={14} className="animate-pulse" />
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.35em] font-semibold text-ivory/70">
            The Perspective Story • Luxury Cinematography & Photography
          </span>
          <Sparkles size={14} className="animate-pulse" />
        </motion.div>

        {/* High-Fashion Editorial Title with Script Calligraphy */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 mb-8"
        >
          <h1 className="font-serif text-3xl sm:text-5xl md:text-7xl uppercase tracking-[0.12em] text-ivory leading-tight max-w-5xl mx-auto">
            WEDDINGS <span className="font-script lowercase font-normal text-champagne text-4xl sm:text-6xl md:text-8xl tracking-normal mr-2">for</span>
            <span className="font-script lowercase font-normal text-champagne-light text-4xl sm:text-6xl md:text-8xl tracking-normal mr-3">adventurous</span>
            SOULS
          </h1>

          <p className="font-serif italic text-base sm:text-xl md:text-2xl text-ivory/80 max-w-3xl mx-auto font-light">
            &ldquo;we don&apos;t just capture weddings, we preserve legacies.&rdquo;
          </p>
        </motion.div>

        {/* Editorial Hard-Edged Tri-Card Micro-Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-3xl grid grid-cols-3 gap-3 sm:gap-6 my-6 border-y border-white/10 py-6"
        >
          {HERO_IMAGES.map((item, i) => (
            <div 
              key={item.src}
              onClick={() => setCurrentImageIndex(i)}
              className={`relative aspect-[4/3] sm:aspect-video border transition-all duration-500 cursor-pointer overflow-hidden group ${
                i === currentImageIndex 
                  ? "border-champagne shadow-[0_0_20px_rgba(212,175,55,0.3)] scale-105" 
                  : "border-white/10 opacity-60 hover:opacity-100 hover:border-white/30"
              }`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                quality={75}
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 768px) 33vw, 250px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2 sm:p-3">
                <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-ivory/80 truncate font-mono">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Small Geographic Details & Metadata */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-ivory/60 text-[10px] md:text-xs tracking-[0.25em] uppercase mb-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          <span>1000+ Celebrations</span>
          <span className="w-1 h-1 bg-champagne"></span>
          <span>Since 2017</span>
          <span className="w-1 h-1 bg-champagne"></span>
          <span>Nagpur • Maharashtra to Worldwide</span>
        </motion.div>

        {/* Hard-Edged Minimalist CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full px-6 sm:px-0"
        >
          <Link 
            href="#portfolio"
            className="group w-full sm:w-auto px-8 py-3.5 bg-champagne text-matte-black uppercase tracking-widest text-[11px] font-bold hover:bg-ivory hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <span>Explore The Folio</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            href="#contact"
            className="group w-full sm:w-auto px-8 py-3.5 border border-white/20 bg-white/5 text-ivory uppercase tracking-widest text-[11px] font-bold hover:bg-white/10 hover:border-champagne hover:scale-105 transition-all duration-300"
          >
            Book Your Story
          </Link>
        </motion.div>
      </motion.div>
      
      {/* Minimalist Bottom Scroll indicator */}
      <motion.div 
        style={{ opacity: textOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-ivory/40 tracking-[0.3em] text-[9px] uppercase mb-2 font-mono">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-champagne to-transparent"
        />
      </motion.div>
    </section>
  );
}
