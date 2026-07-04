"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Sparkles, Star, Users, Award, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SectionTitle, Breadcrumb } from "@/components/Common";

const milestones = [
  { year: "2022", title: "AURA Conceived", desc: "Formed in Cupertino by a collective of designers wanting to strip away e-commerce clutter." },
  { year: "2023", title: "Luxury Retail Expansion", desc: "Launched our boutique digital experience matching premium acoustic setups." },
  { year: "2024", title: "Global Fulfillment Network", desc: "Expanded shipping to over 24 countries with standard concierge guarantees." },
  { year: "2026", title: "The Next Horizon", desc: "Integrating advanced AI coordination directly into customer setups." }
];

const team = [
  { name: "Julian Vance", role: "Co-Founder & Chief Designer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" },
  { name: "Sofia Sterling", role: "Principal Acoustician", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200" },
  { name: "Kenji Sato", role: "VP of Product Engineering", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200" }
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Our Story" }]} />

          {/* Hero Banner Area */}
          <div className="relative rounded-[40px] overflow-hidden bg-slate-900 border border-white/10 text-white p-8 md:p-16 mt-6 mb-16 shadow-2xl flex flex-col justify-center min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950 to-[#030712] z-0" />
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-accent bg-accent/20 rounded-full uppercase tracking-wider mb-4">
                <Sparkles size={12} /> The Luxury Ethos
              </span>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                Our Mission is Precision Engineering.
              </h1>
              <p className="text-slate-300 font-light mt-3 leading-relaxed text-sm md:text-base">
                We believe premium electronics deserve a premium shopping environment. No cheap layouts, no compromise on aesthetics.
              </p>
            </div>
          </div>

          {/* Story columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                Company Legacy
              </h2>
              <p className="text-sm font-light text-muted-foreground leading-relaxed">
                AURA was built on the foundation that consumer electronics are not merely appliances, but works of industrial craftsmanship. Our curated inventory represents models from manufacturers who dedicate years to refining acoustics, chip thermals, and titanium chassis.
              </p>
              <p className="text-sm font-light text-muted-foreground leading-relaxed">
                We bridge the gap between hard physical engineering and boutique luxury service. Every model in our selection undergoes inspection by our tech specialists before being categorized.
              </p>
            </div>
            <div className="aspect-video bg-muted border border-border rounded-3xl overflow-hidden relative shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800"
                alt="Engineering Lab"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Achievements grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: Award, title: "Design Excellence Award", desc: "Recognized for interface layout aesthetics." },
              { icon: Shield, title: "Concierge Protection", desc: "Every order carries a minimum 2-year warranty package." },
              { icon: TrendingUp, title: "Sustainable Growth", desc: "Direct sourcing partnership reduces carbon shipment miles by 30%." }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-6 border border-border bg-card rounded-3xl text-left space-y-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <h4 className="font-bold text-base text-foreground">{item.title}</h4>
                  <p className="text-xs font-light text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Timeline Milestones */}
          <div className="mb-20">
            <SectionTitle badge="Milestones" title="Company Journey" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative mt-8">
              {milestones.map((ms, idx) => (
                <div key={idx} className="flex flex-col gap-3 relative text-left">
                  <span className="text-3xl font-black text-secondary">{ms.year}</span>
                  <h4 className="font-bold text-sm text-foreground">{ms.title}</h4>
                  <p className="text-xs font-light text-muted-foreground leading-relaxed">{ms.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team Section */}
          <div className="mb-10">
            <SectionTitle badge="Leadership" title="Metaphysical Architects" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((t, idx) => (
                <div key={idx} className="group p-4 bg-card border border-border rounded-3xl flex flex-col items-center text-center space-y-4 hover:shadow-lg transition-all duration-300">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-24 h-24 rounded-full object-cover border border-border"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-foreground">{t.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
