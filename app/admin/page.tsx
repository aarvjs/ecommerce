"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BarChart3,
  Box,
  Tag,
  ShoppingBag,
  Users,
  Layers,
  Settings,
  LogOut,
  Menu,
  ChevronLeft,
  ChevronRight,
  Plus,
  Edit2,
  Trash2,
  Search,
  Bell,
  Percent,
  Check,
  Image as ImageIcon,
  AlertTriangle,
  TrendingUp,
  PlusCircle,
  User as UserIcon,
  ChevronDown,
  LayoutDashboard,
  Sliders,
  DollarSign
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/Common";
import { formatPrice } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { Product, Order, User } from "@/types";

const categoriesList = ["Laptop", "Smartphone", "Tablet", "Gaming", "Audio", "Smart Watch", "Camera", "TV"];

export default function AdminDashboard() {
  const {
    products,
    orders,
    isAdmin,
    logoutUser,
    addProduct,
    updateProduct,
    deleteProduct
  } = useApp();
  const router = useRouter();

  // Authentication check
  useEffect(() => {
    if (!isAdmin) {
      router.push("/my-account");
    }
  }, [isAdmin, router]);

  const [activeTab, setActiveTab] = useState("overview");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Product CRUD states
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [prodName, setProdName] = useState("");
  const [prodDescription, setProdDescription] = useState("");
  const [prodPrice, setProdPrice] = useState(0);
  const [prodDiscount, setProdDiscount] = useState(0);
  const [prodStock, setProdStock] = useState(0);
  const [prodCategory, setProdCategory] = useState("Laptop");
  const [prodBrand, setProdBrand] = useState("");
  const [prodImages, setProdImages] = useState("");
  const [prodFeatured, setProdFeatured] = useState(false);
  const [prodTrending, setProdTrending] = useState(false);
  const [prodNewArrival, setProdNewArrival] = useState(false);

  // Open modal for adding
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setProdName("");
    setProdDescription("");
    setProdPrice(0);
    setProdDiscount(0);
    setProdStock(10);
    setProdCategory("Laptop");
    setProdBrand("");
    setProdImages("");
    setProdFeatured(false);
    setProdTrending(false);
    setProdNewArrival(true);
    setIsProductModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setProdName(product.name);
    setProdDescription(product.description);
    setProdPrice(product.price);
    setProdDiscount(product.discount);
    setProdStock(product.stock);
    setProdCategory(product.category);
    setProdBrand(product.brand);
    setProdImages(product.images.join(", "));
    setProdFeatured(!!product.featured);
    setProdTrending(!!product.trending);
    setProdNewArrival(!!product.newArrival);
    setIsProductModalOpen(true);
  };

  // Submit Product Form
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const imagesArray = prodImages
      .split(",")
      .map((img) => img.trim())
      .filter((img) => img.length > 0);

    const finalImages = imagesArray.length > 0 ? imagesArray : ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800"];

    const slug = prodName.toLowerCase().replace(/[^a-z0-9]/g, "-");

    const productPayload = {
      name: prodName,
      slug,
      description: prodDescription,
      price: Number(prodPrice),
      discount: Number(prodDiscount),
      stock: Number(prodStock),
      category: prodCategory,
      brand: prodBrand,
      images: finalImages,
      featured: prodFeatured,
      trending: prodTrending,
      newArrival: prodNewArrival,
      specifications: [
        { name: "Brand", value: prodBrand },
        { name: "Category", value: prodCategory }
      ]
    };

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...productPayload
      });
    } else {
      addProduct(productPayload);
    }

    setIsProductModalOpen(false);
  };

  // Dashboard calculations
  const totalRevenue = useMemo(() => {
    return orders.reduce((sum, order) => sum + order.total, 0);
  }, [orders]);

  const totalCustomersCount = 8; // Simulated metric

  // Sidebar items
  const sidebarItems = [
    { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
    { id: "products", label: "Product Management", icon: Box },
    { id: "categories", label: "Category Management", icon: Layers },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "customers", label: "Customers", icon: Users },
    { id: "inventory", label: "Inventory", icon: Tag },
    { id: "coupons", label: "Coupons", icon: Percent },
    { id: "banners", label: "Banner Management", icon: Sliders },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
    { id: "profile", label: "Profile", icon: UserIcon }
  ];

  if (!isAdmin) {
    return null; // rendering handled by useEffect redirection
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-[#0c1424] text-foreground transition-colors duration-300">
      
      {/* ================= COLLAPSIBLE SIDEBAR ================= */}
      <aside
        className={`h-full border-r border-border bg-card flex flex-col justify-between py-6 px-4 transition-all duration-300 shadow-sm z-30 ${
          isSidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="space-y-8">
          {/* Brand Info */}
          <div className={`flex items-center justify-between ${isSidebarCollapsed ? "justify-center" : "px-2"}`}>
            {!isSidebarCollapsed && (
              <Link href="/" className="flex items-center gap-2 group w-max">
                <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-black text-lg tracking-tighter dark:bg-white dark:text-primary">
                  A
                </span>
                <span className="font-extrabold text-lg tracking-widest text-foreground">
                  AURA <span className="text-[10px] text-primary font-black uppercase ml-1">Admin</span>
                </span>
              </Link>
            )}
            {isSidebarCollapsed && (
              <Link href="/">
                <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-black text-lg tracking-tighter dark:bg-white dark:text-primary">
                  A
                </span>
              </Link>
            )}
            
            <button
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-all cursor-pointer hidden md:block"
            >
              {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-1.5">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3.5 px-3 py-2.5 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer w-full text-left ${
                    activeTab === item.id
                      ? "bg-primary text-primary-foreground dark:bg-white dark:text-primary shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                  title={item.label}
                >
                  <Icon size={16} className="flex-shrink-0" />
                  {!isSidebarCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer - Logout */}
        <button
          onClick={logoutUser}
          className="flex items-center gap-3.5 px-3 py-2.5 rounded-2xl text-xs font-semibold uppercase tracking-wider text-danger hover:bg-danger/10 transition-all cursor-pointer w-full text-left"
          title="Exit Admin Panel"
        >
          <LogOut size={16} className="flex-shrink-0" />
          {!isSidebarCollapsed && <span>Logout</span>}
        </button>
      </aside>

      {/* ================= MAIN CONTENT CONTAINER ================= */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Top Navbar */}
        <header className="h-16 border-b border-border bg-card/85 backdrop-blur-md px-6 md:px-8 flex items-center justify-between gap-4 z-20 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="p-2 rounded-full hover:bg-muted text-foreground md:hidden cursor-pointer"
            >
              <Menu size={18} />
            </button>
            <h2 className="text-sm font-black uppercase tracking-wider text-muted-foreground">
              Workspace / <span className="text-foreground capitalize">{activeTab}</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            
            {/* Notifications Popover */}
            <div className="relative group">
              <button className="p-2.5 rounded-full hover:bg-muted text-foreground transition-all cursor-pointer relative">
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger" />
              </button>
              {/* Dummy List */}
              <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl glassmorphism shadow-xl border border-border p-4 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200">
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2 border-b border-border pb-1.5">Notifications</h4>
                <div className="space-y-2 text-xs text-left">
                  <div className="p-2 hover:bg-muted rounded-xl cursor-pointer">
                    <p className="font-semibold text-foreground">New Order Placed</p>
                    <p className="text-[10px] text-muted-foreground">Order #ord-124803 worth $2,499</p>
                  </div>
                  <div className="p-2 hover:bg-muted rounded-xl cursor-pointer">
                    <p className="font-semibold text-foreground">Low Stock Warning</p>
                    <p className="text-[10px] text-muted-foreground">MacBook Pro is down to 2 units.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex items-center gap-3 border-l border-border pl-4">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
                alt="Admin Avatar"
                className="w-8 h-8 rounded-full border border-border"
              />
              <div className="text-left hidden lg:block">
                <p className="text-xs font-bold text-foreground">Sab Ka Sathi</p>
                <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-widest">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Views */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          
          {/* ================= TAB 1: OVERVIEW ================= */}
          {activeTab === "overview" && (
            <div className="space-y-8 text-left">
              {/* KPI Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Total Products", value: products.length, icon: Box, color: "text-primary bg-primary/10" },
                  { label: "Simulated Orders", value: orders.length, icon: ShoppingBag, color: "text-success bg-success/10" },
                  { label: "Gross Revenue", value: formatPrice(totalRevenue), icon: DollarSign, color: "text-accent bg-accent/10" },
                  { label: "Active Customers", value: totalCustomersCount, icon: Users, color: "text-secondary bg-secondary/10" }
                ].map((kpi, idx) => {
                  const Icon = kpi.icon;
                  return (
                    <div key={idx} className="bg-card border border-border rounded-3xl p-6 shadow-sm flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{kpi.label}</span>
                        <h3 className="text-2xl font-black text-foreground">{kpi.value}</h3>
                      </div>
                      <div className={`p-4 rounded-2xl ${kpi.color}`}>
                        <Icon size={20} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Graphic Chart Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 bg-card border border-border rounded-[32px] p-6 shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">Revenue Analytics</h3>
                      <p className="text-xs text-muted-foreground font-light">Monthly simulated revenue comparison</p>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-success font-semibold bg-success/10 px-2.5 py-1 rounded-full">
                      <TrendingUp size={12} /> +12.4%
                    </span>
                  </div>

                  {/* Beautiful custom SVG Area Chart */}
                  <div className="h-64 w-full relative">
                    <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25"/>
                          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.00"/>
                        </linearGradient>
                      </defs>
                      {/* Gridlines */}
                      <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="5" />
                      <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="5" />
                      <line x1="0" y1="150" x2="500" y2="150" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="5" />
                      
                      {/* Area */}
                      <path d="M 0 160 Q 100 120 200 140 T 400 60 L 500 80 L 500 200 L 0 200 Z" fill="url(#chart-grad)" />
                      
                      {/* Line */}
                      <path d="M 0 160 Q 100 120 200 140 T 400 60 L 500 80" fill="none" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
                      
                      {/* Data Dots */}
                      <circle cx="100" cy="140" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="300" cy="100" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="400" cy="60" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
                    </svg>
                    <div className="flex justify-between mt-3 text-[10px] text-muted-foreground uppercase font-bold tracking-wider px-2">
                      <span>Jan</span>
                      <span>Feb</span>
                      <span>Mar</span>
                      <span>Apr</span>
                      <span>May</span>
                      <span>Jun</span>
                    </div>
                  </div>
                </div>

                {/* Categories pie overview */}
                <div className="lg:col-span-4 bg-card border border-border rounded-[32px] p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Top Categories</h3>
                    <p className="text-xs text-muted-foreground font-light">Inventory count distribution</p>
                  </div>

                  <div className="py-6 flex justify-center">
                    <svg width="140" height="140" viewBox="0 0 36 36" className="circular-chart">
                      <path className="circle"
                        strokeDasharray="40, 100"
                        stroke="#2563eb"
                        strokeWidth="3.5"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path className="circle"
                        strokeDasharray="30, 100"
                        stroke="#0ea5e9"
                        strokeWidth="3.5"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        strokeDashoffset="-40"
                      />
                      <path className="circle"
                        strokeDasharray="20, 100"
                        stroke="#06b6d4"
                        strokeWidth="3.5"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        strokeDashoffset="-70"
                      />
                      <path className="circle"
                        strokeDasharray="10, 100"
                        stroke="#e2e8f0"
                        strokeWidth="3.5"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        strokeDashoffset="-90"
                      />
                    </svg>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground font-semibold">
                    <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-primary" /> Laptops (40%)</div>
                    <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-secondary" /> Phones (30%)</div>
                    <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-accent" /> Audio (20%)</div>
                    <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-slate-200" /> Others (10%)</div>
                  </div>
                </div>
              </div>

              {/* Recent Orders logs */}
              <div className="bg-card border border-border rounded-[32px] p-6 shadow-sm overflow-hidden">
                <h3 className="text-lg font-bold text-foreground mb-4">Recent Simulated Orders</h3>
                {orders.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-6">No orders registered in workspace.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-border text-muted-foreground uppercase font-black tracking-widest text-[9px] pb-3">
                          <th className="pb-3">Order ID</th>
                          <th className="pb-3">Date</th>
                          <th className="pb-3">Recipient</th>
                          <th className="pb-3">Total Value</th>
                          <th className="pb-3">Method</th>
                          <th className="pb-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {orders.slice(0, 5).map((order) => (
                          <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                            <td className="py-3.5 font-bold text-foreground">{order.id}</td>
                            <td className="py-3.5 text-muted-foreground">{order.date}</td>
                            <td className="py-3.5 font-semibold text-foreground">{order.shippingAddress.fullName}</td>
                            <td className="py-3.5 font-black text-foreground">{formatPrice(order.total)}</td>
                            <td className="py-3.5 text-muted-foreground uppercase">{order.paymentMethod}</td>
                            <td className="py-3.5 text-right">
                              <span className="px-2 py-0.5 rounded font-black text-[9px] text-white bg-success uppercase">
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= TAB 2: PRODUCT MANAGEMENT ================= */}
          {activeTab === "products" && (
            <div className="space-y-6 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">Catalog Management</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Add, update, or clear items from the public marketplace.</p>
                </div>
                
                <Button onClick={handleOpenAddModal} variant="primary" className="flex items-center gap-1.5 font-extrabold cursor-pointer self-start sm:self-auto">
                  <PlusCircle size={15} /> Add New Product
                </Button>
              </div>

              {/* Product Table */}
              <div className="bg-card border border-border rounded-[32px] overflow-hidden p-6 shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground uppercase font-black tracking-widest text-[9px] pb-3">
                        <th className="pb-3">Image</th>
                        <th className="pb-3">Product Name</th>
                        <th className="pb-3">Category</th>
                        <th className="pb-3">Brand</th>
                        <th className="pb-3">Price</th>
                        <th className="pb-3">Discount</th>
                        <th className="pb-3">Stock</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {products.map((product) => {
                        return (
                          <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                            <td className="py-3">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-9 h-9 rounded-lg object-cover border border-border bg-slate-50"
                              />
                            </td>
                            <td className="py-3 font-bold text-foreground max-w-[200px] truncate" title={product.name}>
                              {product.name}
                            </td>
                            <td className="py-3 text-muted-foreground">{product.category}</td>
                            <td className="py-3 text-muted-foreground font-semibold">{product.brand}</td>
                            <td className="py-3 font-black text-foreground">{formatPrice(product.price)}</td>
                            <td className="py-3 text-danger font-bold">
                              {product.discount > 0 ? `${product.discount}%` : "-"}
                            </td>
                            <td className="py-3">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                                product.stock > 10
                                  ? "bg-success/15 text-success"
                                  : product.stock > 0
                                  ? "bg-warning/15 text-warning"
                                  : "bg-danger/15 text-danger"
                              }`}>
                                {product.stock > 0 ? `${product.stock} units` : "Out of Stock"}
                              </span>
                            </td>
                            <td className="py-3 text-right">
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={() => handleOpenEditModal(product)}
                                  className="p-1.5 rounded-lg border border-border hover:bg-muted text-foreground transition-all cursor-pointer"
                                  title="Edit"
                                >
                                  <Edit2 size={13} />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Confirm removing "${product.name}" from public listings?`)) {
                                      deleteProduct(product.id);
                                    }
                                  }}
                                  className="p-1.5 rounded-lg border border-border hover:bg-danger/10 text-danger transition-all cursor-pointer"
                                  title="Delete"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 3: CATEGORIES ================= */}
          {activeTab === "categories" && (
            <div className="space-y-6 text-left">
              <div>
                <h3 className="text-xl font-bold text-foreground border-b border-border pb-3 mb-6">Category Allocation</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {categoriesList.map((category) => {
                  const count = products.filter((p) => p.category.toLowerCase() === category.toLowerCase()).length;
                  return (
                    <div key={category} className="bg-card border border-border p-6 rounded-3xl shadow-sm flex flex-col justify-between h-36">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-base text-foreground">{category}s</span>
                        <Layers size={18} className="text-primary" />
                      </div>
                      <div className="flex items-baseline gap-1 mt-4">
                        <span className="text-3xl font-black text-foreground">{count}</span>
                        <span className="text-[10px] uppercase font-bold text-muted-foreground">registered models</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= TAB 4: ORDERS ================= */}
          {activeTab === "orders" && (
            <div className="space-y-6 text-left">
              <div>
                <h3 className="text-xl font-bold text-foreground border-b border-border pb-3 mb-6">Orders Manager</h3>
              </div>

              <div className="bg-card border border-border rounded-[32px] p-6 shadow-sm overflow-hidden">
                {orders.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-6">No orders registered in simulated system.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-border text-muted-foreground uppercase font-black tracking-widest text-[9px] pb-3">
                          <th className="pb-3">Order ID</th>
                          <th className="pb-3">Recipient Coordinates</th>
                          <th className="pb-3">Items Count</th>
                          <th className="pb-3">Subtotal</th>
                          <th className="pb-3">Payment</th>
                          <th className="pb-3">Tracking Code</th>
                          <th className="pb-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {orders.map((order) => (
                          <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                            <td className="py-4 font-bold text-foreground">{order.id}</td>
                            <td className="py-4">
                              <p className="font-bold text-foreground">{order.shippingAddress.fullName}</p>
                              <p className="text-[10px] text-muted-foreground">{order.shippingAddress.email}</p>
                            </td>
                            <td className="py-4 font-semibold text-foreground">
                              {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                            </td>
                            <td className="py-4 font-black text-foreground">{formatPrice(order.total)}</td>
                            <td className="py-4 text-muted-foreground uppercase">{order.paymentMethod}</td>
                            <td className="py-4 text-muted-foreground font-mono">{order.trackingCode}</td>
                            <td className="py-4 text-right">
                              <span className="px-2.5 py-1 rounded font-black text-[9px] text-white bg-success uppercase tracking-wider">
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= TAB 5: CUSTOMERS ================= */}
          {activeTab === "customers" && (
            <div className="space-y-6 text-left">
              <div>
                <h3 className="text-xl font-bold text-foreground border-b border-border pb-3 mb-6">Registered Customers</h3>
              </div>

              <div className="bg-card border border-border rounded-[32px] p-6 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground uppercase font-black tracking-widest text-[9px] pb-3">
                        <th className="pb-3">Avatar</th>
                        <th className="pb-3">Full Name</th>
                        <th className="pb-3">Email Coordinates</th>
                        <th className="pb-3">Phone</th>
                        <th className="pb-3 text-right">Registered Address</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {[
                        { name: "Alex Sterling", email: "alex.sterling@premium-ecom.com", phone: "+1 (555) 890-2345", location: "Springfield, USA", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
                        { name: "David Chen", email: "david.chen@aura.io", phone: "+1 (555) 123-9876", location: "San Jose, USA", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
                        { name: "Emily Rodriguez", email: "emily.rod@aura.io", phone: "+1 (555) 234-5678", location: "New York, USA", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" }
                      ].map((customer, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                          <td className="py-3">
                            <img
                              src={customer.avatar}
                              alt={customer.name}
                              className="w-8 h-8 rounded-full object-cover border border-border"
                            />
                          </td>
                          <td className="py-3 font-bold text-foreground">{customer.name}</td>
                          <td className="py-3 text-muted-foreground font-semibold">{customer.email}</td>
                          <td className="py-3 text-muted-foreground">{customer.phone}</td>
                          <td className="py-3 text-right text-muted-foreground font-light">{customer.location}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 6: INVENTORY ================= */}
          {activeTab === "inventory" && (
            <div className="space-y-6 text-left">
              <div>
                <h3 className="text-xl font-bold text-foreground border-b border-border pb-3 mb-6">Inventory Stock Register</h3>
              </div>

              <div className="bg-card border border-border rounded-[32px] p-6 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground uppercase font-black tracking-widest text-[9px] pb-3">
                        <th className="pb-3">ID</th>
                        <th className="pb-3">Name</th>
                        <th className="pb-3">Brand</th>
                        <th className="pb-3">Stock Units</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 text-right">Quick Edit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {products.map((product) => {
                        const lowStock = product.stock <= 5;
                        return (
                          <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                            <td className="py-3 font-mono text-muted-foreground">{product.id}</td>
                            <td className="py-3 font-bold text-foreground">{product.name}</td>
                            <td className="py-3 text-muted-foreground font-semibold">{product.brand}</td>
                            <td className="py-3 font-bold text-foreground">{product.stock} units</td>
                            <td className="py-3">
                              {lowStock ? (
                                <span className="px-2 py-0.5 rounded font-black text-[9px] text-danger bg-danger/10 flex items-center gap-1 w-max">
                                  <AlertTriangle size={10} /> Critical Low Stock
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded font-black text-[9px] text-success bg-success/10 flex items-center gap-1 w-max">
                                  <Check size={10} /> Stock Stable
                                </span>
                              )}
                            </td>
                            <td className="py-3 text-right">
                              <button
                                onClick={() => {
                                  const newStock = prompt(`Update stock count for "${product.name}":`, String(product.stock));
                                  if (newStock !== null) {
                                    const stockNum = parseInt(newStock);
                                    if (!isNaN(stockNum)) {
                                      updateProduct({ ...product, stock: stockNum });
                                    }
                                  }
                                }}
                                className="px-3 py-1 rounded-full border border-border hover:bg-muted text-[10px] font-bold uppercase transition-all cursor-pointer"
                              >
                                Adjust Stock
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 7: COUPONS ================= */}
          {activeTab === "coupons" && (
            <div className="space-y-6 text-left">
              <div>
                <h3 className="text-xl font-bold text-foreground border-b border-border pb-3 mb-6">Coupon Codes</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card border border-border p-6 rounded-3xl shadow-sm">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Active Promo Codes</h4>
                  <div className="space-y-3">
                    {[
                      { code: "WELCOME10", value: "10% off simulated subtotal", status: "Active" },
                      { code: "AURACOMP", value: "Complimentary shipping above $150", status: "Active" }
                    ].map((promo, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 border border-border rounded-2xl bg-slate-50 dark:bg-slate-900/30">
                        <div>
                          <p className="font-mono font-black text-foreground text-sm tracking-wider">{promo.code}</p>
                          <p className="text-[10px] text-muted-foreground font-light">{promo.value}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded font-black text-[9px] bg-success/20 text-success uppercase">{promo.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card border border-border p-6 rounded-3xl shadow-sm space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Generate New Coupon</h4>
                  <div className="flex flex-col gap-2 text-xs">
                    <input type="text" placeholder="Promo Code (e.g. SAVE20)" className="px-4 py-2 border border-border rounded-full bg-background" />
                    <input type="text" placeholder="Discount Value (e.g. 20% Off)" className="px-4 py-2 border border-border rounded-full bg-background mt-2" />
                    <Button variant="primary" className="mt-4">Publish Coupon</Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= OTHER TABS (FALLBACK DETAILS) ================= */}
          {["banners", "analytics", "settings", "profile"].includes(activeTab) && (
            <div className="bg-card border border-border p-8 rounded-3xl shadow-sm text-left max-w-xl space-y-4">
              <h3 className="text-lg font-bold text-foreground capitalize border-b border-border/50 pb-2">
                Simulated Section: {activeTab}
              </h3>
              <p className="text-sm font-light text-muted-foreground leading-relaxed">
                This administration coordinator subview ({activeTab}) contains mock parameters configured for future backend synchronization. Change active tabs to test dynamic product listing tools.
              </p>
              {activeTab === "profile" && (
                <div className="border border-border p-4 rounded-2xl bg-muted/30 text-xs font-semibold space-y-1 mt-4">
                  <p>User Identity: Store Administrator</p>
                  <p>Coordinates: sabkasathi@gmail.com</p>
                  <p>Assigned Security Ring: Full Access</p>
                </div>
              )}
            </div>
          )}

        </main>
      </div>

      {/* ======================================================== */}
      {/* ================= PRODUCT ADD/EDIT MODAL ================= */}
      {/* ======================================================== */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-card border border-border rounded-[32px] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl text-left relative animate-in fade-in zoom-in-95 duration-200">
            
            <h3 className="text-xl font-black text-foreground border-b border-border pb-3 mb-6">
              {editingProduct ? `Edit Listing: ${editingProduct.name}` : "Create New Listing"}
            </h3>

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs font-semibold">
              
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-muted-foreground">Product Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MacBook Pro 16 inch"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="px-4 py-2 border border-border rounded-full bg-background font-normal text-foreground"
                />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-muted-foreground">Description</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Summarize coordinates and specifications..."
                  value={prodDescription}
                  onChange={(e) => setProdDescription(e.target.value)}
                  className="px-4 py-2.5 border border-border rounded-2xl bg-background font-normal text-foreground resize-none"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {/* Price */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-muted-foreground">Base Price ($)</label>
                  <input
                    type="number"
                    required
                    value={prodPrice}
                    onChange={(e) => setProdPrice(Number(e.target.value))}
                    className="px-4 py-2 border border-border rounded-full bg-background font-normal text-foreground"
                  />
                </div>

                {/* Discount */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-muted-foreground">Discount (%)</label>
                  <input
                    type="number"
                    value={prodDiscount}
                    onChange={(e) => setProdDiscount(Number(e.target.value))}
                    className="px-4 py-2 border border-border rounded-full bg-background font-normal text-foreground"
                  />
                </div>

                {/* Stock */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-muted-foreground">Stock Units</label>
                  <input
                    type="number"
                    required
                    value={prodStock}
                    onChange={(e) => setProdStock(Number(e.target.value))}
                    className="px-4 py-2 border border-border rounded-full bg-background font-normal text-foreground"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Brand */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-muted-foreground">Brand Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apple, Sony, Samsung"
                    value={prodBrand}
                    onChange={(e) => setProdBrand(e.target.value)}
                    className="px-4 py-2 border border-border rounded-full bg-background font-normal text-foreground"
                  />
                </div>

                {/* Category */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-muted-foreground">Store Category</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="px-4 py-2 border border-border rounded-full bg-background font-normal text-foreground cursor-pointer"
                  >
                    {categoriesList.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Images */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-muted-foreground">Image Coordinates (Comma Separated URLs)</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/photo-X, https://images.unsplash.com/photo-Y"
                  value={prodImages}
                  onChange={(e) => setProdImages(e.target.value)}
                  className="px-4 py-2 border border-border rounded-full bg-background font-normal text-foreground"
                />
              </div>

              {/* Checkbox states */}
              <div className="flex flex-wrap gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prodFeatured}
                    onChange={(e) => setProdFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-primary focus:ring-primary border-border bg-background cursor-pointer"
                  />
                  Featured Item
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prodTrending}
                    onChange={(e) => setProdTrending(e.target.checked)}
                    className="w-4 h-4 rounded text-primary focus:ring-primary border-border bg-background cursor-pointer"
                  />
                  Trending Item
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prodNewArrival}
                    onChange={(e) => setProdNewArrival(e.target.checked)}
                    className="w-4 h-4 rounded text-primary focus:ring-primary border-border bg-background cursor-pointer"
                  />
                  New Arrival
                </label>
              </div>

              {/* Modal Buttons */}
              <div className="flex justify-end gap-3 pt-6 border-t border-border mt-6">
                <Button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  variant="outline"
                  className="px-6 rounded-full cursor-pointer select-none font-bold"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  className="px-8 rounded-full cursor-pointer select-none font-bold"
                >
                  {editingProduct ? "Save Changes" : "Create Listing"}
                </Button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
