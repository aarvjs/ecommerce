"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Package,
  Search,
  CheckCircle,
  Truck,
  RotateCcw,
  Shield,
  FileText,
  User
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Breadcrumb, Loader, EmptyState } from "@/components/Common";
import { formatPrice } from "@/lib/utils";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const { getOrder } = useApp();

  const [inputCode, setInputCode] = useState("");
  const [activeOrder, setActiveOrder] = useState<any>(null);
  const [searched, setSearched] = useState(false);

  // Sync from query params
  useEffect(() => {
    const code = searchParams.get("code");
    if (code) {
      setInputCode(code);
      const match = getOrder(code);
      if (match) {
        setActiveOrder(match);
      }
      setSearched(true);
    }
  }, [searchParams, getOrder]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim()) {
      const match = getOrder(inputCode.trim());
      setActiveOrder(match || null);
      setSearched(true);
    }
  };

  const steps = [
    { label: "Order Registered", desc: "Your order details have been queued for assembly.", status: "pending" },
    { label: "Tech Inspection", desc: "AURA specialists are performing checks on display and battery modules.", status: "processing" },
    { label: "Dispatched", desc: "Item package handed over to concierge express delivery courier.", status: "shipped" },
    { label: "Delivered", desc: "Device successfully received at delivery coordinate address.", status: "delivered" }
  ];

  // Derive active index based on simulated status (orders default to pending, but we can mock it)
  const getActiveIndex = (status: string) => {
    if (status === "delivered") return 3;
    if (status === "shipped") return 2;
    if (status === "processing") return 1;
    return 0; // pending
  };

  const activeIdx = activeOrder ? getActiveIndex(activeOrder.status) : 0;

  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-4xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Order Tracking" }]} />

          <h1 className="text-3xl md:text-4xl font-extrabold mt-4 text-foreground tracking-tight">
            Track Delivery Coordinates
          </h1>
          <p className="text-sm font-light text-muted-foreground mt-1">
            Check the live progress of your premium technological investments.
          </p>

          {/* Search bar input */}
          <form onSubmit={handleTrackSubmit} className="mt-8 flex gap-3 bg-card border border-border p-2.5 rounded-[24px] shadow-sm max-w-xl">
            <input
              type="text"
              placeholder="Enter simulated order ID (e.g. ord-123456) or tracking code..."
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              className="flex-grow px-4 py-2 bg-transparent border-none text-sm outline-none text-foreground placeholder:text-muted-foreground"
            />
            <Button type="submit" variant="primary" className="rounded-[18px] py-2 px-6 cursor-pointer">
              <Search size={14} /> Track Status
            </Button>
          </form>

          {/* Result details */}
          {searched && (
            <div className="mt-12 space-y-10">
              {activeOrder ? (
                <>
                  {/* Status Timeline Card */}
                  <div className="bg-card border border-border rounded-[32px] p-6 md:p-8 shadow-sm text-left">
                    <h3 className="font-bold text-lg text-foreground border-b border-border/50 pb-3 flex items-center justify-between">
                      <span>Tracking Status</span>
                      <span className="text-xs text-secondary font-black uppercase tracking-wider">{activeOrder.id}</span>
                    </h3>

                    {/* Timeline Tracker */}
                    <div className="relative mt-8 pl-8 border-l border-border/80 space-y-8 text-left">
                      {steps.map((step, idx) => {
                        const isDone = idx <= activeIdx;
                        const isCurrent = idx === activeIdx;
                        return (
                          <div key={idx} className="relative">
                            {/* Dot Icon indicator */}
                            <span className={`absolute -left-[41px] top-0.5 w-6 h-6 rounded-full border flex items-center justify-center text-xs transition-colors duration-300 bg-card ${
                              isDone
                                ? "border-success-custom text-success-custom"
                                : "border-border text-muted-foreground"
                            }`}>
                              {isDone ? <CheckCircle size={12} fill="currentColor" className="text-white bg-success rounded-full" /> : idx + 1}
                            </span>

                            <div className="flex flex-col gap-0.5">
                              <h4 className={`font-bold text-sm ${isDone ? "text-foreground" : "text-muted-foreground"}`}>
                                {step.label}
                                {isCurrent && (
                                  <span className="ml-2 px-2 py-0.5 text-[9px] font-bold text-success-custom bg-success/10 rounded uppercase tracking-wider">
                                    Current
                                  </span>
                                )}
                              </h4>
                              <p className="text-xs text-muted-foreground font-light leading-relaxed max-w-md">
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Summary coordinates */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    {/* Products details */}
                    <div className="bg-card border border-border rounded-[32px] p-6 shadow-sm">
                      <h4 className="font-bold text-base text-foreground mb-4 border-b border-border/50 pb-2 flex items-center gap-1.5">
                        <FileText size={16} /> Order Contents
                      </h4>
                      <div className="space-y-3">
                        {activeOrder.items.map((item: any) => (
                          <div key={item.product.id} className="flex items-center gap-3">
                            <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-10 object-cover rounded-xl bg-slate-50 border border-border" />
                            <div className="min-w-0 flex-1">
                              <h5 className="text-xs font-bold truncate text-foreground">{item.product.name}</h5>
                              <p className="text-[10px] text-muted-foreground">Quantity: {item.quantity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Delivery address details */}
                    <div className="bg-card border border-border rounded-[32px] p-6 shadow-sm">
                      <h4 className="font-bold text-base text-foreground mb-4 border-b border-border/50 pb-2 flex items-center gap-1.5">
                        <User size={16} /> Destination Details
                      </h4>
                      <div className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
                        <p className="font-bold text-foreground">{activeOrder.shippingAddress.fullName}</p>
                        <p>{activeOrder.shippingAddress.address}</p>
                        <p>{activeOrder.shippingAddress.city}, {activeOrder.shippingAddress.postalCode}</p>
                        <p>{activeOrder.shippingAddress.country}</p>
                        <p className="pt-2 border-t border-border/55 mt-2">
                          <span className="font-semibold text-foreground">Phone:</span> {activeOrder.shippingAddress.phone}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-card border border-border rounded-[32px] p-8 text-center text-muted-foreground max-w-xl mx-auto shadow-sm">
                  <Package size={32} className="mx-auto text-slate-300 mb-4" />
                  <h4 className="font-bold text-base text-foreground mb-1">Simulated Tracking Code Not Found</h4>
                  <p className="text-xs font-light max-w-sm mx-auto leading-relaxed">
                    We couldn't locate this code in local storage orders. Please place a test order on the checkout page to generate a tracking code.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function TrackOrder() {
  return (
    <Suspense fallback={<Loader fullPage />}>
      <TrackOrderContent />
    </Suspense>
  );
}
