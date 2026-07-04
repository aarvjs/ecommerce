"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Breadcrumb } from "@/components/Common";

export default function ShippingPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-4xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Shipping Policy" }]} />

          <div className="mt-6 border-b border-border pb-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              Shipping & Delivery Policy
            </h1>
            <p className="text-xs text-muted-foreground mt-1">Last Updated: July 4, 2026</p>
          </div>

          <div className="mt-8 text-sm font-light text-muted-foreground leading-relaxed space-y-6">
            <h3 className="font-bold text-base text-foreground">1. Shipping Charges</h3>
            <p>
              We offer complimentary concierge express shipping on all orders over $150. For standard orders under this threshold, a flat $15 delivery fee applies.
            </p>

            <h3 className="font-bold text-base text-foreground">2. Dispatch Timeline</h3>
            <p>
              Orders are dispatched from our Cupertino fulfillment coordinates within 24 hours of confirmation. For items requiring specialized tech inspections, please allow up to 48 hours for dispatch.
            </p>

            <h3 className="font-bold text-base text-foreground">3. Real-Time Tracking Coordinates</h3>
            <p>
              Once dispatched, a tracking coordinate (e.g. TRK-XXXXXXXX) is registered. You can enter this code in our Order Tracking portal to track the progress of your delivery courier.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
