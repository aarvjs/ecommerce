"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Breadcrumb } from "@/components/Common";

const categoriesData = [
  {
    name: "Laptop",
    title: "Premium Laptops",
    description: "Explore elite notebook computing. From development powerhouses to feather-light convertibles.",
    count: 10,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
    badge: "Apple Intelligence Ready"
  },
  {
    name: "Smartphone",
    title: "Flagship Smartphones",
    description: "The absolute peak of mobile intelligence. Titanium structures, multi-lens cameras, and smart AI engines.",
    count: 10,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    badge: "5G & local NPU Active"
  },
  {
    name: "Tablet",
    title: "Professional Tablets",
    description: "Your digital creative canvas. Tandem OLED screens and ultra-thin form factors for design and media.",
    count: 5,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800",
    badge: "M4 Powered Models"
  },
  {
    name: "Gaming",
    title: "Next-Gen Gaming Gear",
    description: "Level up your gaming experience. AI console upscalers, mechanical keyboards, and 240Hz OLED monitors.",
    count: 10,
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800",
    badge: "Haptic Feedback Enabled"
  },
  {
    name: "Audio",
    title: "High-Resolution Audio",
    description: "Delivering pure acoustic silence. World-class active noise canceling headphones and Dolby Atmos speakers.",
    count: 8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    badge: "Spatial Audio Certified"
  },
  {
    name: "Smart Watch",
    title: "Sleek Wearables",
    description: "Intelligent health concierge right on your wrist. Titanium cases, cellular connectivity, and diving sensors.",
    count: 7,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800",
    badge: "Biometric AI Tracking"
  },
  {
    name: "Camera",
    title: "DSLR & Action Cameras",
    description: "Document raw inspiration. AI focus tracking sensors, 8K video logs, and heavy mechanical stabilizers.",
    count: 5,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
    badge: "Professional Lenses"
  },
  {
    name: "TV",
    title: "Smart TVs & Screens",
    description: "Cinematic performance at home. Mini-LED backlights, QD-OLED colors, and Cognitive Sound processors.",
    count: 5,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800",
    badge: "144Hz QD-OLED Panels"
  }
];

export default function CategoriesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "All Categories" }]} />

          <div className="border-b border-border pb-6 mt-4">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              Aura Product Lines
            </h1>
            <p className="text-sm font-light text-muted-foreground mt-1 max-w-xl">
              Explore our curated classifications of high-end electronics. Handpicked for excellence.
            </p>
          </div>

          {/* Grid list of categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {categoriesData.map((cat, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col md:flex-row rounded-3xl border border-border bg-card hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Visual Image Column */}
                <div className="relative w-full md:w-48 aspect-video md:aspect-square bg-slate-50 overflow-hidden flex-shrink-0">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                </div>

                {/* Details Column */}
                <div className="p-6 flex flex-col justify-between flex-grow text-left">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 text-[9px] font-bold text-secondary bg-secondary/10 rounded-full uppercase tracking-wider">
                        {cat.badge}
                      </span>
                      <span className="text-[10px] font-bold text-muted-foreground ml-auto">{cat.count} models</span>
                    </div>

                    <h3 className="font-extrabold text-lg mt-3 text-foreground">
                      {cat.title}
                    </h3>
                    
                    <p className="text-xs font-light text-muted-foreground mt-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/50">
                    <Link
                      href={`/shop?category=${encodeURIComponent(cat.name)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:text-primary transition-all uppercase tracking-wider"
                    >
                      Browse collection <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
