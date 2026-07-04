"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  ShoppingBag,
  MapPin,
  Settings,
  ShieldAlert,
  Edit2,
  Trash2,
  Package,
  Plus
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Breadcrumb } from "@/components/Common";
import { formatPrice } from "@/lib/utils";

export default function MyAccountPage() {
  const { orders, currentUser } = useApp();
  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "addresses">("profile");

  // Profile Form state
  const [profileName, setProfileName] = useState(currentUser?.name || "");
  const [profileEmail, setProfileEmail] = useState(currentUser?.email || "");
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || "");
  const [profileFeedback, setProfileFeedback] = useState("");

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileFeedback("Simulated: Profile settings saved successfully!");
    setTimeout(() => setProfileFeedback(""), 4000);
  };

  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "My Account" }]} />

          <div className="border-b border-border pb-6 mt-4 flex items-center gap-4">
            {currentUser && (
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-16 h-16 rounded-full object-cover border border-border"
              />
            )}
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                Welcome, {currentUser ? currentUser.name.split(" ")[0] : "Guest"}
              </h1>
              <p className="text-sm font-light text-muted-foreground mt-1">
                Configure settings, address details, and view your simulated acquisitions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
            {/* Sidebar Tabs Column (Lg: 3 columns) */}
            <aside className="lg:col-span-3 flex flex-col gap-2 bg-card border border-border p-4 rounded-3xl h-fit">
              {[
                { id: "profile", label: "Profile Details", icon: User },
                { id: "orders", label: "Order History", icon: ShoppingBag },
                { id: "addresses", label: "Address Book", icon: MapPin }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-primary text-primary-foreground dark:bg-white dark:text-primary shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </aside>

            {/* Dashboard Contents Column (Lg: 9 columns) */}
            <div className="lg:col-span-9">
              {/* Tab 1: Profile Details */}
              {activeTab === "profile" && (
                <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm space-y-8">
                  <h3 className="text-lg font-bold text-foreground border-b border-border/50 pb-3">
                    Personal Coordinates
                  </h3>

                  <form onSubmit={handleProfileSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</label>
                        <input
                          type="text"
                          required
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</label>
                        <input
                          type="email"
                          required
                          value={profileEmail}
                          onChange={(e) => setProfileEmail(e.target.value)}
                          className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Phone Number</label>
                        <input
                          type="text"
                          value={profilePhone}
                          onChange={(e) => setProfilePhone(e.target.value)}
                          className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground"
                        />
                      </div>
                    </div>

                    {profileFeedback && <p className="text-xs text-success-custom font-bold">{profileFeedback}</p>}

                    <Button type="submit" variant="primary" className="px-8 cursor-pointer select-none">
                      Save Coordinates
                    </Button>
                  </form>

                  {/* Password Change Mock Fields */}
                  <h3 className="text-lg font-bold text-foreground border-b border-border/50 pb-3 pt-6">
                    Update Security Password
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Current Password</label>
                      <input type="password" placeholder="••••••••" className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">New Password</label>
                      <input type="password" placeholder="••••••••" className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Confirm New Password</label>
                      <input type="password" placeholder="••••••••" className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none" />
                    </div>
                  </div>
                  <Button variant="outline" className="px-8 mt-2 cursor-pointer select-none">
                    Update Password
                  </Button>
                </div>
              )}

              {/* Tab 2: Simulated Order History */}
              {activeTab === "orders" && (
                <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
                  <h3 className="text-lg font-bold text-foreground border-b border-border/50 pb-3">
                    Simulated Order Logs
                  </h3>

                  {orders.length === 0 ? (
                    <div className="py-12 text-center text-muted-foreground space-y-3">
                      <Package size={32} className="mx-auto text-slate-300" />
                      <p className="text-xs">You have no order history yet. Place a simulated order at checkout.</p>
                      <Link href="/shop" className="text-xs text-secondary font-bold inline-block hover:underline">
                        Shop premium products &rarr;
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((ord) => (
                        <div key={ord.id} className="p-5 border border-border rounded-2xl bg-muted/40 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-left">
                          <div>
                            <div className="flex items-center gap-3">
                              <span className="font-bold text-sm text-foreground">Order: {ord.id}</span>
                              <span className="px-2 py-0.5 text-[9px] font-bold text-success-custom bg-success/10 rounded uppercase tracking-wider">
                                {ord.status}
                              </span>
                            </div>
                            <p className="text-[10px] text-muted-foreground mt-1">Placed: {ord.date} | Tracking: {ord.trackingCode}</p>
                            
                            <div className="flex gap-2 mt-3 items-center">
                              {ord.items.map((item) => (
                                <img
                                  key={item.product.id}
                                  src={item.product.images[0]}
                                  alt={item.product.name}
                                  className="w-8 h-8 rounded-lg object-cover border border-border bg-slate-50"
                                />
                              ))}
                            </div>
                          </div>

                          <div className="text-left sm:text-right flex flex-col justify-between sm:items-end min-w-[140px] gap-3">
                            <div className="flex flex-col">
                              <span className="text-[10px] text-muted-foreground uppercase font-bold">Valuation</span>
                              <span className="text-base font-black text-foreground">{formatPrice(ord.total)}</span>
                            </div>
                            
                            <Link href={`/track-order?code=${ord.trackingCode}`}>
                              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                                Track coordinates
                              </Button>
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Address Manager Coordinates */}
              {activeTab === "addresses" && (
                <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
                  <div className="flex items-center justify-between border-b border-border/50 pb-3">
                    <h3 className="text-lg font-bold text-foreground">
                      Coordinate Address Book
                    </h3>
                    <Button variant="outline" size="sm" className="flex items-center gap-1.5 select-none cursor-pointer">
                      <Plus size={14} /> Add Coordinate
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {currentUser?.addresses.map((addr) => (
                      <div key={addr.id} className="p-5 border border-border rounded-2xl bg-muted/40 text-left flex flex-col justify-between h-40">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs uppercase tracking-wider text-secondary">{addr.type} Location</span>
                            <div className="flex gap-2">
                              <button className="text-muted-foreground hover:text-foreground cursor-pointer" title="Edit"><Edit2 size={13} /></button>
                              <button className="text-muted-foreground hover:text-danger cursor-pointer" title="Delete"><Trash2 size={13} /></button>
                            </div>
                          </div>
                          
                          <p className="text-xs text-muted-foreground mt-3 font-light leading-relaxed">
                            {addr.address}<br />
                            {addr.city}, {addr.postalCode}<br />
                            {addr.country}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
