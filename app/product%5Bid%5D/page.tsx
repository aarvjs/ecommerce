"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Heart,
  ShoppingCart,
  ArrowRightLeft,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  ArrowRight
} from "lucide-react";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button, Breadcrumb, Rating, Loader, EmptyState } from "@/components/Common";
import { useApp } from "@/context/AppContext";
import { cn, formatPrice } from "@/lib/utils";

const colorChoices = [
  { name: "Liquid Silver", class: "bg-slate-300" },
  { name: "Space Gray", class: "bg-slate-700" },
  { name: "Obsidian Black", class: "bg-slate-900" }
];

export default function ProductDetails() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare
  } = useApp();

  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "reviews">("desc");
  const [selectedColor, setSelectedColor] = useState("Liquid Silver");
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>("");

  // Frequently Bought Together Bundle checks
  const [bundleMainChecked, setBundleMainChecked] = useState(true);
  const [bundleAcc1Checked, setBundleAcc1Checked] = useState(true);
  const [bundleAcc2Checked, setBundleAcc2Checked] = useState(true);
  const [bundleAddedFeedback, setBundleAddedFeedback] = useState(false);

  // Retrieve primary product
  const product = useMemo(() => products.find((p) => p.id === id), [id]);

  // Set initial image when product loads
  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="flex-grow pt-24">
          <EmptyState
            title="Product Not Found"
            description="We couldn't locate this premium item in our database. It may have been archived or sold out."
            actionLabel="Return to Shop"
            actionHref="/shop"
          />
        </main>
        <Footer />
      </>
    );
  }

  // Related products (same category, excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Frequently Bought Together Accessories (mocked by drawing from Audio/Accessories category)
  const bundleAcc1 = products.find((p) => p.id === "prod-31") || products[10]; // Sony Headphones
  const bundleAcc2 = products.find((p) => p.id === "prod-43") || products[22]; // CMF Watch Pro 2

  const finalPrice = product.price * (1 - product.discount / 100);
  const acc1Price = bundleAcc1.price * (1 - bundleAcc1.discount / 100);
  const acc2Price = bundleAcc2.price * (1 - bundleAcc2.discount / 100);

  // Bundle pricing with an extra 10% discount for buying all checked items
  const bundleSubtotal =
    (bundleMainChecked ? finalPrice : 0) +
    (bundleAcc1Checked ? acc1Price : 0) +
    (bundleAcc2Checked ? acc2Price : 0);

  const bundleDiscountFactor =
    bundleMainChecked && bundleAcc1Checked && bundleAcc2Checked ? 0.9 : 1.0; // 10% bundle discount

  const bundleTotal = bundleSubtotal * bundleDiscountFactor;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const handleAddBundleToCart = () => {
    if (bundleMainChecked) addToCart(product, 1, selectedColor);
    if (bundleAcc1Checked) addToCart(bundleAcc1, 1);
    if (bundleAcc2Checked) addToCart(bundleAcc2, 1);
    setBundleAddedFeedback(true);
    setTimeout(() => setBundleAddedFeedback(false), 2500);
  };

  const favorited = isInWishlist(product.id);
  const compared = isInCompare(product.id);

  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Breadcrumb
            items={[
              { label: `${product.category}s`, href: `/shop?category=${encodeURIComponent(product.category)}` },
              { label: product.name }
            ]}
          />

          {/* Core Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-6">
            {/* Gallery Left Column (Lg: 5 columns) */}
            <div className="lg:col-span-6 flex flex-col gap-4 text-left">
              {/* Primary Image View with Zoom */}
              <div className="aspect-square bg-card border border-border rounded-[32px] overflow-hidden relative flex items-center justify-center">
                {selectedImage && (
                  <img
                    src={selectedImage}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                )}
                {product.discount > 0 && (
                  <span className="absolute top-6 left-6 bg-danger text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {product.discount}% OFF
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-4">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={cn(
                        "w-20 h-20 rounded-2xl overflow-hidden bg-card border transition-all cursor-pointer",
                        selectedImage === img ? "border-secondary scale-95" : "border-border hover:border-border-hover"
                      )}
                    >
                      <img src={img} alt={`${product.name}-${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Content Details Right Column (Lg: 6 columns) */}
            <div className="lg:col-span-6 flex flex-col text-left">
              <div className="flex flex-wrap gap-2 items-center text-xs uppercase font-extrabold tracking-widest text-secondary">
                <span>{product.brand}</span>
                <span>|</span>
                <span>{product.category}</span>
                {product.stock > 0 ? (
                  <span className="text-success-custom ml-auto flex items-center gap-1">
                    <Check size={12} /> IN STOCK ({product.stock} units)
                  </span>
                ) : (
                  <span className="text-danger ml-auto">OUT OF STOCK</span>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-extrabold mt-2 text-foreground tracking-tight">
                {product.name}
              </h1>

              <div className="mt-3 flex items-center gap-4">
                <Rating rating={product.rating} count={product.reviewsCount} size={16} />
              </div>

              {/* Pricing Panel */}
              <div className="mt-6 p-4 rounded-3xl bg-muted border border-border flex items-baseline gap-3 w-fit">
                {product.discount > 0 ? (
                  <>
                    <span className="text-3xl font-black text-foreground">{formatPrice(finalPrice)}</span>
                    <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
                  </>
                ) : (
                  <span className="text-3xl font-black text-foreground">{formatPrice(product.price)}</span>
                )}
              </div>

              <p className="mt-6 text-sm font-light text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Color Swatch Options */}
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">Color Palette:</span>
                <div className="flex items-center gap-3 mt-2">
                  {colorChoices.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={cn(
                        "px-4 py-2 rounded-full text-xs font-semibold border flex items-center gap-1.5 cursor-pointer transition-all",
                        selectedColor === c.name
                          ? "border-secondary bg-secondary/10 text-secondary font-bold"
                          : "border-border text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span className={cn("w-3.5 h-3.5 rounded-full border border-black/10", c.class)} />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Select & Cart Actions */}
              <div className="mt-8 pt-8 border-t border-border/50 flex flex-wrap items-center gap-4">
                <div className="flex items-center border border-border rounded-full p-1 bg-card shadow-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-9 h-9 rounded-full hover:bg-muted text-foreground font-black text-base flex items-center justify-center cursor-pointer select-none"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-sm font-bold text-foreground select-none">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-9 rounded-full hover:bg-muted text-foreground font-black text-base flex items-center justify-center cursor-pointer select-none"
                  >
                    +
                  </button>
                </div>

                <Button
                  variant="primary"
                  className="flex-1 md:flex-initial px-8 py-3.5"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  {addedFeedback ? (
                    <>
                      <Check size={16} /> Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={16} /> Add to Cart
                    </>
                  )}
                </Button>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={cn(
                      "p-3 rounded-full border border-border hover:bg-muted text-foreground cursor-pointer transition-colors shadow-sm",
                      favorited && "text-danger border-danger/30 bg-danger/5"
                    )}
                    title="Wishlist"
                  >
                    <Heart size={18} fill={favorited ? "currentColor" : "none"} />
                  </button>
                  
                  <button
                    onClick={() => toggleCompare(product)}
                    className={cn(
                      "p-3 rounded-full border border-border hover:bg-muted text-foreground cursor-pointer transition-colors shadow-sm",
                      compared && "text-secondary border-secondary/35 bg-secondary/5"
                    )}
                    title="Compare"
                  >
                    <ArrowRightLeft size={18} />
                  </button>
                </div>
              </div>

              {/* Express Shipping Benefits */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border/50 text-[10px] uppercase font-bold text-muted-foreground">
                <div className="flex flex-col items-center text-center gap-2">
                  <Truck size={20} className="text-secondary" />
                  <span>Complimentary Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <ShieldCheck size={20} className="text-secondary" />
                  <span>2 Year Warranty</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <RotateCcw size={20} className="text-secondary" />
                  <span>Prepaid 30D Returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Frequently Bought Together Bundle (Luxury UI) */}
          <div className="mt-16 bg-muted border border-border rounded-[40px] p-6 md:p-10 text-left">
            <h3 className="text-xl font-bold mb-6 text-foreground flex items-center gap-2">
              <Plus size={20} className="text-secondary" /> Frequently Bought Together
            </h3>
            
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8">
              {/* Items check grid */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 flex-grow">
                {/* Main Product */}
                <div className="flex items-center gap-4 bg-card p-3 rounded-2xl border border-border/80 shadow-sm flex-1">
                  <input
                    type="checkbox"
                    checked={bundleMainChecked}
                    onChange={(e) => setBundleMainChecked(e.target.checked)}
                    className="w-4 h-4 accent-primary"
                  />
                  <img src={product.images[0]} alt={product.name} className="w-14 h-14 object-cover rounded-xl bg-slate-50 border border-border" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold truncate text-foreground">{product.name}</h4>
                    <span className="text-xs font-black text-foreground">{formatPrice(finalPrice)}</span>
                  </div>
                </div>

                <div className="text-muted-foreground font-black flex justify-center">+</div>

                {/* Accessory 1 */}
                <div className="flex items-center gap-4 bg-card p-3 rounded-2xl border border-border/80 shadow-sm flex-1">
                  <input
                    type="checkbox"
                    checked={bundleAcc1Checked}
                    onChange={(e) => setBundleAcc1Checked(e.target.checked)}
                    className="w-4 h-4 accent-primary"
                  />
                  <img src={bundleAcc1.images[0]} alt={bundleAcc1.name} className="w-14 h-14 object-cover rounded-xl bg-slate-50 border border-border" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold truncate text-foreground">{bundleAcc1.name}</h4>
                    <span className="text-xs font-black text-foreground">{formatPrice(acc1Price)}</span>
                  </div>
                </div>

                <div className="text-muted-foreground font-black flex justify-center">+</div>

                {/* Accessory 2 */}
                <div className="flex items-center gap-4 bg-card p-3 rounded-2xl border border-border/80 shadow-sm flex-1">
                  <input
                    type="checkbox"
                    checked={bundleAcc2Checked}
                    onChange={(e) => setBundleAcc2Checked(e.target.checked)}
                    className="w-4 h-4 accent-primary"
                  />
                  <img src={bundleAcc2.images[0]} alt={bundleAcc2.name} className="w-14 h-14 object-cover rounded-xl bg-slate-50 border border-border" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold truncate text-foreground">{bundleAcc2.name}</h4>
                    <span className="text-xs font-black text-foreground">{formatPrice(acc2Price)}</span>
                  </div>
                </div>
              </div>

              {/* Total bundle pricing & trigger */}
              <div className="flex flex-col items-start lg:items-end justify-center gap-3.5 min-w-[220px]">
                <div className="flex flex-col text-left lg:text-right">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Bundle Total Value:</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-2xl font-black text-foreground">{formatPrice(bundleTotal)}</span>
                    {bundleMainChecked && bundleAcc1Checked && bundleAcc2Checked && (
                      <span className="text-xs text-success-custom font-bold">(10% bundle discount applied)</span>
                    )}
                  </div>
                </div>

                <Button
                  variant="primary"
                  className="w-full"
                  disabled={!bundleMainChecked && !bundleAcc1Checked && !bundleAcc2Checked}
                  onClick={handleAddBundleToCart}
                >
                  {bundleAddedFeedback ? (
                    <>
                      <Check size={16} /> Added Bundle!
                    </>
                  ) : (
                    <>
                      Add Selected to Cart
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Details Specifications Tabs Section */}
          <div className="mt-16 border-b border-border/60 flex items-center gap-6 text-sm font-semibold text-muted-foreground uppercase tracking-widest">
            <button
              onClick={() => setActiveTab("desc")}
              className={cn("pb-4 border-b-2 transition-all cursor-pointer", activeTab === "desc" ? "border-primary text-foreground font-black" : "border-transparent hover:text-foreground")}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("specs")}
              className={cn("pb-4 border-b-2 transition-all cursor-pointer", activeTab === "specs" ? "border-primary text-foreground font-black" : "border-transparent hover:text-foreground")}
            >
              Specs Sheet
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={cn("pb-4 border-b-2 transition-all cursor-pointer", activeTab === "reviews" ? "border-primary text-foreground font-black" : "border-transparent hover:text-foreground")}
            >
              Customer Reviews ({product.reviews.length})
            </button>
          </div>

          <div className="py-8 text-left">
            {activeTab === "desc" && (
              <div className="max-w-3xl leading-relaxed space-y-4">
                <p className="text-sm font-light text-muted-foreground leading-relaxed">{product.description}</p>
                <p className="text-sm font-light text-muted-foreground leading-relaxed">
                  Crafted using aerospace titanium casing and premium raw minerals, this flagship {product.category} is optimized to represent state-of-the-art standards. Featuring a high-capacitance power cell, vivid low-latency screen, and optimized engineering.
                </p>
              </div>
            )}

            {activeTab === "specs" && (
              <div className="max-w-2xl bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
                <table className="w-full text-sm">
                  <tbody>
                    {product.specifications.map((spec, idx) => (
                      <tr key={idx} className={cn("border-b border-border/50 last:border-0", idx % 2 === 0 ? "bg-muted/40" : "")}>
                        <td className="px-6 py-4 font-bold text-foreground w-1/3">{spec.name}</td>
                        <td className="px-6 py-4 font-light text-muted-foreground">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="max-w-3xl flex flex-col gap-8">
                {/* Aggregate Score Panel */}
                <div className="flex flex-col sm:flex-row items-center gap-8 bg-card border border-border p-6 rounded-3xl shadow-sm">
                  <div className="text-center sm:border-r border-border sm:pr-8">
                    <h4 className="text-4xl font-black text-foreground">{product.rating}</h4>
                    <span className="text-xs text-muted-foreground">Out of 5 Stars</span>
                  </div>
                  <div className="flex-grow text-left space-y-1 w-full">
                    {[5, 4, 3].map((val) => {
                      const count = product.reviews.filter((r) => r.rating === val).length;
                      const percent = product.reviews.length ? (count / product.reviews.length) * 100 : 0;
                      return (
                        <div key={val} className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="w-12 font-semibold text-foreground">{val} Stars</span>
                          <div className="flex-grow h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${percent}%` }} />
                          </div>
                          <span className="w-8 text-right font-medium">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Review Items */}
                <div className="space-y-6">
                  {product.reviews.map((rev) => (
                    <div key={rev.id} className="p-6 border border-border/60 rounded-3xl bg-card shadow-sm space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          {rev.userAvatar ? (
                            <img src={rev.userAvatar} alt={rev.userName} className="w-10 h-10 rounded-full object-cover border border-border" />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm font-bold text-foreground">
                              {rev.userName.charAt(0)}
                            </div>
                          )}
                          <div>
                            <h5 className="text-sm font-bold text-foreground">{rev.userName}</h5>
                            <span className="text-[10px] text-muted-foreground">{rev.date}</span>
                          </div>
                        </div>
                        <Rating rating={rev.rating} size={12} />
                      </div>
                      <p className="text-sm font-light text-muted-foreground leading-relaxed">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Related Innovations Section */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <h3 className="text-2xl font-bold mb-8 text-foreground text-left">
                Related Innovations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
