"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote } from "lucide-react";
import { SectionTitle, Rating } from "@/components/Common";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Marcus Vance",
    role: "Lead Creative Director",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    rating: 5,
    comment: "The MacBook Pro M4 Max I ordered here completely changed my rendering workflows. Extremely fast processing, secure shipping, and the packaging felt like unboxing a work of art."
  },
  {
    name: "Clara Ostergard",
    role: "Mobile Application Developer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    rating: 5,
    comment: "I love the Nothing aesthetics and phone features. AURA's service was seamless, order updates were instantaneous, and local setup help was very reassuring. Unmatched e-commerce quality."
  },
  {
    name: "Jonathan Hughes",
    role: "Audio Engineer & Producer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    rating: 5,
    comment: "The Sony WH-1000XM5 headphones are simply stellar. Deep noise cancellation and sound staging are exact. AURA shipping arrived a day earlier than anticipated. A premium shop indeed."
  },
  {
    name: "Amina El-Amin",
    role: "Architectural Visualizer",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    rating: 4.8,
    comment: "The LG G4 OLED TV is the best display panel I've owned. The contrast is spectacular. The premium concierge delivery and wall mounting service arranged by AURA was outstanding."
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-muted border-b border-border transition-colors duration-300 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionTitle
          badge="Endorsements"
          title="Customer Testimonials"
          subtitle="Read review details from professionals and creatives who rely on our curated devices."
        />

        {/* Carousel Slider */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            pagination={{ clickable: true, el: ".testimonials-pagination" }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1280: { slidesPerView: 3 }
            }}
            className="!pb-14"
          >
            {testimonials.map((t, idx) => (
              <SwiperSlide key={idx} className="h-full">
                <div className="glass-card rounded-[32px] p-8 border border-border h-full flex flex-col justify-between text-left group hover:bg-card transition-colors duration-300">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <img
                           src={t.avatar}
                           alt={t.name}
                           className="w-11 h-11 rounded-full object-cover border border-border"
                        />
                        <div className="flex flex-col">
                          <span className="font-bold text-sm text-foreground">{t.name}</span>
                          <span className="text-[10px] text-muted-foreground">{t.role}</span>
                        </div>
                      </div>
                      <Quote size={20} className="text-secondary/20 group-hover:text-secondary/40 transition-colors duration-300" />
                    </div>

                    <p className="text-sm font-light text-muted-foreground leading-relaxed italic mb-6">
                      "{t.comment}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <Rating rating={t.rating} size={14} />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination dots container */}
          <div className="testimonials-pagination flex items-center justify-center gap-2 mt-4" />
        </div>
      </div>
    </section>
  );
}
