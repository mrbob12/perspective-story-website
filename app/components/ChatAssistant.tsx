"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "ai/react";

const quickPrompts = [
  "What photography packages do you offer?",
  "Pre-wedding shoot locations?",
  "Destination wedding coverage",
  "Check dates & booking process",
];

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { messages, input, setInput, handleInputChange, handleSubmit, isLoading } = useChat({
    initialMessages: [
      { 
        id: "initial", 
        role: "assistant", 
        content: "Welcome to The Perspective Story. I'm your studio concierge. How can I assist you with your wedding, pre-wedding, or film inquiries today?" 
      }
    ]
  });

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handlePromptClick = (promptText: string) => {
    setInput(promptText);
  };

  return (
    <>
      {/* Floating Concierge Trigger */}
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5, type: "spring", stiffness: 200 }}
        className="fixed bottom-24 right-6 z-40 bg-matte-black/90 backdrop-blur-md text-champagne p-3.5 sm:p-4 rounded-full shadow-2xl hover:scale-110 hover:border-champagne transition-all duration-300 flex items-center justify-center border border-champagne/40 group cursor-pointer"
        aria-label="Open Studio AI Concierge"
      >
        <MessageSquare size={24} className="group-hover:rotate-6 transition-transform" />
        <span className="absolute right-full mr-3 bg-matte-black/95 text-ivory border border-champagne/30 text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none font-sans font-medium">
          Ask Studio Concierge
        </span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-4 sm:right-6 z-[60] w-[calc(100vw-2rem)] sm:w-[380px] bg-matte-black/95 border border-champagne/40 shadow-2xl rounded-2xl overflow-hidden flex flex-col h-[530px] max-h-[82vh] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="bg-white/[0.04] border-b border-champagne/20 p-4 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-champagne/10 border border-champagne/40 flex items-center justify-center text-champagne">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="font-serif text-sm text-ivory tracking-wide">Studio Concierge</h3>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-champagne">The Perspective Story</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="text-ivory/60 hover:text-champagne p-1 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close Chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div key={msg.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] p-3.5 rounded-2xl leading-relaxed ${
                        isUser
                          ? "bg-champagne text-matte-black font-medium rounded-tr-xs"
                          : "bg-white/[0.05] text-ivory border border-white/10 rounded-tl-xs"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/[0.05] border border-white/10 rounded-2xl rounded-tl-xs p-3 flex space-x-1.5 items-center">
                    <div className="w-1.5 h-1.5 bg-champagne rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-champagne rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-1.5 h-1.5 bg-champagne rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar">
                {quickPrompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handlePromptClick(p)}
                    className="shrink-0 text-[10px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-champagne/20 text-ivory/80 hover:text-champagne border border-white/10 hover:border-champagne/30 transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <form onSubmit={handleSubmit} className="p-3 bg-white/[0.02] border-t border-champagne/20 flex gap-2 items-center">
              <input
                type="text"
                value={input}
                onChange={handleInputChange}
                placeholder="Ask about dates, films, or pricing..."
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs text-ivory placeholder-ivory/30 focus:outline-none focus:border-champagne transition-colors"
                disabled={isLoading}
              />
              <button 
                type="submit" 
                className="bg-champagne text-matte-black p-2.5 rounded-full hover:bg-ivory transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
                disabled={!input.trim() || isLoading}
                aria-label="Send Message"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
