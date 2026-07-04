"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, Eye, EyeOff } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/Common";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoading(true);
      // Simulate auth delay
      setTimeout(() => {
        setIsLoading(false);
        router.push("/my-account");
      }, 1500);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-28 bg-background transition-colors duration-300">
        <div className="w-full max-w-md px-6 mx-auto">
          <div className="glassmorphism border border-border rounded-[40px] p-8 shadow-xl text-center space-y-6">
            <div className="space-y-2">
              <span className="w-12 h-12 rounded-full bg-primary text-white font-black text-xl tracking-tighter flex items-center justify-center mx-auto dark:bg-white dark:text-primary">
                A
              </span>
              <h1 className="text-2xl font-extrabold text-foreground tracking-tight">
                Welcome to AURA
              </h1>
              <p className="text-xs font-light text-muted-foreground">
                Authenticate your coordinates to access your dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground pl-1">Email Coordinates</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center pl-1 pr-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Security Code</label>
                  <a href="#" className="text-[10px] font-bold text-secondary hover:underline">Forgot?</a>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <Button type="submit" variant="primary" className="w-full py-3 hover:scale-[1.02] transition-transform" isLoading={isLoading}>
                Authenticate <ArrowRight size={14} />
              </Button>
            </form>

            <div className="text-xs text-muted-foreground border-t border-border/50 pt-4 flex justify-center gap-1.5">
              <span>New partner?</span>
              <Link href="/register" className="font-bold text-secondary hover:underline">
                Create Credentials
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
