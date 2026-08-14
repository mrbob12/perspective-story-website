"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Camera, Film, Sparkles, MapPin } from "lucide-react";

export default function About() {
  const founders = [
    {
      name: "Bobby Raut",
      role: "Co-Founder & Principal Visual Artist",
      specialty: "Fine-Art Photography & Editorial Lighting",
      image: "/images/bobby_raut.png",
      experience: "1000+ Weddings Documented",
      quote: "We don't just take pictures; we preserve the raw, unspoken glances that words can never replicate.",
      icon: Camera,
    },
    {
      name: "Gaurav Raut",
      role: "Co-Founder & Creative Director",
      specialty: "Cinematography & Narrative Direction",
      image: "/images/gaurav_raut.jpg",
      experience: "8+ Years Directing",
      quote: "Every wedding has an unscripted heartbeat. Our mission is to frame it with timeless cinematic grace.",
      icon: Film,
    },
  ];

  return (
    <section id="about" className="py-24 md:py-36 bg-ivory text-matte-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Story Header & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-20 md:mb-28">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center space-x-4">
              <div className="h-[1px] w-10 bg-champagne"></div>
              <span className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold text-champagne">
                Our Story & Philosophy
              </span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.2] text-matte-black">
              Capturing authentic emotions & timeless stories.
            </h2>
            
            <p className="font-sans text-sm sm:text-base text-matte-black/75 leading-relaxed">
              Founded in 2017 by <strong>Gaurav Raut</strong> and <strong>Bobby Raut</strong>, <span className="text-matte-black font-semibold">The Perspective Story</span> was born from an obsession with authentic visual poetry. We believe a wedding is not a photoshoot — it is an emotional legacy waiting to be preserved for generations.
            </p>

            <p className="font-sans text-sm sm:text-base text-matte-black/75 leading-relaxed">
              Based in Nagpur and travelling across India and worldwide destinations, our bespoke team blends high-fashion editorial lighting with unobtrusive documentary storytelling.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6 bg-matte-black text-ivory p-8 rounded-3xl border border-champagne/20 shadow-xl"
          >
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <h4 className="font-serif text-3xl sm:text-4xl text-champagne mb-1">1000+</h4>
              <p className="text-[10px] uppercase tracking-widest text-ivory/60">Weddings Documented</p>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <h4 className="font-serif text-3xl sm:text-4xl text-champagne mb-1">8+</h4>
              <p className="text-[10px] uppercase tracking-widest text-ivory/60">Years of Mastery</p>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <h4 className="font-serif text-3xl sm:text-4xl text-champagne mb-1">100%</h4>
              <p className="text-[10px] uppercase tracking-widest text-ivory/60">Bespoke Curation</p>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex flex-col justify-center">
              <div className="flex items-center space-x-1.5 text-champagne mb-1">
                <MapPin size={16} />
                <span className="text-xs font-semibold uppercase tracking-wider">Nagpur</span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-ivory/60">To Worldwide</p>
            </div>
          </motion.div>
        </div>

        {/* Meet The Owners & Founders Duo Showcase */}
        <div>
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold text-champagne block mb-2">
              The Visionaries
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-matte-black">
              Meet The Founders & Lead Artists
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {founders.map((founder, idx) => {
              const Icon = founder.icon;
              return (
                <motion.div
                  key={founder.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.2 }}
                  className="bg-matte-black text-ivory rounded-3xl overflow-hidden border border-champagne/20 shadow-2xl flex flex-col group hover:border-champagne/50 transition-all duration-500"
                >
                  {/* Portrait Container */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/50">
                    <Image
                      src={founder.image}
                      alt={`${founder.name} - ${founder.role}`}
                      fill
                      quality={85}
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/20 to-transparent" />

                    {/* Floating Specialty Tag */}
                    <div className="absolute top-4 right-4 bg-matte-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-champagne/30 flex items-center space-x-2 text-[10px] text-champagne uppercase tracking-widest font-semibold">
                      <Icon size={12} />
                      <span>{founder.experience}</span>
                    </div>

                    {/* Name & Title on Image Base */}
                    <div className="absolute bottom-4 left-6 right-6">
                      <h4 className="font-serif text-2xl sm:text-3xl text-ivory mb-0.5">
                        {founder.name}
                      </h4>
                      <p className="text-champagne text-xs uppercase tracking-widest font-medium">
                        {founder.role}
                      </p>
                    </div>
                  </div>

                  {/* Card Content & Director Quote */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-xs text-ivory/60">
                        <Sparkles size={14} className="text-champagne" />
                        <span className="uppercase tracking-wider text-[10px] font-semibold text-ivory/80">
                          {founder.specialty}
                        </span>
                      </div>

                      <blockquote className="font-serif italic text-sm sm:text-base text-ivory/80 leading-relaxed border-l-2 border-champagne pl-4 my-2">
                        &ldquo;{founder.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[10px] uppercase tracking-widest text-ivory/50">
                      <span>The Perspective Story</span>
                      <span className="text-champagne font-semibold">Owner & Director</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
