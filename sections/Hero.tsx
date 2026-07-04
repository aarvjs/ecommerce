"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/Common";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    id: 1,
    badge: "Special Premiere Offer",
    title: "MacBook Pro M4 Max",
    subtitle: "Absolute computing power. Re-engineered with Apple Intelligence for extreme productivity and creators.",
    cta: "Configure Yours",
    link: "/shop?search=MacBook",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1000",
    bgColor: "from-slate-50 to-slate-100 text-foreground dark:from-slate-900 dark:to-slate-950 dark:text-white"
  },
  {
    id: 2,
    badge: "Introducing Flagship AI",
    title: "Galaxy S25 Ultra",
    subtitle: "Explore new heights of mobile intelligence. Titanium durability, built-in S Pen, and 200MP camera system.",
    cta: "Explore Device",
    link: "/shop?search=S25",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1000",
    bgColor: "from-blue-50 to-indigo-100 text-foreground dark:from-blue-950 dark:to-slate-950 dark:text-white"
  },
  {
    id: 3,
    badge: "Industry-Leading Audio",
    title: "Sony WH-1000XM5",
    subtitle: "Experience pure silence. Auto noise optimizer adjusting microphones instantly to your environment.",
    cta: "Purchase Now",
    link: "/shop?search=XM5",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000",
    bgColor: "from-cyan-50 to-sky-100 text-foreground dark:from-[#0a1526] dark:to-slate-950 dark:text-white"
  }
];

export default function Hero() {
  return (
    <section className="relative w-full h-[95vh] min-h-[600px] overflow-hidden bg-background">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true, el: ".hero-swiper-pagination" }}
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="relative w-full h-full">
            {/* Slide Background with subtle gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.bgColor}`} />

            {/* Content Container */}
            <div className="absolute inset-0 flex items-center">
              <div className="mx-auto max-w-7xl w-full px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Content Block */}
                <div className="z-10 flex flex-col items-start gap-6 max-w-xl text-left">
                  <motion.span
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold tracking-widest text-accent bg-accent/15 rounded-full uppercase glow-cyan"
                  >
                    <Sparkles size={12} /> {slide.badge}
                  </motion.span>
                  
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground dark:text-white leading-[1.1]"
                  >
                    {slide.title}
                  </motion.h1>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-muted-foreground dark:text-slate-300 font-light text-base md:text-lg leading-relaxed"
                  >
                    {slide.subtitle}
                  </motion.p>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="flex flex-wrap gap-4 mt-2"
                  >
                    <Link href={slide.link}>
                      <Button variant="accent" size="lg" className="hover:scale-105 transition-transform">
                        {slide.cta} <ArrowRight size={16} />
                      </Button>
                    </Link>
                    <Link href="/shop">
                      <Button variant="outline" size="lg">
                        Explore Collection
                      </Button>
                    </Link>
                  </motion.div>
                </div>

                {/* Image Block with Float Animation */}
                <div className="relative flex justify-center lg:justify-end items-center h-full">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[460px] lg:h-[460px] rounded-[40px] overflow-hidden border border-border shadow-2xl animate-float group"
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4000ms]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </motion.div>
                  {/* Decorative Background Glows */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-accent/20 blur-3xl -z-10 pointer-events-none" />
                  <div className="absolute top-1/3 left-2/3 w-60 h-60 rounded-full bg-secondary/20 blur-3xl -z-10 pointer-events-none" />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Premium Pagination Indicator */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center">
        <div className="hero-swiper-pagination flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-border backdrop-blur-md" />
      </div>
    </section>
  );
}
