"use client";

import React from "react";
import { brands } from "@/data/mockData";

export default function Brands() {
  // Duplicate list of brands to ensure seamless infinite looping scroll
  const repeatedBrands = [...brands, ...brands, ...brands];

  return (
    <section className="py-12 bg-background border-y border-border overflow-hidden transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <h3 className="text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-8">
          Authorized Global Retailer For Top Brands
        </h3>

        {/* Infinite Ticker Container */}
        <div className="relative w-full flex overflow-x-hidden">
          <div className="flex gap-20 py-4 animate-infinite-scroll min-w-full items-center">
            {repeatedBrands.map((brand, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center font-black text-2xl md:text-3xl tracking-widest text-foreground/30 dark:text-foreground/20 hover:text-foreground/80 dark:hover:text-foreground/80 transition-colors duration-300 select-none uppercase"
              >
                {brand.name}
              </div>
            ))}
          </div>
          
          {/* Edge Blur Overlays for premium slider blending */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </section>
  );
}
