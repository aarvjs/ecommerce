"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { SectionTitle } from "@/components/Common";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

const tabs = [
  { id: "all", label: "All Featured" },
  { id: "Laptop", label: "Laptops" },
  { id: "Smartphone", label: "Phones" },
  { id: "Audio", label: "Audio" },
  { id: "Gaming", label: "Gaming" }
];

export default function FeaturedProducts() {
  const { products } = useApp();
  const [activeTab, setActiveTab] = useState("all");

  const featured = products.filter((p) => p.featured);
  
  const filteredProducts = activeTab === "all"
    ? featured
    : featured.filter((p) => p.category === activeTab);

  // We want to limit to 8 products for a clean grid layout
  const displayedProducts = filteredProducts.slice(0, 8);

  return (
    <section className="py-20 bg-background transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionTitle
          badge="Curated Selection"
          title="Featured Innovations"
          subtitle="Explore our flagship releases representing the absolute pinnacle of luxury performance."
        />

        {/* Tab Filters */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer border",
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "border-border hover:border-border-hover text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {displayedProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={product.id}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
