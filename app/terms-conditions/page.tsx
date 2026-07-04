"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Breadcrumb } from "@/components/Common";

export default function TermsConditionsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-4xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Terms of Service" }]} />

          <div className="mt-6 border-b border-border pb-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              Terms & Conditions
            </h1>
            <p className="text-xs text-muted-foreground mt-1">Last Updated: July 4, 2026</p>
          </div>

          <div className="mt-8 text-sm font-light text-muted-foreground leading-relaxed space-y-6">
            <h3 className="font-bold text-base text-foreground">1. User Agreement</h3>
            <p>
              By accessing this website, you agree to comply with our Terms of Service. AURA reserves the right to suspend account access for users engaging in fraudulent activities.
            </p>

            <h3 className="font-bold text-base text-foreground">2. Purchase Valuations</h3>
            <p>
              Product valuations and stock availability are subject to change. AURA commits to providing accurate descriptions and specs; however, minor configuration differences may arise.
            </p>

            <h3 className="font-bold text-base text-foreground">3. Simulated Transactions Warning</h3>
            <p>
              Please note that several options on this website operate in a fully simulated sandboxed environment (such as payment processing and delivery tracking). No actual credit cards are billed.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
