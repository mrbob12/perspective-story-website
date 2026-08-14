"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  return (
    <>
      {/* Floating Capsule Navbar */}
      <div className="fixed top-6 left-0 right-0 w-full z-50 px-4 md:px-0 flex justify-center">
        <motion.nav
          initial={{ y: -100, opacity: 0, x: "-50%" }}
          animate={{ y: 0, opacity: 1, x: "-50%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ left: "50%" }}
          className={`fixed w-[92%] max-w-5xl flex justify-between items-center py-3 px-6 md:px-8 nav-capsule transition-all duration-300 ${
            isScrolled 
              ? "bg-matte-black/75 border-champagne/30" 
              : "bg-matte-black/40 border-white/5"
          }`}
        >
          {/* Logo / Title */}
          <Link href="#home" className="flex items-center space-x-2">
            <span className="font-serif text-sm md:text-base tracking-[0.2em] text-ivory hover:text-champagne transition-colors duration-300 font-semibold">
              THE PERSPECTIVE STORY
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[11px] tracking-[0.2em] uppercase font-medium text-ivory/80 hover:text-champagne transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Book Us CTA */}
          <div className="hidden md:block">
            <Link
              href="#contact"
              className="px-5 py-2 rounded-full border border-champagne/40 bg-champagne/10 text-champagne text-[10px] tracking-[0.25em] uppercase hover:bg-champagne hover:text-matte-black hover:border-champagne hover:scale-105 transition-all duration-500 font-semibold"
            >
              Book Us
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-1.5 rounded-full hover:bg-white/10 text-ivory transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-matte-black/98 backdrop-blur-lg flex flex-col items-center justify-center space-y-8 pt-20"
          >
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-8 p-2 rounded-full border border-white/10 text-ivory"
            >
              <X size={24} />
            </button>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif text-ivory hover:text-champagne transition-colors tracking-widest"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-8 px-8 py-3 rounded-full border border-champagne text-champagne hover:bg-champagne hover:text-matte-black transition-all duration-300 uppercase tracking-widest text-xs font-semibold"
            >
              Book Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
