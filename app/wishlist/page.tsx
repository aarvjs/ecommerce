"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingCart, Trash2, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Breadcrumb, EmptyState } from "@/components/Common";
import { formatPrice } from "@/lib/utils";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const [addedFeedbacks, setAddedFeedbacks] = useState<Record<string, boolean>>({});

  const handleAddToCart = (product: any) => {
    addToCart(product, 1);
    setAddedFeedbacks((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedFeedbacks((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const handleAddAllToCart = () => {
    wishlist.forEach((item) => {
      addToCart(item, 1);
    });
    // show success toast or alert
    alert("All wishlist items successfully added to your cart!");
  };

  if (wishlist.length === 0) {
    return (
      <>
        <Navbar />
        <main className="flex-grow pt-24">
          <EmptyState
            icon={<Heart size={48} className="text-muted-foreground" />}
            title="Your Wishlist is Empty"
            description="Toggle the heart icons on our premium product cards to bookmark your favorite items."
            actionLabel="Browse Products"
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
          <Breadcrumb items={[{ label: "My Wishlist" }]} />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-4 border-b border-border pb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                Bookmarked Devices
              </h1>
              <p className="text-sm font-light text-muted-foreground mt-1">
                You have saved {wishlist.length} premium models.
              </p>
            </div>

            <Button variant="outline" size="sm" onClick={handleAddAllToCart}>
              <ShoppingCart size={14} /> Add All to Cart
            </Button>
          </div>

          {/* Grid Layout of Wishlisted items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10">
            {wishlist.map((product) => {
              const discPrice = product.price * (1 - product.discount / 100);
              return (
                <div
                  key={product.id}
                  className="group relative flex flex-col h-full rounded-3xl border border-border bg-card shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  {/* Delete Trigger Overlay */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/70 dark:bg-black/60 backdrop-blur-md shadow-sm flex items-center justify-center text-danger hover:scale-110 active:scale-95 transition-all cursor-pointer border border-white/20"
                    title="Remove from Wishlist"
                  >
                    <Trash2 size={14} />
                  </button>

                  <Link href={`/product/${product.id}`} className="relative block aspect-square bg-slate-50 dark:bg-[#0c1424] overflow-hidden flex-shrink-0">
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </Link>

                  <div className="p-5 flex flex-col flex-grow text-left">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">{product.brand}</span>
                    <Link href={`/product/${product.id}`} className="font-bold text-sm text-foreground hover:text-secondary transition-colors mt-0.5 truncate block">
                      {product.name}
                    </Link>

                    {/* Price and Add details */}
                    <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-border/50">
                      <div className="flex flex-col">
                        {product.discount > 0 ? (
                          <>
                            <span className="text-xs text-muted-foreground line-through">{formatPrice(product.price)}</span>
                            <span className="text-sm font-black text-foreground">{formatPrice(discPrice)}</span>
                          </>
                        ) : (
                          <span className="text-sm font-black text-foreground">{formatPrice(product.price)}</span>
                        )}
                      </div>

                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                        className="p-3.5 rounded-full bg-primary text-primary-foreground hover:scale-105 active:scale-95 hover:bg-opacity-95 transition-all cursor-pointer shadow-sm disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        {addedFeedbacks[product.id] ? <Check size={14} /> : <ShoppingCart size={14} />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
