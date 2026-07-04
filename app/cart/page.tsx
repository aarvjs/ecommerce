"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Trash2,
  ArrowRight,
  ShoppingBag,
  Ticket,
  ChevronRight,
  ShieldCheck,
  RotateCcw
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Breadcrumb, EmptyState } from "@/components/Common";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart
  } = useApp();

  const [promoCode, setPromoCode] = useState("");
  const [activeDiscount, setActiveDiscount] = useState(false);
  const [promoError, setPromoError] = useState("");

  const cartSubtotal = cart.reduce(
    (sum, item) =>
      sum + item.product.price * (1 - item.product.discount / 100) * item.quantity,
    0
  );

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "WELCOME10") {
      setActiveDiscount(true);
      setPromoError("");
    } else {
      setPromoError("Invalid code. Try entering WELCOME10.");
      setActiveDiscount(false);
    }
  };

  const discountAmount = activeDiscount ? cartSubtotal * 0.1 : 0;
  const shippingCharge = cartSubtotal > 150 ? 0 : 15;
  const finalTotal = cartSubtotal - discountAmount + shippingCharge;

  if (cart.length === 0) {
    return (
      <>
        <Navbar />
        <main className="flex-grow pt-24">
          <EmptyState
            icon={<ShoppingBag size={48} className="text-muted-foreground" />}
            title="Your Cart is Empty"
            description="Explore our collections of high-end consumer electronics to add premium devices to your cart."
            actionLabel="Start Shopping"
            actionHref="/shop"
          />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Shopping Cart" }]} />

          <h1 className="text-3xl md:text-4xl font-extrabold mt-4 text-foreground tracking-tight">
            Review Your Acquisitions
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-8">
            {/* Items Column (Lg: 8 columns) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="bg-card border border-border rounded-3xl p-6 shadow-sm overflow-hidden">
                <div className="flex flex-col gap-6">
                  {cart.map((item, idx) => {
                    const price = item.product.price * (1 - item.product.discount / 100);
                    return (
                      <div
                        key={`${item.product.id}-${item.selectedColor || ""}`}
                        className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6 pb-6 border-b border-border/50 last:border-none last:pb-0"
                      >
                        {/* Info details */}
                        <div className="flex items-center gap-4 flex-1">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-2xl bg-slate-50 border border-border"
                          />
                          <div className="min-w-0">
                            <Link href={`/product/${item.product.id}`} className="font-bold text-sm text-foreground hover:text-secondary transition-colors truncate block">
                              {item.product.name}
                            </Link>
                            <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                              <span>Brand: {item.product.brand}</span>
                              {item.selectedColor && (
                                <>
                                  <span>|</span>
                                  <span>Color: {item.selectedColor}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Adjust qty & pricing */}
                        <div className="flex items-center justify-between sm:justify-end gap-8 flex-wrap">
                          {/* Qty adjust */}
                          <div className="flex items-center border border-border rounded-full p-0.5 bg-card">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-full hover:bg-muted text-foreground flex items-center justify-center font-bold text-sm cursor-pointer select-none"
                            >
                              -
                            </button>
                            <span className="w-10 text-center text-xs font-bold text-foreground select-none">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-full hover:bg-muted text-foreground flex items-center justify-center font-bold text-sm cursor-pointer select-none"
                            >
                              +
                            </button>
                          </div>

                          {/* Line subtotal */}
                          <div className="text-right min-w-[80px]">
                            <span className="text-sm font-bold text-foreground block">
                              {formatPrice(price * item.quantity)}
                            </span>
                            <span className="text-[10px] text-muted-foreground block">
                              {formatPrice(price)} each
                            </span>
                          </div>

                          {/* Trash button */}
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-2 text-muted-foreground hover:text-danger rounded-full hover:bg-danger/5 transition-colors cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Promo code panel */}
              <div className="bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3 text-left">
                  <Ticket className="text-secondary" size={20} />
                  <div>
                    <h4 className="font-bold text-sm text-foreground">Have a coupon code?</h4>
                    <p className="text-xs text-muted-foreground">Apply a voucher code to save further.</p>
                  </div>
                </div>

                <form onSubmit={applyPromo} className="flex gap-2 w-full sm:w-auto">
                  <input
                    type="text"
                    placeholder="e.g. WELCOME10"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-grow sm:flex-initial px-4 py-2 border border-border rounded-full text-xs font-semibold uppercase outline-none focus:border-border-hover text-foreground bg-background"
                  />
                  <Button type="submit" variant="outline" size="sm">
                    Apply
                  </Button>
                </form>
              </div>

              {promoError && <p className="text-xs text-danger font-bold text-left pl-4">{promoError}</p>}
              {activeDiscount && (
                <p className="text-xs text-success-custom font-bold text-left pl-4 flex items-center gap-1">
                  Promo code <span className="underline">WELCOME10</span> applied successfully! (10% Off Subtotal)
                </p>
              )}
            </div>

            {/* Order Summary Right Column (Lg: 4 columns) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col gap-5 text-left">
                <h3 className="font-bold text-lg text-foreground border-b border-border/50 pb-3">
                  Summary Details
                </h3>

                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Aura Subtotal</span>
                    <span className="font-bold text-foreground">{formatPrice(cartSubtotal)}</span>
                  </div>
                  {activeDiscount && (
                    <div className="flex justify-between text-success-custom">
                      <span>Promo Discount (10%)</span>
                      <span className="font-bold">-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Concierge Shipping</span>
                    <span className="font-bold text-foreground">
                      {shippingCharge === 0 ? "Complimentary" : formatPrice(shippingCharge)}
                    </span>
                  </div>
                </div>

                <div className="border-t border-border/60 pt-4 flex justify-between items-baseline">
                  <span className="font-bold text-base text-foreground">Total Valuation</span>
                  <span className="text-2xl font-black text-foreground">{formatPrice(finalTotal)}</span>
                </div>

                <Link href="/checkout">
                  <Button variant="primary" className="w-full mt-2 py-3.5 hover:scale-[1.02] transition-transform">
                    Proceed to Checkout <ChevronRight size={16} />
                  </Button>
                </Link>

                <div className="flex items-center justify-center gap-2 mt-4 text-[10px] uppercase font-bold text-muted-foreground">
                  <ShieldCheck size={14} className="text-success-custom" />
                  <span>Fully Encrypted SSL Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
