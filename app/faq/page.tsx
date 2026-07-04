"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSection from "@/sections/FAQ";
import { Breadcrumb } from "@/components/Common";

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Support & FAQ" }]} />
          
          <div className="mt-6 border-b border-border pb-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              Aura Support Center
            </h1>
            <p className="text-sm font-light text-muted-foreground mt-1 max-w-xl">
              Browse our catalog of answers. If you cannot find what you are looking for, please transmit a message on our contact page.
            </p>
          </div>
        </div>
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
