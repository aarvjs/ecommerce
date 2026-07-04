"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, CheckCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/Common";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setEmail("");
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <section className="py-20 bg-muted border-b border-border transition-colors duration-300 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-accent/15 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-secondary/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glassmorphism rounded-[40px] border border-border p-8 md:p-16 text-center max-w-4xl mx-auto shadow-xl relative overflow-hidden"
        >
          <div className="flex flex-col items-center gap-4 max-w-xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-bold text-primary bg-primary/10 rounded-full uppercase tracking-wider">
              <Sparkles size={12} /> Member Club
            </span>

            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">
              Subscribe to AURA Journal
            </h2>

            <p className="text-sm font-light text-muted-foreground leading-relaxed">
              Unlock priority access to upcoming launches, secret seasonal coupon events, and comprehensive technological reports.
            </p>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="w-full mt-6 flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center bg-card border border-border p-2 rounded-[24px] sm:rounded-full shadow-sm focus-within:ring-2 focus-within:ring-primary/35 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 pl-4 flex-1">
                    <Mail size={18} className="text-muted-foreground" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your professional email address..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border-none text-sm outline-none text-foreground placeholder:text-muted-foreground py-2"
                    />
                  </div>
                  <Button type="submit" variant="primary" className="rounded-[16px] sm:rounded-full py-3 px-8 cursor-pointer select-none">
                    Subscribe
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full mt-6 py-4 px-6 rounded-2xl bg-success/10 border border-success-custom/20 text-success-custom flex items-center justify-center gap-2.5"
                >
                  <CheckCircle size={18} />
                  <span className="text-sm font-bold">Thank you! You are now subscribed to the AURA concierge journal.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
