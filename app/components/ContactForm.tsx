"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, AlertCircle, MessageCircle, Send, ArrowRight } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    location: "",
    eventType: "wedding",
    message: "",
    honeypot: "", // Spam prevention field
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(data.error || "Failed to submit inquiry. Please try again or reach out on WhatsApp.");
      }
    } catch {
      setErrorMessage("Network connection error. Please try again or reach out directly on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      date: "",
      location: "",
      eventType: "wedding",
      message: "",
      honeypot: "",
    });
    setIsSubmitted(false);
    setErrorMessage("");
  };

  // WhatsApp direct link generator with pre-filled inquiry
  const waMessage = `Hi The Perspective Story! I'm ${formData.name || "inquiring"}. We are planning a ${formData.eventType || "wedding"} on ${formData.date || "our upcoming dates"} in ${formData.location || "Maharashtra/Destination"}.`;
  const waUrl = `https://wa.me/918766731880?text=${encodeURIComponent(waMessage)}`;

  return (
    <section id="contact" className="py-20 md:py-36 bg-matte-black text-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Text Info */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-[1px] w-10 bg-champagne"></div>
              <span className="uppercase tracking-[0.25em] text-[10px] md:text-xs font-semibold text-champagne">Inquire</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl leading-[1.15]">
              Let&apos;s create <br />
              <span className="text-champagne italic">magic together.</span>
            </h2>
            
            <p className="font-sans text-sm md:text-base text-ivory/70 leading-relaxed">
              We take on a limited number of weddings each year to ensure we give each couple the attention, bespoke vision, and artistic dedication they deserve.
            </p>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="flex items-center space-x-3 text-xs md:text-sm text-ivory/80">
                <span className="w-2 h-2 rounded-full bg-champagne animate-pulse"></span>
                <span>Currently accepting bookings for 2026 & 2027 seasons</span>
              </div>
              <p className="text-xs text-ivory/50">
                Prefer immediate response? Connect directly with our lead directors via WhatsApp.
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-champagne hover:text-ivory transition-colors font-semibold pt-1"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp: +91 8766731880</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>

          {/* Form / Success Card */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-2xl p-6 sm:p-10 backdrop-blur-md"
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-champagne/10 border border-champagne/30 text-champagne flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl md:text-3xl text-ivory">Story Request Received</h3>
                    <p className="text-ivory/70 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="text-champagne font-medium">{formData.name}</span>. Our team will review your wedding date and reach out to you within 24 hours.
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-3.5 bg-champagne text-matte-black rounded-full uppercase tracking-widest text-xs font-bold hover:bg-ivory transition-all inline-flex items-center justify-center space-x-2"
                    >
                      <MessageCircle size={16} />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="w-full sm:w-auto px-6 py-3.5 border border-white/20 text-ivory rounded-full uppercase tracking-widest text-xs font-semibold hover:border-champagne hover:text-champagne transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  method="POST"
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {/* Honeypot Spam Defense Field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="bot-honeypot">Leave blank</label>
                    <input
                      id="bot-honeypot"
                      type="text"
                      name="honeypot"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={handleChange}
                    />
                  </div>

                  {errorMessage && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center space-x-3">
                      <AlertCircle size={18} className="shrink-0 text-red-400" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">
                        Your Full Name <span className="text-champagne">*</span>
                      </label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                        placeholder="e.g. Ananya Sharma"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ivory placeholder-white/20 focus:outline-none focus:border-champagne transition-colors text-sm"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">
                        Phone / WhatsApp <span className="text-champagne">*</span>
                      </label>
                      <input 
                        type="tel" 
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="e.g. +91 98765 43210"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ivory placeholder-white/20 focus:outline-none focus:border-champagne transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">
                        Email Address
                      </label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        placeholder="e.g. ananya@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ivory placeholder-white/20 focus:outline-none focus:border-champagne transition-colors text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="date" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">
                        Tentative Wedding / Event Date
                      </label>
                      <input 
                        type="date" 
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ivory placeholder-white/20 focus:outline-none focus:border-champagne transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="location" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">
                        City & Venue Location
                      </label>
                      <input 
                        type="text" 
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        autoComplete="street-address"
                        placeholder="e.g. Nagpur, Mumbai, Udaipur"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ivory placeholder-white/20 focus:outline-none focus:border-champagne transition-colors text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="eventType" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">
                        Experience Type
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full bg-matte-black border border-white/10 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-champagne transition-colors text-sm"
                      >
                        <option value="wedding">Full Wedding Photography & Films</option>
                        <option value="prewedding">Pre-Wedding Conceptual Shoot</option>
                        <option value="destination">Destination Wedding</option>
                        <option value="portrait">Editorial / Couple Portrait</option>
                        <option value="commercial">Commercial / Brand</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[10px] md:text-xs uppercase tracking-widest text-ivory/60">
                      Tell Us About Your Vision & Events <span className="text-champagne">*</span>
                    </label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={3} 
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details about your celebration, expected days, ceremonies, or specific dreams..."
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ivory placeholder-white/20 focus:outline-none focus:border-champagne transition-colors resize-y text-sm"
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full py-4 bg-champagne text-matte-black uppercase tracking-widest text-xs font-bold rounded-lg hover:bg-ivory transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-champagne/10"
                  >
                    {isSubmitting ? (
                      <span>Submitting Inquiry...</span>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Reserve Your Wedding Story</span>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
