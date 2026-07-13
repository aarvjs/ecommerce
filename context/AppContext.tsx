"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem, Order, User } from "@/types";
import { ADMIN_CREDENTIALS } from "@/constants/admin";
import { products as initialProducts } from "@/data/products";
import { useTheme } from "next-themes";

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: Product[];
  compare: Product[];
  orders: Order[];
  theme: "light" | "dark";
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  currentUser: User | null;
  isAdmin: boolean;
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
  loginUser: (email: string, password: string) => { success: boolean; isAdmin?: boolean; error?: string };
  registerUser: (name: string, email: string, password: string, phone: string) => { success: boolean; error?: string };
  logoutUser: () => void;
  addProduct: (product: Omit<Product, "id" | "reviews" | "reviewsCount" | "rating">) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [compare, setCompare] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  const { theme: nextTheme, setTheme: setNextTheme } = useTheme();
  const theme = mounted ? (nextTheme as "light" | "dark" || "light") : "light";

  // Dynamic products database
  const [products, setProducts] = useState<Product[]>([]);

  // User and Admin state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([]);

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

      // Load products database
      const savedProducts = localStorage.getItem("eec_products");
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        setProducts(initialProducts);
        localStorage.setItem("eec_products", JSON.stringify(initialProducts));
      }

      // Load users & sessions
      const savedUser = localStorage.getItem("eec_currentUser");
      if (savedUser) setCurrentUser(JSON.parse(savedUser));

      const adminSession = localStorage.getItem("eec_isAdmin");
      if (adminSession === "true") setIsAdmin(true);

      const savedUsers = localStorage.getItem("eec_registeredUsers");
      if (savedUsers) {
        setRegisteredUsers(JSON.parse(savedUsers));
      } else {
        const defaultUser = {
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
            }
          ],
          password: "password123"
        };
        setRegisteredUsers([defaultUser]);
        localStorage.setItem("eec_registeredUsers", JSON.stringify([defaultUser]));
      }
    } catch (e) {
      console.error("Could not load from localStorage:", e);
    }
    setMounted(true);
  }, []);

  // Initialize and persist theme correctly for next-themes
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      const legacyTheme = localStorage.getItem("eec_theme");

      if (!savedTheme) {
        if (legacyTheme === "light" || legacyTheme === "dark") {
          localStorage.setItem("theme", legacyTheme);
          setNextTheme(legacyTheme);
        } else {
          localStorage.setItem("theme", "light");
          setNextTheme("light");
        }
      }
    }
  }, [setNextTheme]);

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
    setNextTheme(theme === "dark" ? "light" : "dark");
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

  const loginUser = (email: string, password: string) => {
    if (email.toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase() && password === ADMIN_CREDENTIALS.password) {
      setIsAdmin(true);
      localStorage.setItem("eec_isAdmin", "true");
      setCurrentUser(null);
      localStorage.removeItem("eec_currentUser");
      return { success: true, isAdmin: true };
    }

    const user = registeredUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return { success: false, error: "Incorrect email coordinates or password." };
    }
    if (user.password !== password) {
      return { success: false, error: "Incorrect email coordinates or password." };
    }

    setCurrentUser(user);
    localStorage.setItem("eec_currentUser", JSON.stringify(user));
    setIsAdmin(false);
    localStorage.removeItem("eec_isAdmin");
    return { success: true };
  };

  const registerUser = (name: string, email: string, password: string, phone: string) => {
    if (email.toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase()) {
      return { success: false, error: "Cannot register using reserved admin coordinates." };
    }
    const exists = registeredUsers.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, error: "These email coordinates are already registered." };
    }

    const newUser = {
      name,
      email,
      phone: phone || "+1 (555) 000-0000",
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150`,
      addresses: [
        {
          id: `addr-${Math.floor(10000 + Math.random() * 90000)}`,
          type: "Home" as const,
          address: "1 Infinite Loop, Cupertino",
          city: "San Jose",
          postalCode: "95014",
          country: "United States"
        }
      ],
      password
    };

    const updatedUsers = [...registeredUsers, newUser];
    setRegisteredUsers(updatedUsers);
    localStorage.setItem("eec_registeredUsers", JSON.stringify(updatedUsers));

    setCurrentUser(newUser);
    localStorage.setItem("eec_currentUser", JSON.stringify(newUser));
    setIsAdmin(false);
    localStorage.removeItem("eec_isAdmin");
    return { success: true };
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setIsAdmin(false);
    localStorage.removeItem("eec_currentUser");
    localStorage.removeItem("eec_isAdmin");
  };

  const addProduct = (newProduct: Omit<Product, "id" | "reviews" | "reviewsCount" | "rating">) => {
    const nextIdNum = Math.max(...products.map(p => {
      const num = parseInt(p.id.replace("prod-", ""));
      return isNaN(num) ? 0 : num;
    }), 0) + 1;

    const product: Product = {
      ...newProduct,
      id: `prod-${nextIdNum}`,
      rating: 5.0,
      reviewsCount: 0,
      reviews: [],
      specifications: newProduct.specifications || []
    };

    const updatedProducts = [product, ...products];
    setProducts(updatedProducts);
    localStorage.setItem("eec_products", JSON.stringify(updatedProducts));
  };

  const updateProduct = (updatedProduct: Product) => {
    const updatedProducts = products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p));
    setProducts(updatedProducts);
    localStorage.setItem("eec_products", JSON.stringify(updatedProducts));
  };

  const deleteProduct = (productId: string) => {
    const updatedProducts = products.filter((p) => p.id !== productId);
    setProducts(updatedProducts);
    localStorage.setItem("eec_products", JSON.stringify(updatedProducts));
  };

  return (
    <AppContext.Provider
      value={{
        products,
        cart,
        wishlist,
        compare,
        orders,
        theme,
        searchQuery,
        setSearchQuery,
        currentUser,
        isAdmin,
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
        getOrder,
        loginUser,
        registerUser,
        logoutUser,
        addProduct,
        updateProduct,
        deleteProduct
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
