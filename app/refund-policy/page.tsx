"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Breadcrumb } from "@/components/Common";

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-4xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Refund Policy" }]} />

          <div className="mt-6 border-b border-border pb-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              Refund & Return Policy
            </h1>
            <p className="text-xs text-muted-foreground mt-1">Last Updated: July 4, 2026</p>
          </div>

          <div className="mt-8 text-sm font-light text-muted-foreground leading-relaxed space-y-6">
            <h3 className="font-bold text-base text-foreground">1. Return Timeline Guarantees</h3>
            <p>
              We provide a premium 30-day return guarantee on all electronics. If you are not completely satisfied with your purchase, you can trigger a prepaid return coordinate label within 30 days of shipment receipt.
            </p>

            <h3 className="font-bold text-base text-foreground">2. Item Condition Requirements</h3>
            <p>
              Returned devices must be in original, unopened packaging conditions, including all accessories, manuals, and protective films. Open items or damaged packaging boxes may be subject to a restocking fee.
            </p>

            <h3 className="font-bold text-base text-foreground">3. Processing Refunds</h3>
            <p>
              Refunds are processed within 3-5 business days upon receiving the returned item at our fulfillment hub. The refund will be credited directly to your original payment coordinates.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
