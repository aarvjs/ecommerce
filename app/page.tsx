"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import Categories from "@/sections/Categories";
import FeaturedProducts from "@/sections/FeaturedProducts";
import Deals from "@/sections/Deals";
import Trending from "@/sections/Trending";
import Brands from "@/sections/Brands";
import WhyChooseUs from "@/sections/WhyChooseUs";
import PromoBanner from "@/sections/PromoBanner";
import Testimonials from "@/sections/Testimonials";
import Stats from "@/sections/Stats";
import LatestBlogs from "@/sections/LatestBlogs";
import FAQ from "@/sections/FAQ";
import Newsletter from "@/sections/Newsletter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-24 md:pt-0">
        <Hero />
        <Brands />
        <Categories />
        <FeaturedProducts />
        <Deals />
        <WhyChooseUs />
        <Trending />
        <PromoBanner />
        <Stats />
        <Testimonials />
        <LatestBlogs />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
