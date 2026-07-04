"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingCart,
  Eye,
  ArrowRightLeft,
  X,
  Check,
  Percent
} from "lucide-react";
import { Product } from "@/types";
import { useApp } from "@/context/AppContext";
import { cn, formatPrice } from "@/lib/utils";
import { Button, Rating } from "./Common";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare
  } = useApp();

  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const favorited = isInWishlist(product.id);
  const compared = isInCompare(product.id);

  const discountedPrice = product.price * (1 - product.discount / 100);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(product);
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="group relative flex flex-col h-full rounded-3xl border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden text-left"
      >
        {/* Badges and Actions overlay */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 pointer-events-none">
          {product.discount > 0 && (
            <span className="px-3 py-1 text-[10px] font-black text-white bg-danger rounded-full flex items-center gap-0.5 shadow-sm uppercase tracking-wider">
              <Percent size={10} /> {product.discount}% OFF
            </span>
          )}
          {product.newArrival && (
            <span className="px-3 py-1 text-[10px] font-black text-primary-foreground bg-primary rounded-full shadow-sm uppercase tracking-wider">
              NEW
            </span>
          )}
        </div>

        {/* Top-Right Quick Wishlist & Compare Action Panel */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <button
            onClick={handleWishlist}
            className={cn(
              "w-9 h-9 rounded-full bg-white/75 dark:bg-slate-900/60 backdrop-blur-md shadow-sm flex items-center justify-center text-foreground hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer border border-white/20",
              favorited && "text-danger bg-white dark:bg-slate-900"
            )}
            title={favorited ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart size={16} fill={favorited ? "currentColor" : "none"} className={cn(favorited && "animate-pulse")} />
          </button>
          
          <button
            onClick={handleCompare}
            className={cn(
              "w-9 h-9 rounded-full bg-white/75 dark:bg-slate-900/60 backdrop-blur-md shadow-sm flex items-center justify-center text-foreground hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer border border-white/20",
              compared && "text-secondary bg-white dark:bg-slate-900"
            )}
            title="Compare Product"
          >
            <ArrowRightLeft size={16} />
          </button>
        </div>

        {/* Product Image Holder */}
        <Link href={`/product/${product.id}`} className="relative block aspect-square bg-muted overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Quick actions hover overlay */}
          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsQuickViewOpen(true);
              }}
              className="px-4 py-2 rounded-full bg-white/95 text-primary text-xs font-bold shadow-md hover:bg-white flex items-center gap-1.5 transition-transform duration-300 translate-y-4 group-hover:translate-y-0 cursor-pointer"
            >
              <Eye size={14} /> Quick View
            </button>
          </div>
        </Link>

        {/* Product Details Section */}
        <div className="p-5 flex flex-col flex-1">
          {/* Brand */}
          <span className="text-[10px] uppercase font-extrabold tracking-widest text-muted-foreground">
            {product.brand}
          </span>
          
          {/* Product Name */}
          <Link href={`/product/${product.id}`} className="mt-1 font-bold text-sm tracking-tight text-foreground hover:text-secondary transition-colors duration-200 line-clamp-1">
            {product.name}
          </Link>

          {/* Rating */}
          <div className="mt-2">
            <Rating rating={product.rating} count={product.reviewsCount} size={13} />
          </div>

          {/* Prices & Action Button */}
          <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-border/50">
            <div className="flex flex-col">
              {product.discount > 0 ? (
                <>
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-base font-black text-foreground">
                    {formatPrice(discountedPrice)}
                  </span>
                </>
              ) : (
                <span className="text-base font-black text-foreground">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            {/* Quick Add To Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={cn(
                "p-3.5 rounded-full shadow-sm text-white transition-all duration-300 cursor-pointer select-none",
                product.stock === 0
                  ? "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed shadow-none"
                  : addedFeedback
                  ? "bg-success text-white"
                  : "bg-primary text-primary-foreground hover:scale-105 active:scale-95 hover:bg-opacity-95"
              )}
              title={product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            >
              {addedFeedback ? <Check size={16} /> : <ShoppingCart size={16} />}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Quick View Modal Overlay */}
      <AnimatePresence>
        {isQuickViewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-card border border-border rounded-[32px] shadow-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 overflow-y-auto max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsQuickViewOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full border border-border hover:bg-muted text-foreground cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Gallery Image Left Column */}
              <div className="w-full md:w-1/2 flex flex-col gap-4">
                <div className="aspect-square bg-muted rounded-2xl overflow-hidden border border-border">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Detail Info Right Column */}
              <div className="w-full md:w-1/2 flex flex-col text-left">
                <span className="text-xs uppercase font-extrabold tracking-widest text-secondary">
                  {product.brand} | {product.category}
                </span>
                
                <h3 className="text-xl md:text-2xl font-bold mt-1 text-foreground">
                  {product.name}
                </h3>

                <div className="mt-3">
                  <Rating rating={product.rating} count={product.reviewsCount} size={15} />
                </div>

                <p className="text-sm font-light text-muted-foreground mt-4 leading-relaxed line-clamp-4">
                  {product.description}
                </p>

                {/* Specs snapshot */}
                <div className="mt-5 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Key Specifications:</h4>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-muted-foreground bg-muted p-3 rounded-2xl border border-border">
                    {product.specifications.slice(0, 4).map((spec, idx) => (
                      <div key={idx} className="truncate">
                        <span className="font-semibold text-foreground">{spec.name}:</span> {spec.value}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price tag */}
                <div className="mt-6 flex items-baseline gap-2">
                  {product.discount > 0 ? (
                    <>
                      <span className="text-2xl font-black text-foreground">
                        {formatPrice(discountedPrice)}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPrice(product.price)}
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-black text-foreground">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </div>

                {/* Button actions */}
                <div className="mt-6 flex items-center gap-3.5">
                  <Button
                    variant="primary"
                    className="flex-1"
                    disabled={product.stock === 0}
                    onClick={handleAddToCart}
                  >
                    {addedFeedback ? (
                      <>
                        <Check size={16} /> Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={16} /> Add To Cart
                      </>
                    )}
                  </Button>
                  
                  <Link href={`/product/${product.id}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      View Full Details
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
