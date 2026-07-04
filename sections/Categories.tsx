"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Laptop,
  Smartphone,
  Tablet,
  Gamepad2,
  Tv,
  Headphones,
  Watch,
  Camera,
  ArrowRight
} from "lucide-react";
import { SectionTitle } from "@/components/Common";

const categories = [
  {
    name: "Laptop",
    label: "Laptops",
    count: "10 products",
    icon: Laptop,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600",
    color: "from-blue-600 to-indigo-600"
  },
  {
    name: "Smartphone",
    label: "Smartphones",
    count: "10 products",
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    color: "from-cyan-500 to-blue-600"
  },
  {
    name: "Tablet",
    label: "Tablets",
    count: "5 products",
    icon: Tablet,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
    color: "from-purple-600 to-pink-600"
  },
  {
    name: "Gaming",
    label: "Gaming Gear",
    count: "10 products",
    icon: Gamepad2,
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600",
    color: "from-red-600 to-orange-600"
  },
  {
    name: "Audio",
    label: "Premium Audio",
    count: "8 products",
    icon: Headphones,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    color: "from-emerald-500 to-teal-600"
  },
  {
    name: "Smart Watch",
    label: "Wearables",
    count: "7 products",
    icon: Watch,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600",
    color: "from-rose-500 to-red-600"
  },
  {
    name: "Camera",
    label: "DSLR & Action",
    count: "5 products",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    color: "from-amber-500 to-orange-600"
  },
  {
    name: "TV",
    label: "Smart TVs",
    count: "5 products",
    icon: Tv,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600",
    color: "from-violet-600 to-purple-600"
  }
];

export default function Categories() {
  return (
    <section className="py-20 bg-muted border-b border-border transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionTitle
          badge="Product Lines"
          title="Browse Premium Collections"
          subtitle="Explore state-of-the-art designs tailored precisely for your digital life."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <Link
                  href={`/shop?category=${encodeURIComponent(category.name)}`}
                  className="group relative flex flex-col h-60 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border bg-card cursor-pointer"
                >
                  {/* Background Image with Zoom on Hover */}
                  <div className="absolute inset-0 z-0">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.7] dark:brightness-[0.5]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>

                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 z-10 w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                    <Icon size={20} />
                  </div>

                  {/* Text Details */}
                  <div className="absolute inset-x-0 bottom-0 p-5 z-10 flex flex-col justify-end text-white text-left">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300">
                      {category.count}
                    </span>
                    <h3 className="text-lg font-bold tracking-tight mt-0.5 mb-1 text-white">
                      {category.label}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Shop Now <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
