"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight, Flame } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { SectionTitle } from "@/components/Common";
import { useApp } from "@/context/AppContext";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export default function Trending() {
  const { products } = useApp();
  const trendingProducts = products.filter((p) => p.trending);

  return (
    <section className="py-20 bg-muted border-b border-border transition-colors duration-300 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
          <SectionTitle
            align="left"
            badge="Top Trending"
            title="Sought-After Innovations"
            subtitle="The products being added to setups around the globe right now."
          />

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <button className="trending-prev w-12 h-12 rounded-full border border-border hover:bg-card hover:border-border-hover text-foreground flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 shadow-sm">
              <ArrowLeft size={18} />
            </button>
            <button className="trending-next w-12 h-12 rounded-full border border-border hover:bg-card hover:border-border-hover text-foreground flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 shadow-sm">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel Slider */}
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          navigation={{
            prevEl: ".trending-prev",
            nextEl: ".trending-next"
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 }
          }}
          className="!overflow-visible"
        >
          {trendingProducts.map((product) => (
            <SwiperSlide key={product.id} className="py-2">
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
