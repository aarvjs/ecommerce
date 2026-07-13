"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/Common";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const slides = [
  {
    id: 1,
    badge: "Special Premiere Offer",
    title: "MacBook Pro M4 Max",
    subtitle: "Absolute computing power. Re-engineered with Apple Intelligence for extreme productivity, developers, and creators.",
    cta: "Configure Yours",
    link: "/shop?search=MacBook",
    image: "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?w=1600&auto=format&fit=crop&q=80",
    overlay: "bg-black/25"
  },
  {
    id: 2,
    badge: "Introducing Flagship AI",
    title: "Galaxy S25 Ultra",
    subtitle: "Explore new heights of mobile intelligence. Titanium durability, built-in S Pen, and 200MP camera system.",
    cta: "Shop Now",
    link: "/shop?search=S25",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=1600&auto=format&fit=crop&q=80",
    overlay: "bg-black/30"
  },
  {
    id: 3,
    badge: "Trending Innovation",
    title: "Ultrawide Gaming Setup",
    subtitle: "Immerse yourself in next-gen gameplay with high frame rates, ray tracing, and ultra-low latency response times.",
    cta: "Equip Setup",
    link: "/shop?search=Gaming",
    image: "https://images.unsplash.com/photo-1600861195091-690c92f1d2cc?w=1600&auto=format&fit=crop&q=80",
    overlay: "bg-black/20"
  },
  {
    id: 4,
    badge: "Home Theater Masterpiece",
    title: "8K OLED CineMax TV",
    subtitle: "Pixel-perfect self-lit contrast and spectacular colors. Elevate your home theater to a masterclass cinema level.",
    cta: "Claim Offer",
    link: "/shop?search=TV",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1600&auto=format&fit=crop&q=80",
    overlay: "bg-black/35"
  },
  {
    id: 5,
    badge: "Creator's Essential",
    title: "Sony Alpha 7R V",
    subtitle: "Capture details with 61.0MP, next-generation AI autofocus, and cinematic 8K video recording.",
    cta: "Order Alpha",
    link: "/shop?search=Camera",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1600&auto=format&fit=crop&q=80",
    overlay: "bg-black/20"
  },
  {
    id: 6,
    badge: "Premium Wearable",
    title: "Aura Smart Watch Pro",
    subtitle: "Keep track of physical coordinates, heart-rate diagnostics, and instant cellular synchronization.",
    cta: "Acquire Watch",
    link: "/shop?search=Watch",
    image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=1600&auto=format&fit=crop&q=80",
    overlay: "bg-black/25"
  }
];

export default function Hero() {
  return (
    <section className="relative w-full h-[70vh] sm:h-[80vh] lg:h-[95vh] min-h-[500px] sm:min-h-[600px] overflow-hidden bg-background group/hero">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        speed={1000}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true, el: ".hero-swiper-pagination-custom" }}
        navigation={{
          prevEl: ".hero-swiper-button-prev-custom",
          nextEl: ".hero-swiper-button-next-custom",
        }}
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="relative w-full h-full">
            {({ isActive }) => (
              <>
                {/* Full Background Image */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>

                {/* Dark Overlay for Readability */}
                <div className={`absolute inset-0 ${slide.overlay} transition-opacity duration-500`} />

                {/* Content Container */}
                <div className="absolute inset-0 flex items-center">
                  <div className="mx-auto max-w-7xl w-full px-6 md:px-8 text-left">
                    <div className="z-10 flex flex-col items-start gap-4 sm:gap-6 max-w-2xl text-white">
                      {isActive && (
                        <>
                          <motion.span
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[10px] sm:text-xs font-bold tracking-widest text-accent bg-accent/20 rounded-full uppercase backdrop-blur-sm shadow-sm"
                          >
                            <Sparkles size={12} className="text-accent animate-pulse" /> {slide.badge}
                          </motion.span>
                          
                          <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] drop-shadow-md"
                          >
                            {slide.title}
                          </motion.h1>
                          
                          <motion.p
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="text-slate-200 font-light text-sm sm:text-base md:text-lg leading-relaxed max-w-xl drop-shadow"
                          >
                            {slide.subtitle}
                          </motion.p>
                          
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="flex flex-wrap gap-4 mt-2 sm:mt-4"
                          >
                            <Link href={slide.link}>
                              <Button variant="accent" size="lg" className="hover:scale-105 transition-transform shadow-lg cursor-pointer">
                                Shop Now <ArrowRight size={16} />
                              </Button>
                            </Link>
                            <Link href="/shop">
                              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 shadow-lg cursor-pointer">
                                Explore Collection
                              </Button>
                            </Link>
                          </motion.div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Arrows */}
      <button className="hero-swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glassmorphism flex items-center justify-center text-foreground hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-primary transition-all duration-300 shadow-md cursor-pointer select-none opacity-0 group-hover/hero:opacity-100 focus:opacity-100 hover:scale-105 active:scale-95 border border-border/40">
        <ChevronLeft size={20} />
      </button>
      <button className="hero-swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glassmorphism flex items-center justify-center text-foreground hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-primary transition-all duration-300 shadow-md cursor-pointer select-none opacity-0 group-hover/hero:opacity-100 focus:opacity-100 hover:scale-105 active:scale-95 border border-border/40">
        <ChevronRight size={20} />
      </button>

      {/* Premium Custom Pagination dots */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center">
        <div className="hero-swiper-pagination-custom flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-black/30 border border-white/10 backdrop-blur-md" />
      </div>
    </section>
  );
}

