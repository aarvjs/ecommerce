"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  Clock,
  CheckCircle
} from "lucide-react";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-muted border-t border-border text-foreground transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Info Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-max">
              <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-black text-xl tracking-tighter dark:bg-white dark:text-primary group-hover:scale-105 transition-transform duration-300">
                A
              </span>
              <span className="font-extrabold text-xl tracking-widest text-foreground">
                AURA
              </span>
            </Link>
            <p className="text-sm font-light text-muted-foreground leading-relaxed max-w-sm">
              We design and curate premium consumer electronics for audiophiles, creators, and enthusiasts. Blending luxury aesthetics with cutting-edge performance.
            </p>
            <div className="flex flex-col gap-3.5 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-secondary flex-shrink-0" />
                <span>1 Infinite Loop, Cupertino, CA 95014</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-secondary flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-secondary flex-shrink-0" />
                <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
              </div>
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { 
                  icon: (
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  ), 
                  href: "https://instagram.com" 
                },
                { 
                  icon: (
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                    </svg>
                  ), 
                  href: "https://twitter.com" 
                },
                { 
                  icon: (
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  ), 
                  href: "https://facebook.com" 
                },
                { 
                  icon: (
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                    </svg>
                  ), 
                  href: "https://youtube.com" 
                },
                { 
                  icon: (
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  ), 
                  href: "https://github.com" 
                }
              ].map(({ icon, href }, idx) => (
                <a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-border hover:bg-muted hover:text-secondary text-foreground transition-all duration-200 cursor-pointer"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Company
            </h4>
            <ul className="flex flex-col gap-3 text-sm font-medium">
              {[
                { label: "About Our Brand", href: "/about" },
                { label: "Latest Editorial", href: "/blogs" },
                { label: "Store Locations", href: "/contact" },
                { label: "Help Center & FAQ", href: "/faq" },
                { label: "Track Your Order", href: "/track-order" },
                { label: "Member Account", href: "/my-account" }
              ].map(({ label, href }, idx) => (
                <li key={idx}>
                  <Link
                    href={href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Category Column */}
          <div className="flex flex-col gap-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Top Categories
            </h4>
            <ul className="flex flex-col gap-3 text-sm font-medium">
              {[
                { label: "Premium Laptops", href: "/shop?category=Laptop" },
                { label: "Flagship Phones", href: "/shop?category=Smartphone" },
                { label: "High-Res Audio", href: "/shop?category=Audio" },
                { label: "Next-Gen Gaming", href: "/shop?category=Gaming" },
                { label: "OLED & Smart TVs", href: "/shop?category=TV" },
                { label: "Smart Watches", href: "/shop?category=Smart%20Watch" }
              ].map(({ label, href }, idx) => (
                <li key={idx}>
                  <Link
                    href={href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Policies Column */}
          <div className="flex flex-col gap-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Legal Framework
            </h4>
            <ul className="flex flex-col gap-3 text-sm font-medium">
              {[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Refund & Returns", href: "/refund-policy" },
                { label: "Shipping Terms", href: "/shipping-policy" },
                { label: "Terms of Service", href: "/terms-conditions" }
              ].map(({ label, href }, idx) => (
                <li key={idx}>
                  <Link
                    href={href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <span className="text-xs text-muted-foreground font-medium">
              &copy; {new Date().getFullYear()} AURA. All rights reserved. Created with absolute premium precision.
            </span>
          </div>

          {/* Payment Badges */}
          <div className="flex items-center gap-3.5 opacity-60">
            {["Visa", "Mastercard", "Amex", "Paypal", "ApplePay"].map((card) => (
              <span
                key={card}
                className="px-3.5 py-1 text-[10px] font-bold border border-border rounded-md text-foreground bg-muted"
              >
                {card}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-primary text-primary-foreground hover:bg-opacity-95 shadow-xl transition-all active:scale-95 cursor-pointer flex items-center justify-center dark:bg-white dark:text-primary"
            aria-label="Back to Top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
