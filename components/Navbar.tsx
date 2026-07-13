"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronDown,
  Trash2,
  Package,
  Sliders
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn, formatPrice } from "@/lib/utils";

const categoriesList = ["Laptop", "Smartphone", "Tablet", "Gaming", "Audio", "Smart Watch", "Camera", "TV"];

export default function Navbar() {
  const {
    products,
    cart,
    wishlist,
    searchQuery,
    setSearchQuery,
    removeFromCart,
    currentUser,
    isAdmin
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  // Detect scroll to make navbar more solid
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close search/dropdowns on path change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setCartDropdownOpen(false);
    setMegaMenuOpen(false);
  }, [pathname]);

  // Focus search input
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.price * (1 - item.product.discount / 100) * item.quantity,
    0
  );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8 py-4",
          isScrolled ? "top-2" : "top-0"
        )}
      >
        <div
          className={cn(
            "mx-auto max-w-7xl rounded-full transition-all duration-500",
            isScrolled
              ? "glassmorphism shadow-lg py-2.5 px-6"
              : "bg-transparent py-4 px-4"
          )}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-black text-xl tracking-tighter dark:bg-white dark:text-primary group-hover:scale-105 transition-transform duration-300">
                A
              </span>
              <span className="font-extrabold text-xl tracking-widest text-foreground group-hover:opacity-80 transition-opacity">
                AURA
              </span>
            </Link>

            {/* Desktop Navigation Menu */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className={cn(
                  "relative text-sm font-medium tracking-wide transition-colors py-2 text-foreground/80 hover:text-foreground",
                  pathname === "/" && "text-foreground font-semibold"
                )}
              >
                Home
                {pathname === "/" && (
                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 bottom-0 w-full h-[2px] bg-primary dark:bg-white"
                  />
                )}
              </Link>

              {/* Mega Menu Toggle */}
              <div
                className="relative"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                <button
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium tracking-wide transition-colors py-2 text-foreground/80 hover:text-foreground cursor-pointer",
                    pathname.startsWith("/shop") && "text-foreground font-semibold"
                  )}
                >
                  Shop Categories <ChevronDown size={14} className={cn("transition-transform duration-300", megaMenuOpen && "rotate-180")} />
                </button>

                <AnimatePresence>
                  {megaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[560px] rounded-3xl glassmorphism shadow-xl p-6 grid grid-cols-2 gap-4 border border-border"
                    >
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 px-3">
                          Categories
                        </h4>
                        <div className="flex flex-col">
                          {categoriesList.map((cat) => (
                            <Link
                              key={cat}
                              href={`/shop?category=${encodeURIComponent(cat)}`}
                              className="px-3 py-2 rounded-xl text-sm hover:bg-muted hover:text-secondary transition-all duration-200"
                            >
                              {cat}s
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="bg-primary/5 dark:bg-white/5 rounded-2xl p-4 flex flex-col justify-between">
                        <div>
                          <span className="px-2 py-0.5 text-[10px] font-bold text-accent bg-accent/20 rounded-full uppercase tracking-wider">
                            Special Deal
                          </span>
                          <h5 className="font-bold text-base mt-2 text-foreground">
                            Welcome Code Active
                          </h5>
                          <p className="text-xs text-muted-foreground mt-1">
                            Use code <span className="font-bold text-foreground">WELCOME10</span> at checkout for 10% off.
                          </p>
                        </div>
                        <Link href="/shop" className="text-xs font-semibold text-secondary hover:underline mt-4">
                          Browse all products &rarr;
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/shop"
                className={cn(
                  "relative text-sm font-medium tracking-wide transition-colors py-2 text-foreground/80 hover:text-foreground",
                  pathname === "/shop" && "text-foreground font-semibold"
                )}
              >
                Browse All
                {pathname === "/shop" && (
                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 bottom-0 w-full h-[2px] bg-primary dark:bg-white"
                  />
                )}
              </Link>

              <Link
                href="/about"
                className={cn(
                  "relative text-sm font-medium tracking-wide transition-colors py-2 text-foreground/80 hover:text-foreground",
                  pathname === "/about" && "text-foreground font-semibold"
                )}
              >
                Our Story
                {pathname === "/about" && (
                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 bottom-0 w-full h-[2px] bg-primary dark:bg-white"
                  />
                )}
              </Link>

              <Link
                href="/contact"
                className={cn(
                  "relative text-sm font-medium tracking-wide transition-colors py-2 text-foreground/80 hover:text-foreground",
                  pathname === "/contact" && "text-foreground font-semibold"
                )}
              >
                Contact
                {pathname === "/contact" && (
                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 bottom-0 w-full h-[2px] bg-primary dark:bg-white"
                  />
                )}
              </Link>
            </nav>

            {/* Desktop Action Icons */}
            <div className="flex items-center gap-2 md:gap-4">
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hidden md:inline-flex p-2.5 rounded-full hover:bg-muted text-foreground transition-all duration-200 cursor-pointer"
                aria-label="Search"
              >
                <Search size={18} />
              </button>

              {/* Theme Toggle */}
              <div className="hidden md:block">
                <ThemeToggle />
              </div>

              {/* Wishlist Link */}
              <Link
                href="/wishlist"
                className="hidden md:inline-flex relative p-2.5 rounded-full hover:bg-muted text-foreground transition-all duration-200"
                aria-label="Wishlist"
              >
                <Heart size={18} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-danger text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart Dropdown Toggle */}
              <div
                className="relative"
                onMouseEnter={() => setCartDropdownOpen(true)}
                onMouseLeave={() => setCartDropdownOpen(false)}
              >
                <Link
                  href="/cart"
                  className="relative p-2.5 rounded-full hover:bg-muted text-foreground transition-all duration-200 flex"
                  aria-label="Cart"
                >
                  <ShoppingCart size={18} />
                  {cart.length > 0 && (
                    <span className="absolute top-1.5 right-1.5 bg-secondary text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center">
                      {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                  )}
                </Link>

                <AnimatePresence>
                  {cartDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full mt-2 w-80 rounded-3xl glassmorphism shadow-xl p-5 border border-border"
                    >
                      <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-1.5 border-b border-border pb-2">
                        <ShoppingCart size={16} /> Shopping Cart
                      </h4>
                      {cart.length === 0 ? (
                        <div className="text-center py-6">
                          <p className="text-xs text-muted-foreground">Your cart is empty.</p>
                          <Link
                            href="/shop"
                            className="text-xs text-secondary font-bold mt-2 inline-block hover:underline"
                          >
                            Shop now &rarr;
                          </Link>
                        </div>
                      ) : (
                        <>
                          <div className="max-h-56 overflow-y-auto space-y-3 mb-4 pr-1 scrollbar-thin">
                            {cart.map((item) => (
                              <div
                                key={`${item.product.id}-${item.selectedColor || ""}`}
                                className="flex items-center gap-3 text-left group"
                              >
                                <div className="relative w-12 h-12 bg-muted rounded-xl overflow-hidden flex-shrink-0">
                                  <img
                                    src={item.product.images[0]}
                                    alt={item.product.name}
                                    className="object-cover w-full h-full"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h5 className="text-xs font-bold truncate text-foreground">
                                    {item.product.name}
                                  </h5>
                                  <p className="text-[10px] text-muted-foreground">
                                    Qty: {item.quantity} {item.selectedColor && `| Color: ${item.selectedColor}`}
                                  </p>
                                  <p className="text-xs font-bold text-foreground mt-0.5">
                                    {formatPrice(
                                      item.product.price *
                                        (1 - item.product.discount / 100) *
                                        item.quantity
                                    )}
                                  </p>
                                </div>
                                <button
                                  onClick={() => removeFromCart(item.product.id)}
                                  className="text-muted-foreground hover:text-danger p-1.5 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            ))}
                          </div>
                          <div className="border-t border-border pt-3 mb-4 flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">Subtotal:</span>
                            <span className="font-bold text-foreground">{formatPrice(cartSubtotal)}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <Link href="/cart">
                              <button className="w-full py-2.5 rounded-full text-xs font-bold border border-border hover:bg-muted text-foreground transition-all duration-200 cursor-pointer">
                                View Cart
                              </button>
                            </Link>
                            <Link href="/checkout">
                              <button className="w-full py-2.5 rounded-full text-xs font-bold bg-primary text-primary-foreground hover:bg-opacity-95 transition-all duration-200 cursor-pointer">
                                Checkout
                              </button>
                            </Link>
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Admin Panel Link */}
              {isAdmin && (
                <Link
                  href="/admin"
                  className="hidden md:inline-flex p-2.5 rounded-full hover:bg-muted text-foreground transition-all duration-200"
                  aria-label="Admin Dashboard"
                  title="Admin Dashboard"
                >
                  <Sliders size={18} />
                </Link>
              )}

              {/* User Dashboard Account */}
              <Link
                href="/my-account"
                className="hidden md:inline-flex p-2.5 rounded-full hover:bg-muted text-foreground transition-all duration-200"
                aria-label="Account"
              >
                <User size={18} />
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-full hover:bg-muted text-foreground transition-all duration-200 md:hidden cursor-pointer"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Expanded Search Bar Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border py-8 px-4 shadow-xl"
          >
            <div className="mx-auto max-w-3xl relative">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 bg-muted/60 border border-border p-2.5 px-4 rounded-full focus-within:border-primary/40 focus-within:ring-4 focus-within:ring-primary/5 transition-all duration-300">
                <Search size={20} className="text-muted-foreground flex-shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search premium products (e.g. iPhone, MacBook, OLED)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-base outline-none text-foreground placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-opacity-95 transition-all text-xs uppercase tracking-wider cursor-pointer flex-shrink-0"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-all cursor-pointer flex-shrink-0"
                  aria-label="Close search"
                >
                  <X size={18} />
                </button>
              </form>

              {/* Quick suggestions based on mock products */}
              <div className="mt-5 pt-4 border-t border-border flex flex-wrap gap-2 items-center text-xs">
                <span className="text-muted-foreground font-bold uppercase tracking-wider">Suggested:</span>
                {["MacBook Pro", "Ultra 3", "Sony XM5", "PlayStation 5", "OLED TV"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setSearchQuery(term);
                      router.push(`/shop?search=${encodeURIComponent(term)}`);
                      setSearchOpen(false);
                    }}
                    className="px-3.5 py-1.5 rounded-full border border-border hover:bg-muted hover:border-border-hover text-foreground transition-all duration-200 cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-md pt-24 px-6 md:hidden flex flex-col justify-between border-l border-border shadow-2xl"
          >
            <div className="space-y-6 overflow-y-auto max-h-[70vh]">
              {/* Mobile Search Input */}
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search premium products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-border rounded-full bg-muted text-sm outline-none focus:ring-2 focus:ring-primary/10 text-left text-foreground placeholder:text-muted-foreground"
                />
              </form>

              <nav className="flex flex-col gap-5 text-xl font-bold">
                <Link
                  href="/"
                  className={cn("text-foreground/80 hover:text-foreground", pathname === "/" && "text-primary dark:text-white")}
                >
                  Home
                </Link>
                <Link
                  href="/shop"
                  className={cn("text-foreground/80 hover:text-foreground", pathname === "/shop" && "text-primary dark:text-white")}
                >
                  All Products
                </Link>
                <div className="border-t border-border my-2 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                    Shop Categories
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
                    {categoriesList.map((cat) => (
                      <Link
                        key={cat}
                        href={`/shop?category=${encodeURIComponent(cat)}`}
                        className="py-1.5 hover:text-secondary"
                      >
                        {cat}s
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="border-t border-border my-2 pt-4 flex flex-col gap-4">
                  <Link
                    href="/about"
                    className="text-sm font-semibold text-foreground/80 hover:text-foreground"
                  >
                    Our Story
                  </Link>
                  <Link
                    href="/contact"
                    className="text-sm font-semibold text-foreground/80 hover:text-foreground"
                  >
                    Contact Us
                  </Link>
                  <Link
                    href="/track-order"
                    className="text-sm font-semibold text-foreground/80 hover:text-foreground flex items-center gap-1.5"
                  >
                    <Package size={16} /> Track Simulated Order
                  </Link>
                </div>
              </nav>
            </div>

            {/* Bottom details in Mobile Menu */}
            <div className="border-t border-border py-6 mb-4 flex flex-col gap-4">
              {isAdmin && (
                <Link href="/admin" className="w-full">
                  <button className="w-full py-2.5 rounded-full text-xs font-bold bg-primary text-white flex items-center justify-center gap-1.5 cursor-pointer">
                    <Sliders size={14} /> Admin Dashboard
                  </button>
                </Link>
              )}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User size={18} className="text-muted-foreground" />
                  <span className="text-sm font-bold text-foreground">
                    {isAdmin ? "Admin Session" : currentUser ? currentUser.name : "Guest Session"}
                  </span>
                </div>
                <ThemeToggle />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/wishlist" className="w-full">
                  <button className="w-full py-2.5 rounded-full text-xs font-bold border border-border text-foreground flex items-center justify-center gap-1.5 cursor-pointer">
                    <Heart size={14} /> Wishlist
                  </button>
                </Link>
                <Link href="/cart" className="w-full">
                  <button className="w-full py-2.5 rounded-full text-xs font-bold bg-primary text-primary-foreground flex items-center justify-center gap-1.5 cursor-pointer">
                    <ShoppingCart size={14} /> Cart
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
