"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Breadcrumb } from "@/components/Common";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-4xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Privacy Policy" }]} />

          <div className="mt-6 border-b border-border pb-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              Privacy & Security Policy
            </h1>
            <p className="text-xs text-muted-foreground mt-1">Last Updated: July 4, 2026</p>
          </div>

          <div className="mt-8 text-sm font-light text-muted-foreground leading-relaxed space-y-6">
            <h3 className="font-bold text-base text-foreground">1. Data Coordinates Collection</h3>
            <p>
              We collect your address details, phone numbers, email credentials, and cart selections solely to facilitate your simulated or genuine transactions. Your data coordinates are treated with absolute privacy and never sold to third-party brokers.
            </p>

            <h3 className="font-bold text-base text-foreground">2. Security & Encryption Standards</h3>
            <p>
              All traffic communicating with our e-commerce server is encrypted using Secure Sockets Layer (SSL) 256-bit protocol. Payment credentials entered in our portal are processed securely via sandboxed mock gateways.
            </p>

            <h3 className="font-bold text-base text-foreground">3. Cookie Configuration</h3>
            <p>
              Our website uses local cookies and LocalStorage caches to persist your shopping cart items, wishlist, compare selections, and theme preferences (light/dark mode). You can configure your browser to reject cookies, though some features may fail to render correctly.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
