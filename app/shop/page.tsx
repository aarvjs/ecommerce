"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Grid,
  List,
  SlidersHorizontal,
  X,
  Search,
  Filter,
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Breadcrumb, Pagination, Loader, EmptyState } from "@/components/Common";
import { useApp } from "@/context/AppContext";
import { cn, formatPrice } from "@/lib/utils";

// List representation of products in shop list mode
import { Product } from "@/types";

interface ProductListCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  addedFeedback: boolean;
}

function ProductListCard({ product, onAddToCart, addedFeedback }: ProductListCardProps) {
  const { toggleWishlist, isInWishlist } = useApp();
  const favorited = isInWishlist(product.id);
  const discountedPrice = product.price * (1 - product.discount / 100);

  return (
    <div className="flex flex-col sm:flex-row gap-6 p-5 border border-border bg-card rounded-3xl hover:shadow-lg transition-all duration-300">
      <Link href={`/product/${product.id}`} className="relative block w-full sm:w-48 aspect-square bg-slate-50 dark:bg-[#0c1424] rounded-2xl overflow-hidden flex-shrink-0">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 bg-danger text-white text-[9px] font-black px-2 py-0.5 rounded-full">
            {product.discount}% OFF
          </span>
        )}
      </Link>

      <div className="flex-grow flex flex-col text-left py-1">
        <span className="text-[10px] uppercase font-bold text-muted-foreground">{product.brand}</span>
        <Link href={`/product/${product.id}`} className="text-lg font-bold text-foreground hover:text-secondary transition-colors mt-0.5">
          {product.name}
        </Link>
        <p className="text-xs font-light text-muted-foreground mt-2 line-clamp-2 max-w-xl">
          {product.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {product.specifications.slice(0, 3).map((spec, idx) => (
            <div key={idx}>
              <span className="font-semibold text-foreground">{spec.name}:</span> {spec.value}
            </div>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-border/50 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-2">
            {product.discount > 0 ? (
              <>
                <span className="text-lg font-black text-foreground">{formatPrice(discountedPrice)}</span>
                <span className="text-xs text-muted-foreground line-through">{formatPrice(product.price)}</span>
              </>
            ) : (
              <span className="text-lg font-black text-foreground">{formatPrice(product.price)}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleWishlist(product)}
              className="p-2.5 rounded-full border border-border hover:bg-muted text-foreground transition-all cursor-pointer"
            >
              <Heart size={14} fill={favorited ? "currentColor" : "none"} className={cn(favorited && "text-danger")} />
            </button>
            <Button
              variant={addedFeedback ? "secondary" : "primary"}
              size="sm"
              onClick={() => onAddToCart(product)}
              disabled={product.stock === 0}
            >
              {addedFeedback ? (
                <>
                  <Check size={14} /> Added
                </>
              ) : (
                <>
                  <ShoppingCart size={14} /> Add to Cart
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Separate components to support Next.js Suspense requirements
import { Heart, Check, ShoppingCart } from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addToCart } = useApp();

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [addedFeedbacks, setAddedFeedbacks] = useState<Record<string, boolean>>({});

  // Filter States
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortOption, setSortOption] = useState("featured");
  const [searchTerm, setSearchTerm] = useState("");

  // Sync state from query params on load
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setSelectedCategories([cat]);

    const brand = searchParams.get("brand");
    if (brand) setSelectedBrands([brand]);

    const q = searchParams.get("search");
    if (q) setSearchTerm(q);
  }, [searchParams]);

  // Unique brands & categories in products for filter checkboxes
  const uniqueBrands = useMemo(() => Array.from(new Set(products.map((p) => p.brand))).sort(), []);
  const uniqueCategories = useMemo(() => Array.from(new Set(products.map((p) => p.category))).sort(), []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Search term filter
        if (searchTerm.trim()) {
          const s = searchTerm.toLowerCase();
          const matchName = product.name.toLowerCase().includes(s);
          const matchBrand = product.brand.toLowerCase().includes(s);
          const matchCat = product.category.toLowerCase().includes(s);
          const matchDesc = product.description.toLowerCase().includes(s);
          if (!matchName && !matchBrand && !matchCat && !matchDesc) return false;
        }

        // Category filter
        if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;

        // Brand filter
        if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;

        // Price filter
        const finalPrice = product.price * (1 - product.discount / 100);
        if (finalPrice > maxPrice) return false;

        // Rating filter
        if (minRating !== null && product.rating < minRating) return false;

        // Availability filter
        if (onlyInStock && product.stock === 0) return false;

        return true;
      })
      .sort((a, b) => {
        const priceA = a.price * (1 - a.discount / 100);
        const priceB = b.price * (1 - b.discount / 100);

        if (sortOption === "price-low") return priceA - priceB;
        if (sortOption === "price-high") return priceB - priceA;
        if (sortOption === "rating") return b.rating - a.rating;
        if (sortOption === "newest") return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
        return 0; // Default Featured sorting (derived from product.featured / list order)
      });
  }, [selectedCategories, selectedBrands, maxPrice, minRating, onlyInStock, sortOption, searchTerm]);

  // Reset pagination on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategories, selectedBrands, maxPrice, minRating, onlyInStock, sortOption, searchTerm]);

  // Pagination bounds
  const itemsPerPage = 12;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    setAddedFeedbacks((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedFeedbacks((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(5000);
    setMinRating(null);
    setOnlyInStock(false);
    setSearchTerm("");
    setSortOption("featured");
    router.replace("/shop");
  };

  const FilterSidebarContent = () => (
    <div className="flex flex-col gap-8 text-left">
      {/* Category Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
          Categories
        </h4>
        <div className="flex flex-col gap-2.5">
          {uniqueCategories.map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => handleCategoryChange(cat)}
                className="w-4 h-4 rounded accent-primary border-border cursor-pointer"
              />
              {cat}s
            </label>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
          Brands
        </h4>
        <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto pr-2 scrollbar-thin">
          {uniqueBrands.map((brand) => (
            <label key={brand} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                className="w-4 h-4 rounded accent-primary border-border cursor-pointer"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
          Max Budget
        </h4>
        <div className="flex flex-col gap-2.5">
          <input
            type="range"
            min="50"
            max="5000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-secondary cursor-pointer"
          />
          <div className="flex justify-between text-xs font-bold text-foreground">
            <span>$50</span>
            <span className="text-secondary">{formatPrice(maxPrice)}</span>
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
          Customer Rating
        </h4>
        <div className="flex flex-col gap-2.5">
          {[5, 4, 3].map((star) => (
            <label key={star} className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer select-none">
              <input
                type="radio"
                name="rating-select"
                checked={minRating === star}
                onChange={() => setMinRating(star)}
                className="w-4 h-4 accent-primary cursor-pointer"
              />
              {star} Stars & Up
            </label>
          ))}
        </div>
      </div>

      {/* Stock Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
          Availability
        </h4>
        <label className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="w-4 h-4 rounded accent-primary cursor-pointer"
          />
          Exclude Out of Stock
        </label>
      </div>

      {/* Reset Button */}
      <button
        onClick={clearAllFilters}
        className="w-full py-2.5 rounded-full text-xs font-bold border border-border hover:bg-muted text-foreground transition-all duration-200 cursor-pointer"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <>
      <Navbar />
      <main className="flex-grow min-h-screen py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Breadcrumb items={[{ label: "Shop Products" }]} />

          <div className="flex flex-col lg:flex-row gap-8 mt-6">
            {/* Desktop Filters Column */}
            <aside className="hidden lg:block w-64 flex-shrink-0 bg-card border border-border p-6 rounded-[32px] h-fit sticky top-28 shadow-sm">
              <FilterSidebarContent />
            </aside>

            {/* Main Products Listing Section */}
            <div className="flex-grow flex flex-col">
              {/* Controls bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8 bg-card border border-border p-4 rounded-3xl shadow-sm">
                {/* Search Bar */}
                <div className="relative flex-grow max-w-md">
                  <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search model name or brand..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-border rounded-full bg-background text-sm outline-none focus:border-border-hover focus:ring-1 focus:ring-secondary/20 transition-all text-left"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* Grid controls */}
                <div className="flex items-center justify-between sm:justify-end gap-4">
                  {/* Sorting dropdown */}
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="bg-background text-xs font-semibold py-2 px-4 border border-border rounded-full text-foreground outline-none cursor-pointer focus:border-border-hover"
                  >
                    <option value="featured">Featured Setup</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Reviews</option>
                    <option value="newest">New Releases</option>
                  </select>

                  {/* View Toggles */}
                  <div className="flex items-center border border-border rounded-full overflow-hidden p-0.5 bg-background">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={cn(
                        "p-2 rounded-full cursor-pointer transition-all duration-200",
                        viewMode === "grid" ? "bg-primary text-white dark:bg-white dark:text-primary" : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Grid size={15} />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={cn(
                        "p-2 rounded-full cursor-pointer transition-all duration-200",
                        viewMode === "list" ? "bg-primary text-white dark:bg-white dark:text-primary" : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <List size={15} />
                    </button>
                  </div>

                  {/* Mobile Filters Toggle Button */}
                  <button
                    onClick={() => setShowMobileFilters(true)}
                    className="lg:hidden p-2.5 rounded-full border border-border hover:bg-muted text-foreground flex items-center justify-center cursor-pointer"
                    title="Filters"
                  >
                    <SlidersHorizontal size={16} />
                  </button>
                </div>
              </div>

              {/* Active Filters Tag Badges */}
              {(selectedCategories.length > 0 || selectedBrands.length > 0 || minRating !== null || onlyInStock || searchTerm) && (
                <div className="flex flex-wrap gap-2 mb-6 items-center">
                  <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Active:</span>
                  {selectedCategories.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1 text-[10px] font-bold px-3 py-1 bg-primary/5 text-primary dark:bg-white/5 dark:text-white rounded-full border border-border">
                      Category: {c}
                      <X size={10} className="cursor-pointer" onClick={() => handleCategoryChange(c)} />
                    </span>
                  ))}
                  {selectedBrands.map((b) => (
                    <span key={b} className="inline-flex items-center gap-1 text-[10px] font-bold px-3 py-1 bg-primary/5 text-primary dark:bg-white/5 dark:text-white rounded-full border border-border">
                      Brand: {b}
                      <X size={10} className="cursor-pointer" onClick={() => handleBrandChange(b)} />
                    </span>
                  ))}
                  {minRating && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-3 py-1 bg-primary/5 text-primary dark:bg-white/5 dark:text-white rounded-full border border-border">
                      Rating: {minRating}+ Stars
                      <X size={10} className="cursor-pointer" onClick={() => setMinRating(null)} />
                    </span>
                  )}
                  {onlyInStock && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-3 py-1 bg-primary/5 text-primary dark:bg-white/5 dark:text-white rounded-full border border-border">
                      In Stock Only
                      <X size={10} className="cursor-pointer" onClick={() => setOnlyInStock(false)} />
                    </span>
                  )}
                  {searchTerm && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-3 py-1 bg-primary/5 text-primary dark:bg-white/5 dark:text-white rounded-full border border-border">
                      Search: "{searchTerm}"
                      <X size={10} className="cursor-pointer" onClick={() => setSearchTerm("")} />
                    </span>
                  )}
                  <button onClick={clearAllFilters} className="text-xs font-bold text-danger hover:underline ml-2">
                    Clear all
                  </button>
                </div>
              )}

              {/* Count Result Indicator */}
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest text-left mb-6">
                Showing {filteredProducts.length} premium models
              </div>

              {/* Products Rendering Panel */}
              {filteredProducts.length === 0 ? (
                <EmptyState
                  title="No Matching Innovation Found"
                  description="We couldn't locate any products matching your active filters. Try adjusting price range, selecting different categories, or resetting search terms."
                  actionLabel="Reset Shop Filters"
                  actionHref="#"
                />
              ) : viewMode === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {currentProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {currentProducts.map((product) => (
                    <ProductListCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                      addedFeedback={!!addedFeedbacks[product.id]}
                    />
                  ))}
                </div>
              )}

              {/* Pagination controls */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Drawer Filter Overlay */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden flex justify-end">
          <div className="w-80 bg-background h-full p-6 overflow-y-auto flex flex-col gap-6 shadow-2xl border-l border-border">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-bold flex items-center gap-1.5 text-foreground"><Filter size={16} /> Filters</span>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-1 rounded-full border border-border hover:bg-muted cursor-pointer text-foreground"
              >
                <X size={18} />
              </button>
            </div>
            <FilterSidebarContent />
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={<Loader fullPage />}>
      <ShopContent />
    </Suspense>
  );
}
