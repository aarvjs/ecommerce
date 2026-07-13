"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User as UserIcon,
  ShoppingBag,
  MapPin,
  ShieldAlert,
  Edit2,
  Trash2,
  Package,
  Plus,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  LogOut,
  Phone
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Breadcrumb } from "@/components/Common";
import { formatPrice } from "@/lib/utils";

export default function MyAccountPage() {
  const {
    orders,
    currentUser,
    isAdmin,
    loginUser,
    registerUser,
    logoutUser
  } = useApp();
  const router = useRouter();

  // Redirect Admin to admin panel
  useEffect(() => {
    if (isAdmin) {
      router.push("/admin");
    }
  }, [isAdmin, router]);

  // Auth Card states
  const [authMode, setAuthMode] = useState<"login" | "register" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Dashboard states
  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "addresses">("profile");
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileFeedback, setProfileFeedback] = useState("");

  // Sync profile details when currentUser changes
  useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name);
      setProfileEmail(currentUser.email);
      setProfilePhone(currentUser.phone || "");
    }
  }, [currentUser]);

  // Auth Handlers
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");
    setIsLoading(true);

    // Simulate small latency for premium UI effect
    setTimeout(() => {
      if (authMode === "login") {
        const result = loginUser(email, password);
        if (result.success) {
          setAuthSuccess("Authentication coordinates verified!");
          if (result.isAdmin) {
            router.push("/admin");
          }
        } else {
          setAuthError(result.error || "Authentication failed.");
        }
      } else if (authMode === "register") {
        const result = registerUser(name, email, password, phone);
        if (result.success) {
          setAuthSuccess("New credentials registered successfully!");
        } else {
          setAuthError(result.error || "Registration failed.");
        }
      } else if (authMode === "forgot") {
        setAuthSuccess("A password reset link has been dispatched to your email.");
      }
      setIsLoading(false);
    }, 1200);
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileFeedback("Simulated: Profile settings saved successfully!");
    setTimeout(() => setProfileFeedback(""), 4000);
  };

  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300 min-h-screen flex flex-col justify-center">
        <div className="mx-auto max-w-7xl w-full px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "My Account" }]} />

          {currentUser ? (
            /* ================= LOGGED IN USER DASHBOARD ================= */
            <div className="mt-4">
              <div className="border-b border-border pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={currentUser.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"}
                    alt={currentUser.name}
                    className="w-16 h-16 rounded-full object-cover border border-border"
                  />
                  <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                      Welcome, {currentUser.name.split(" ")[0]}
                    </h1>
                    <p className="text-sm font-light text-muted-foreground mt-1">
                      Configure settings, address details, and view your simulated acquisitions.
                    </p>
                  </div>
                </div>
                <Button
                  onClick={logoutUser}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 cursor-pointer w-max self-start sm:self-auto border-danger/40 text-danger hover:bg-danger/10"
                >
                  <LogOut size={14} /> Exit Session
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
                {/* Sidebar Tabs Column */}
                <aside className="lg:col-span-3 flex flex-col gap-2 bg-card border border-border p-4 rounded-3xl h-fit">
                  {[
                    { id: "profile", label: "Profile Details", icon: UserIcon },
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

                {/* Dashboard Contents Column */}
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
                              className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</label>
                            <input
                              type="email"
                              required
                              value={profileEmail}
                              onChange={(e) => setProfileEmail(e.target.value)}
                              className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover transition-colors"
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
                              className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover transition-colors"
                            />
                          </div>
                        </div>

                        {profileFeedback && <p className="text-xs text-success font-bold">{profileFeedback}</p>}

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
                          <input type="password" placeholder="••••••••" className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none focus:border-border-hover transition-colors" />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">New Password</label>
                          <input type="password" placeholder="••••••••" className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none focus:border-border-hover transition-colors" />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Confirm New Password</label>
                          <input type="password" placeholder="••••••••" className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none focus:border-border-hover transition-colors" />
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
                            <div key={ord.id} className="p-5 border border-border rounded-2xl bg-muted/45 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-left hover:border-border-hover transition-all">
                              <div>
                                <div className="flex items-center gap-3">
                                  <span className="font-bold text-sm text-foreground">Order: {ord.id}</span>
                                  <span className="px-2.5 py-0.5 text-[9px] font-bold text-white bg-success rounded uppercase tracking-wider">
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
                        {currentUser.addresses.map((addr) => (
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
          ) : (
            /* ================= LOGGED OUT - PREMIUM ELEGANT AUTH CARD ================= */
            <div className="mt-8 flex justify-center items-center">
              <div className="w-full max-w-4xl rounded-[32px] overflow-hidden border border-border bg-card/65 shadow-2xl flex flex-col md:flex-row min-h-[550px] backdrop-blur-md">
                
                {/* Visual Image / Illustration Column (Desktop only) */}
                <div className="hidden md:block md:w-1/2 relative bg-slate-950 text-white overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800"
                    alt="Premium Aesthetics"
                    className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay hover:scale-105 transition-transform duration-[6000ms] ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/20" />
                  
                  <div className="absolute inset-0 flex flex-col justify-between p-12 text-left z-10">
                    <Link href="/" className="flex items-center gap-2 group w-max">
                      <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-primary font-black text-lg tracking-tighter">
                        A
                      </span>
                      <span className="font-extrabold text-lg tracking-widest text-white">
                        AURA
                      </span>
                    </Link>

                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-accent bg-accent/20 px-3 py-1 rounded-full backdrop-blur-sm">
                        <Sparkles size={10} className="animate-pulse" /> Audiophile & Creator Space
                      </span>
                      <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                        Experience the Absolute Pinnacle of Consumer Tech.
                      </h2>
                      <p className="text-slate-300 text-xs font-light leading-relaxed max-w-sm">
                        Access custom developer gear, studio monitors, high-performance notebooks, and custom-tuned wearable devices.
                      </p>
                    </div>

                    <p className="text-[10px] text-slate-400 font-light">
                      © {new Date().getFullYear()} AURA Lifestyle Inc. All Coordinates Saved.
                    </p>
                  </div>
                </div>

                {/* Form Inputs Column */}
                <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center bg-card text-left relative">
                  
                  {/* Small logo for mobile */}
                  <div className="md:hidden flex justify-center mb-6">
                    <span className="w-10 h-10 rounded-full bg-primary text-white font-black text-xl tracking-tighter flex items-center justify-center dark:bg-white dark:text-primary">
                      A
                    </span>
                  </div>

                  <div className="mb-8">
                    {authMode === "login" && (
                      <>
                        <h2 className="text-2xl font-black text-foreground tracking-tight">Authenticate Credentials</h2>
                        <p className="text-xs text-muted-foreground mt-1.5 font-light">Enter email and security code to access your user settings.</p>
                      </>
                    )}
                    {authMode === "register" && (
                      <>
                        <h2 className="text-2xl font-black text-foreground tracking-tight">Register Coordinates</h2>
                        <p className="text-xs text-muted-foreground mt-1.5 font-light">Join the circle. Save shipping preferences and track devices.</p>
                      </>
                    )}
                    {authMode === "forgot" && (
                      <>
                        <h2 className="text-2xl font-black text-foreground tracking-tight">Recover Security Code</h2>
                        <p className="text-xs text-muted-foreground mt-1.5 font-light">Supply email to dispatch coordinate recovery links.</p>
                      </>
                    )}
                  </div>

                  {authError && (
                    <div className="mb-5 p-3.5 bg-danger/10 border border-danger/20 rounded-2xl flex items-center gap-2.5 text-xs text-danger font-semibold">
                      <ShieldAlert size={14} className="flex-shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}

                  {authSuccess && (
                    <div className="mb-5 p-3.5 bg-success/10 border border-success/20 rounded-2xl flex items-center gap-2.5 text-xs text-success font-semibold">
                      <Sparkles size={14} className="flex-shrink-0 text-success" />
                      <span>{authSuccess}</span>
                    </div>
                  )}

                  <form onSubmit={handleAuthSubmit} className="space-y-4">
                    {authMode === "register" && (
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground pl-1">Full Name</label>
                        <div className="relative">
                          <UserIcon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                          <input
                            type="text"
                            required
                            placeholder="Alex Sterling"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover focus:ring-4 focus:ring-primary/5 transition-all"
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground pl-1">Email Coordinates</label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input
                          type="email"
                          required
                          placeholder="alex@aura-studio.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover focus:ring-4 focus:ring-primary/5 transition-all"
                        />
                      </div>
                    </div>

                    {authMode !== "forgot" && (
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center pl-1 pr-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Security Code</label>
                          {authMode === "login" && (
                            <button
                              type="button"
                              onClick={() => {
                                setAuthMode("forgot");
                                setAuthError("");
                                setAuthSuccess("");
                              }}
                              className="text-[10px] font-bold text-secondary hover:underline cursor-pointer"
                            >
                              Forgot Code?
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-10 pr-10 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover focus:ring-4 focus:ring-primary/5 transition-all"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer flex items-center justify-center"
                          >
                            {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        </div>
                      </div>
                    )}

                    {authMode === "register" && (
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground pl-1">Phone Number (Optional)</label>
                        <div className="relative">
                          <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                          <input
                            type="tel"
                            placeholder="+1 (555) 123-4567"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover focus:ring-4 focus:ring-primary/5 transition-all"
                          />
                        </div>
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full py-3 hover:scale-[1.01] active:scale-95 transition-transform mt-4 shadow-md font-extrabold cursor-pointer flex items-center justify-center gap-1.5"
                      isLoading={isLoading}
                    >
                      {authMode === "login" && <>Authenticate <ArrowRight size={14} /></>}
                      {authMode === "register" && <>Register Coordinates <ArrowRight size={14} /></>}
                      {authMode === "forgot" && <>Recover Settings <ArrowRight size={14} /></>}
                    </Button>
                  </form>

                  {/* Footers for toggling view state */}
                  <div className="text-xs text-muted-foreground border-t border-border/50 pt-5 mt-6 flex flex-wrap justify-center gap-1.5">
                    {authMode === "login" && (
                      <>
                        <span>New partner?</span>
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMode("register");
                            setAuthError("");
                            setAuthSuccess("");
                          }}
                          className="font-bold text-secondary hover:underline cursor-pointer"
                        >
                          Register Credentials
                        </button>
                      </>
                    )}
                    {authMode === "register" && (
                      <>
                        <span>Registered?</span>
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMode("login");
                            setAuthError("");
                            setAuthSuccess("");
                          }}
                          className="font-bold text-secondary hover:underline cursor-pointer"
                        >
                          Authenticate coordinates
                        </button>
                      </>
                    )}
                    {authMode === "forgot" && (
                      <>
                        <span>Credentials remembered?</span>
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMode("login");
                            setAuthError("");
                            setAuthSuccess("");
                          }}
                          className="font-bold text-secondary hover:underline cursor-pointer"
                        >
                          Sign In Instead
                        </button>
                      </>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
