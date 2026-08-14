"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { 
  X, 
  MapPin, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  Camera, 
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import defaultItems from "./gallery-data.json";

export interface PortfolioItem {
  id: number;
  category: string;
  title: string;
  location: string;
  src: string;
  style?: string;
  aspect_ratio?: string;
  focus_point?: string;
  orientation?: "landscape" | "portrait" | "square";
  aspectClass?: string;
  width?: number;
  height?: number;
  ratio?: string;
}

const categories = ["All", "Weddings", "Pre-Weddings", "Portraits", "Commercial"];

export default function Portfolio({ items }: { items?: PortfolioItem[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(12);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Use database items or local compressed gallery items
  const allItems: PortfolioItem[] = items && items.length > 0 ? items : (defaultItems as unknown as PortfolioItem[]);

  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());

  // Filter out any broken images dynamically
  const validItems = allItems.filter((i) => i.src && !failedImages.has(i.id));

  // Filter and pagination
  const filteredItems = activeCategory === "All" 
    ? validItems 
    : validItems.filter((item) => item.category === activeCategory);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  // Lightbox navigation
  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev === null || prev === 0 ? filteredItems.length - 1 : prev - 1));
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null || prev === filteredItems.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  // Featured 3 showcase stills for the columnar grid
  const featuredEngagement = validItems.find((i) => i.category === "Pre-Weddings") || validItems[0];
  const featuredWedding = validItems.find((i) => i.category === "Weddings") || validItems[1];
  const featuredPortrait = validItems.find((i) => i.category === "Portraits") || validItems[2];
  const featuredHero = validItems[3] || validItems[0];

  return (
    <section id="portfolio" className="bg-matte-black text-ivory relative pt-12 pb-32">
      
      {/* ========================================================================= */}
      {/* 1. EDITORIAL HEADER BANNER (LUNA RAE STYLE: "WEDDINGS for adventurous SOULS") */}
      {/* ========================================================================= */}
      <div className="relative border-y border-white/10 py-16 md:py-24 overflow-hidden bg-black/60">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 text-champagne/80 mb-3"
          >
            <Sparkles size={14} className="animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.35em] font-medium text-ivory/60">
              The Perspective Story • Editorial Archive
            </span>
            <Sparkles size={14} className="animate-pulse" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl md:text-7xl uppercase tracking-[0.15em] text-ivory leading-tight"
          >
            WEDDINGS <span className="font-script lowercase font-normal text-champagne text-4xl sm:text-6xl md:text-8xl tracking-normal mr-2">for</span>
            <span className="font-script lowercase font-normal text-champagne-light text-4xl sm:text-6xl md:text-8xl tracking-normal mr-3">adventurous</span>
            SOULS
          </motion.h2>
        </div>

        {/* Minimalist Marquee Ribbon */}
        <div className="mt-12 border-t border-white/10 pt-4 pb-2 overflow-hidden flex whitespace-nowrap bg-black/40">
          <div className="flex space-x-12 animate-[marquee_30s_linear_infinite] text-[10px] sm:text-xs uppercase tracking-[0.3em] text-ivory/50 font-mono">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="flex items-center space-x-8">
                <span>• NOW BOOKING 2026 / 2027</span>
                <span>• NAGPUR & WORLDWIDE</span>
                <span>• SINCE 2017</span>
                <span>• THE PERSPECTIVE STORY</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. ASYMMETRIC STORYTELLING SPLIT (HALF-BLEED PORTRAIT + EDITORIAL COPY)     */}
      {/* ========================================================================= */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          
          {/* Left Column: Atmospheric Portrait with Vertical Script */}
          <div className="lg:col-span-5 relative p-6 sm:p-12 flex items-center justify-center bg-black/40">
            {/* Vertical Script Annotation along edge */}
            <div className="hidden sm:block absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-champagne font-script text-2xl tracking-wide opacity-80 select-none">
              You&apos;ve come to the right place
            </div>

            {featuredHero && (
              <div 
                onClick={() => setLightboxIndex(validItems.findIndex(i => i.id === featuredHero.id))}
                className="relative aspect-[3/4] w-full max-w-md border border-white/15 overflow-hidden shadow-2xl group cursor-pointer"
              >
                <Image
                  src={featuredHero.src}
                  alt={featuredHero.title}
                  fill
                  quality={85}
                  onError={() => setFailedImages((prev) => new Set(prev).add(featuredHero.id))}
                  style={{
                    objectPosition: featuredHero.focus_point === "top" || featuredHero.orientation === "portrait"
                      ? "center 15%"
                      : featuredHero.focus_point || "center"
                  }}
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              </div>
            )}
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-7 p-8 sm:p-14 md:p-20 flex flex-col justify-center space-y-6">
            <div>
              <span className="font-serif uppercase tracking-[0.25em] text-xs font-semibold text-champagne block mb-2">
                Documentary & Fine-Art
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-[0.1em] text-ivory leading-tight">
                WEDDINGS <span className="font-script lowercase font-normal text-champagne text-4xl sm:text-5xl tracking-normal">and</span> ENGAGEMENTS
              </h3>
            </div>

            <h4 className="font-serif text-lg sm:text-xl text-ivory/90 font-light leading-relaxed">
              We work with you personally to craft an authentic visual narrative of your wedding legacy.
            </h4>

            <p className="text-xs sm:text-sm text-ivory/60 font-sans leading-relaxed max-w-xl">
              From quiet, intimate stolen glances to grand regal ceremonies across Maharashtra and destination celebrations worldwide, 
              Gaurav and Bobby bring a cinema-first philosophy to every frame—preserving candid, unrepeatable emotions with timeless precision.
            </p>

            <div className="pt-4 flex items-center space-x-6">
              <a 
                href="#contact"
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] font-semibold text-champagne hover:text-ivory transition-colors border-b border-champagne pb-1 group"
              >
                <span>Inquire For Dates</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <span className="text-xs text-ivory/40 font-mono">• 1000+ Celebrations</span>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. THREE-COLUMN COLUMNAR GRID WITH HAIRLINE DIVIDERS (LUNA RAE SIGNATURE)   */}
      {/* ========================================================================= */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          
          {/* COLUMN 1: ENGAGEMENT */}
          <div className="flex flex-col">
            <div className="py-8 px-6 text-center border-b border-white/10">
              <h3 className="font-serif text-base uppercase tracking-[0.3em] text-ivory">
                ENGAGEMENT
              </h3>
            </div>

            <div className="p-8 sm:p-10 flex-1 flex flex-col items-center text-center space-y-6">
              {featuredEngagement && (
                <div 
                  onClick={() => {
                    setActiveCategory("Pre-Weddings");
                    setLightboxIndex(validItems.findIndex(i => i.id === featuredEngagement.id));
                  }}
                  className="relative aspect-square w-48 sm:w-56 border border-white/15 overflow-hidden shadow-xl group cursor-pointer bg-white/5"
                >
                  <Image
                    src={featuredEngagement.src}
                    alt={featuredEngagement.title}
                    fill
                    quality={85}
                    onError={() => setFailedImages((prev) => new Set(prev).add(featuredEngagement.id))}
                    style={{
                      objectPosition: featuredEngagement.focus_point === "top" || featuredEngagement.orientation === "portrait"
                        ? "center 15%"
                        : featuredEngagement.focus_point || "center"
                    }}
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="250px"
                  />
                </div>
              )}

              <div>
                <h4 className="font-serif text-xl text-ivory mb-2">Couples & Pre-Weddings</h4>
                <p className="text-xs text-ivory/60 leading-relaxed max-w-xs mx-auto">
                  Intimate cinematic sessions before your wedding day to get comfortable in front of the lens in natural landscapes.
                </p>
              </div>

              <button
                onClick={() => setActiveCategory("Pre-Weddings")}
                className="mt-auto inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.25em] font-semibold text-champagne hover:text-ivory transition-colors pt-2 cursor-pointer"
              >
                <span>View Stories</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          {/* COLUMN 2: AND WEDDING (SCRIPT TITLE) */}
          <div className="flex flex-col bg-white/[0.02]">
            <div className="py-7 px-6 text-center border-b border-white/10">
              <h3 className="font-script text-3xl lowercase text-champagne">
                and wedding
              </h3>
            </div>

            <div className="p-8 sm:p-10 flex-1 flex flex-col items-center text-center space-y-6">
              {featuredWedding && (
                <div 
                  onClick={() => {
                    setActiveCategory("Weddings");
                    setLightboxIndex(validItems.findIndex(i => i.id === featuredWedding.id));
                  }}
                  className="relative aspect-square w-48 sm:w-56 border border-white/15 overflow-hidden shadow-xl group cursor-pointer bg-white/5"
                >
                  <Image
                    src={featuredWedding.src}
                    alt={featuredWedding.title}
                    fill
                    quality={85}
                    onError={() => setFailedImages((prev) => new Set(prev).add(featuredWedding.id))}
                    style={{
                      objectPosition: featuredWedding.focus_point === "top" || featuredWedding.orientation === "portrait"
                        ? "center 15%"
                        : featuredWedding.focus_point || "center"
                    }}
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="250px"
                  />
                </div>
              )}

              <div>
                <h4 className="font-serif text-xl text-ivory mb-2">Intimate Vows & Ceremonies</h4>
                <p className="text-xs text-ivory/60 leading-relaxed max-w-xs mx-auto">
                  Comprehensive documentary coverage of your rituals, unposed tears, laughter, and high-energy celebrations.
                </p>
              </div>

              <button
                onClick={() => setActiveCategory("Weddings")}
                className="mt-auto inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.25em] font-semibold text-champagne hover:text-ivory transition-colors pt-2 cursor-pointer"
              >
                <span>View Weddings</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          {/* COLUMN 3: PACKAGES / PORTRAITS */}
          <div className="flex flex-col">
            <div className="py-8 px-6 text-center border-b border-white/10">
              <h3 className="font-serif text-base uppercase tracking-[0.3em] text-ivory">
                COLLECTIONS
              </h3>
            </div>

            <div className="p-8 sm:p-10 flex-1 flex flex-col items-center text-center space-y-6">
              {featuredPortrait && (
                <div 
                  onClick={() => {
                    setActiveCategory("Portraits");
                    setLightboxIndex(validItems.findIndex(i => i.id === featuredPortrait.id));
                  }}
                  className="relative aspect-square w-48 sm:w-56 border border-white/15 overflow-hidden shadow-xl group cursor-pointer bg-white/5"
                >
                  <Image
                    src={featuredPortrait.src}
                    alt={featuredPortrait.title}
                    fill
                    quality={85}
                    onError={() => setFailedImages((prev) => new Set(prev).add(featuredPortrait.id))}
                    style={{
                      objectPosition: featuredPortrait.focus_point === "top" || featuredPortrait.orientation === "portrait"
                        ? "center 15%"
                        : featuredPortrait.focus_point || "center"
                    }}
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="250px"
                  />
                </div>
              )}

              <div>
                <h4 className="font-serif text-xl text-ivory mb-2">Editorial Bridal Folio</h4>
                <p className="text-xs text-ivory/60 leading-relaxed max-w-xs mx-auto">
                  High-fashion bridal solo portraits, couture details, jewellery artistry, and magazine-quality lighting.
                </p>
              </div>

              <button
                onClick={() => setActiveCategory("Portraits")}
                className="mt-auto inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.25em] font-semibold text-champagne hover:text-ivory transition-colors pt-2 cursor-pointer"
              >
                <span>View Portraits</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. COMPLETE BROWSE GALLERY (CRISP 3-COLUMN / 4-COLUMN HARD GRID)           */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20">
        
        {/* Category Filter Pills with 1px border styling */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 pb-6 border-b border-white/10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-champagne font-semibold block mb-1">
              Archival Index
            </span>
            <h3 className="font-serif text-2xl md:text-3xl tracking-wide text-ivory">
              Complete Works ({filteredItems.length})
            </h3>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1 bg-white/5 border border-white/10">
            {categories.map((cat) => {
              const count = cat === "All" 
                ? allItems.length 
                : allItems.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setVisibleCount(12);
                  }}
                  className={`px-4 py-2 text-[11px] uppercase tracking-widest font-semibold transition-all cursor-pointer flex items-center space-x-2 ${
                    activeCategory === cat 
                      ? "bg-champagne text-matte-black shadow-md" 
                      : "text-ivory/60 hover:text-ivory hover:bg-white/10"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[9px] px-1.5 py-0.2 font-mono ${activeCategory === cat ? "bg-matte-black/20 text-matte-black" : "bg-white/10 text-ivory/50"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Columnar Gallery Grid with Hard 1px Borders */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center border border-white/10 bg-white/5 max-w-md mx-auto p-8">
            <Camera size={36} className="mx-auto text-champagne/40 mb-3" />
            <h4 className="font-serif text-lg text-ivory">No Photographs in this Collection</h4>
            <p className="text-xs text-ivory/50 mt-1">Check back soon for new fine-art stories.</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[340px] md:auto-rows-[400px] grid-flow-row-dense"
          >
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, index) => {
                let gridClasses = "col-span-1 row-span-1";
                if (item.orientation === "landscape" || item.style?.includes("col-span-2") || item.aspect_ratio === "16:9") {
                  gridClasses = "col-span-1 sm:col-span-2 row-span-1";
                } else if (item.orientation === "portrait" || item.style?.includes("row-span-2") || item.aspect_ratio === "3:4") {
                  gridClasses = "col-span-1 row-span-2";
                }

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    key={item.id}
                    onClick={() => setLightboxIndex(index)}
                    className={`relative overflow-hidden border border-white/10 bg-black group cursor-pointer ${gridClasses}`}
                  >
                    {/* Photo Stills with Focal Point Framing */}
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      loading="lazy"
                      quality={85}
                      onError={() => {
                        setFailedImages((prev) => new Set(prev).add(item.id));
                      }}
                      style={{
                        objectPosition: item.focus_point === "top" || item.orientation === "portrait"
                          ? "center 15%"
                          : item.focus_point === "bottom"
                          ? "center 85%"
                          : item.focus_point === "left"
                          ? "15% center"
                          : item.focus_point === "right"
                          ? "85% center"
                          : item.focus_point || "center",
                      }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Elegant Gradient Overlay with Title */}
                    <div className="absolute inset-0 bg-gradient-to-t from-matte-black/95 via-matte-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-6 z-10">
                      <span className="text-champagne text-[10px] uppercase tracking-[0.25em] font-semibold mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-xl text-ivory font-normal">
                        {item.title}
                      </h3>
                      <div className="flex items-center space-x-1.5 mt-1.5 text-xs text-ivory/70">
                        <MapPin size={13} className="text-champagne" />
                        <span>{item.location}</span>
                      </div>
                    </div>

                    <div className="absolute inset-0 border border-white/10 group-hover:border-champagne/60 transition-colors duration-400 pointer-events-none" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Load More Button */}
        {hasMore && (
          <div className="text-center mt-16">
            <button 
              onClick={handleLoadMore}
              className="px-8 py-3.5 border border-champagne/50 text-champagne text-xs uppercase tracking-widest font-semibold hover:bg-champagne hover:text-matte-black transition-all duration-300 inline-flex items-center space-x-3 cursor-pointer hover:scale-105"
            >
              <span>Load More Works</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Pure High-Resolution Photo Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8"
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-ivory transition-colors z-50 cursor-pointer"
              title="Close (Esc)"
            >
              <X size={20} />
            </button>

            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-white/10 hover:bg-champagne hover:text-matte-black text-ivory transition-all z-50 cursor-pointer"
              title="Previous (Left Arrow)"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-white/10 hover:bg-champagne hover:text-matte-black text-ivory transition-all z-50 cursor-pointer"
              title="Next (Right Arrow)"
            >
              <ChevronRight size={24} />
            </button>

            <div 
              onClick={(e) => e.stopPropagation()} 
              className="relative w-full max-w-5xl h-[75vh] sm:h-[82vh] flex flex-col items-center justify-center"
            >
              <div className="relative w-full h-full">
                <Image
                  src={filteredItems[lightboxIndex].src}
                  alt={filteredItems[lightboxIndex].title}
                  fill
                  quality={90}
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </div>

              {/* Lightbox Caption Bar */}
              <div className="mt-4 text-center space-y-1">
                <div className="flex items-center justify-center space-x-3 text-xs text-champagne uppercase tracking-widest font-semibold">
                  <span>{filteredItems[lightboxIndex].category}</span>
                  <span>•</span>
                  <span>{filteredItems[lightboxIndex].location}</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-ivory font-normal">
                  {filteredItems[lightboxIndex].title}
                </h3>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
