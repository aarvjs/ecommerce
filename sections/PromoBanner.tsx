"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Ticket } from "lucide-react";
import { Button } from "@/components/Common";

export default function PromoBanner() {
  return (
    <section className="py-20 bg-background transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-primary to-secondary border border-primary/20 text-white min-h-[460px] flex items-center shadow-2xl"
        >
          {/* Decorative glow elements */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/25 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/10 blur-3xl pointer-events-none" />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 md:p-16 w-full items-center">
            {/* Text details column */}
            <div className="z-10 flex flex-col items-start gap-6 text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white/20 text-white rounded-full uppercase tracking-wider">
                <Ticket size={12} /> Seasonal Innovation Sale
              </span>
              
              <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                Enhance Your Audio Workspace
              </h2>
              
              <p className="text-blue-100 font-light text-sm md:text-base leading-relaxed max-w-md">
                Secure up to <span className="text-white font-bold">$100 off</span> on certified high-fidelity noise cancelling acoustic setups. Limited time seasonal pricing.
              </p>

              {/* Coupon showcase */}
              <div className="flex items-center gap-3 bg-white/10 border border-white/20 px-4 py-2.5 rounded-2xl backdrop-blur-md">
                <span className="text-xs text-blue-100 font-medium">Use Checkout Code:</span>
                <span className="text-xs font-black tracking-wider text-white bg-white/20 px-2.5 py-1 rounded-lg">
                  WELCOME10
                </span>
              </div>

              <div className="flex flex-wrap gap-4 mt-2">
                <Link href="/shop?category=Audio">
                  <Button variant="secondary" size="lg" className="hover:scale-105 transition-transform bg-white text-primary border-transparent hover:bg-blue-50">
                    Explore Acoustics <ArrowRight size={16} />
                  </Button>
                </Link>
                <Link href="/shop">
                  <Button variant="outline" size="lg" className="text-white border-white/30 hover:bg-white/10 hover:border-white">
                    Browse All Offers
                  </Button>
                </Link>
              </div>
            </div>

            {/* Image display column */}
            <div className="relative flex justify-center items-center h-full">
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden border border-white/20 animate-float shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600"
                  alt="Acoustic Setup"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
