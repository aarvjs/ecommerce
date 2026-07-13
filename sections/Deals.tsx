"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Flame, ArrowRight, Percent } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/Common";
import { useApp } from "@/context/AppContext";

export default function Deals() {
  const { products } = useApp();
  // Let's set the target date to 2 days in the future
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Target time: End of current day + 24 hours
    const targetTime = new Date();
    targetTime.setHours(targetTime.getHours() + 28);
    targetTime.setMinutes(0);
    targetTime.setSeconds(0);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = targetTime.getTime() - now.getTime();

      if (diff <= 0) {
        clearInterval(timer);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Filter 3 hot discounted products
  const dealProducts = products
    .filter((p) => p.discount >= 15)
    .slice(0, 3);
  return (
    <section className="py-20 bg-background text-foreground relative overflow-hidden border-b border-border transition-colors duration-300">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-12">
          <div className="text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold bg-danger/10 text-danger rounded-full uppercase tracking-wider mb-3">
              <Flame size={12} fill="currentColor" /> Limited Time Deals
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">
              Today's Luxury Offers
            </h2>
            <p className="text-muted-foreground font-light mt-2 max-w-xl">
              Elevated electronics at an unrepeatable valuation. Stock is strictly restricted.
            </p>
          </div>

          {/* Countdown Clock UI */}
          <div className="flex items-center gap-3 bg-card border border-border p-4 rounded-3xl backdrop-blur-md shadow-sm">
            <div className="flex items-center gap-1 text-accent mr-2">
              <Clock size={18} />
              <span className="text-xs uppercase font-bold tracking-wider">Ends In</span>
            </div>
            
            <div className="flex items-center gap-2">
              {[
                { label: "Hrs", value: timeLeft.hours },
                { label: "Min", value: timeLeft.minutes },
                { label: "Sec", value: timeLeft.seconds }
              ].map((item, idx) => (
                <React.Fragment key={idx}>
                  <div className="flex flex-col items-center">
                    <span className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center font-black text-lg tracking-tight">
                      {String(item.value).padStart(2, "0")}
                    </span>
                    <span className="text-[9px] text-muted-foreground uppercase tracking-widest mt-1 font-bold">
                      {item.label}
                    </span>
                  </div>
                  {idx < 2 && <span className="font-bold text-lg text-slate-500 mb-5">:</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Deals Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dealProducts.map((product, idx) => {
            const discPrice = product.price * (1 - product.discount / 100);
            // Simulated stock percentage remaining
            const stockProgress = 35 + (idx * 20); // 35%, 55%, 75%
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-card border border-border rounded-[32px] overflow-hidden p-6 hover:shadow-xl hover:border-border-hover transition-all duration-300 flex flex-col text-left"
              >
                {/* Image and discount badge */}
                <Link href={`/product/${product.id}`} className="relative aspect-video rounded-2xl overflow-hidden bg-muted flex-shrink-0">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 bg-danger text-white text-xs font-black px-2.5 py-1 rounded-full flex items-center gap-0.5 tracking-wider uppercase">
                    <Percent size={12} /> {product.discount}% OFF
                  </span>
                </Link>

                <div className="flex flex-col flex-1 mt-5">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                    {product.brand}
                  </span>
                  
                  <Link href={`/product/${product.id}`} className="font-bold text-lg mt-1 text-foreground hover:text-secondary transition-colors line-clamp-1">
                    {product.name}
                  </Link>

                  {/* Stock Progress UI */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-1.5 font-medium">
                      <span className="text-muted-foreground">Items Available</span>
                      <span className="text-accent">{product.stock} left</span>
                    </div>
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full transition-all duration-500"
                        style={{ width: `${stockProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Pricing and CTAs */}
                  <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-border">
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground line-through">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-xl font-black text-foreground">
                        {formatPrice(discPrice)}
                      </span>
                    </div>

                    <Link href={`/product/${product.id}`}>
                      <Button variant="accent" size="sm" className="hover:scale-105 transition-transform">
                        Claim Deal <ArrowRight size={12} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
