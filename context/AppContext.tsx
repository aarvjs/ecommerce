"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem, Order, User } from "@/types";

interface AppContextType {
  cart: CartItem[];
  wishlist: Product[];
  compare: Product[];
  orders: Order[];
  theme: "light" | "dark";
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  currentUser: User | null;
  addToCart: (product: Product, quantity?: number, color?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  toggleCompare: (product: Product) => void;
  isInCompare: (productId: string) => boolean;
  clearCompare: () => void;
  toggleTheme: () => void;
  placeOrder: (shippingAddress: any, paymentMethod: string, discountCode?: string) => Order;
  getOrder: (orderId: string) => Order | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [compare, setCompare] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  // Mock user session
  const [currentUser] = useState<User>({
    name: "Alex Sterling",
    email: "alex.sterling@premium-ecom.com",
    phone: "+1 (555) 890-2345",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    addresses: [
      {
        id: "addr-1",
        type: "Home",
        address: "742 Evergreen Terrace",
        city: "Springfield",
        postalCode: "97477",
        country: "United States"
      },
      {
        id: "addr-2",
        type: "Work",
        address: "1 Infinite Loop, Cupertino",
        city: "San Jose",
        postalCode: "95014",
        country: "United States"
      }
    ]
  });

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("eec_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem("eec_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedCompare = localStorage.getItem("eec_compare");
      if (savedCompare) setCompare(JSON.parse(savedCompare));

      const savedOrders = localStorage.getItem("eec_orders");
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedTheme = localStorage.getItem("eec_theme");
      if (savedTheme) {
        setTheme(savedTheme as "light" | "dark");
      } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setTheme(prefersDark ? "dark" : "light");
      }
    } catch (e) {
      console.error("Could not load from localStorage:", e);
    }
    setMounted(true);
  }, []);

  // Update theme class on HTML element
  useEffect(() => {
    if (!mounted) return;
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("eec_theme", theme);
  }, [theme, mounted]);

  // Sync state helpers to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("eec_cart", JSON.stringify(newCart));
  };

  const saveWishlist = (newWishlist: Product[]) => {
    setWishlist(newWishlist);
    localStorage.setItem("eec_wishlist", JSON.stringify(newWishlist));
  };

  const saveCompare = (newCompare: Product[]) => {
    setCompare(newCompare);
    localStorage.setItem("eec_compare", JSON.stringify(newCompare));
  };

  const saveOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem("eec_orders", JSON.stringify(newOrders));
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1, color?: string) => {
    const existingIndex = cart.findIndex(
      (item) => item.product.id === product.id && item.selectedColor === color
    );
    if (existingIndex > -1) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += quantity;
      saveCart(newCart);
    } else {
      saveCart([...cart, { product, quantity, selectedColor: color }]);
    }
  };

  const removeFromCart = (productId: string) => {
    const newCart = cart.filter((item) => item.product.id !== productId);
    saveCart(newCart);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const newCart = cart.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCart(newCart);
  };

  const clearCart = () => {
    saveCart([]);
  };

  // Wishlist operations
  const toggleWishlist = (product: Product) => {
    const isExist = wishlist.some((item) => item.id === product.id);
    if (isExist) {
      saveWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      saveWishlist([...wishlist, product]);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Compare operations
  const toggleCompare = (product: Product) => {
    const isExist = compare.some((item) => item.id === product.id);
    if (isExist) {
      saveCompare(compare.filter((item) => item.id !== product.id));
    } else {
      if (compare.length >= 4) {
        // limit to 4 items in compare
        alert("You can compare up to 4 products at a time.");
        return;
      }
      saveCompare([...compare, product]);
    }
  };

  const isInCompare = (productId: string) => {
    return compare.some((item) => item.id === productId);
  };

  const clearCompare = () => {
    saveCompare([]);
  };

  // Theme operations
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Order placement simulation
  const placeOrder = (shippingAddress: any, paymentMethod: string, discountCode?: string) => {
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * (1 - item.product.discount / 100) * item.quantity, 0);
    const discount = discountCode === "WELCOME10" ? subtotal * 0.1 : 0;
    const shipping = subtotal > 150 ? 0 : 15;
    const total = subtotal - discount + shipping;

    const newOrder: Order = {
      id: `ord-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      subtotal,
      discount,
      shipping,
      total,
      status: "pending",
      date: new Date().toISOString().split("T")[0],
      trackingCode: `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`,
      shippingAddress,
      paymentMethod
    };

    saveOrders([newOrder, ...orders]);
    clearCart();
    return newOrder;
  };

  const getOrder = (orderId: string) => {
    return orders.find((o) => o.id === orderId || o.trackingCode === orderId);
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        compare,
        orders,
        theme,
        searchQuery,
        setSearchQuery,
        currentUser,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        toggleCompare,
        isInCompare,
        clearCompare,
        toggleTheme,
        placeOrder,
        getOrder
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
