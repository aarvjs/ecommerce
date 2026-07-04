"use client";

import React from "react";
import Link from "next/link";
import { Compass, Home, ShoppingCart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/Common";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-28 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-lg px-6 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-primary/5 text-primary dark:bg-white/5 dark:text-white flex items-center justify-center mx-auto border border-border animate-bounce">
            <Compass size={28} />
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight">404 - Lost Coordinate</h1>
            <p className="text-sm font-light text-muted-foreground max-w-sm mx-auto leading-relaxed">
              We couldn't locate this page. It may have been relocated or archived in our digital warehouse.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center pt-4">
            <Link href="/">
              <Button variant="primary" className="px-8 cursor-pointer flex items-center gap-1.5 justify-center">
                <Home size={14} /> Return Home
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" className="px-8 cursor-pointer flex items-center gap-1.5 justify-center">
                <ShoppingCart size={14} /> Browse Shop
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
