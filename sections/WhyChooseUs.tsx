"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Truck,
  CheckCircle,
  RotateCcw,
  ShieldCheck,
  Headset,
  CreditCard
} from "lucide-react";
import { SectionTitle } from "@/components/Common";

const features = [
  {
    icon: Truck,
    title: "Complimentary Express Delivery",
    description: "Complimentary express courier service on all orders over $150. Tracked in real-time."
  },
  {
    icon: CheckCircle,
    title: "Certified Genuine Products",
    description: "All devices are sealed and source directly from authorized manufacturer channels."
  },
  {
    icon: RotateCcw,
    title: "Premium Returns Policy",
    description: "Not absolutely thrilled? Enjoy an effortless, prepaid 30-day return policy."
  },
  {
    icon: ShieldCheck,
    title: "Comprehensive Warranty",
    description: "A minimum of 1-year full manufacturer warranty is bundled on all purchases."
  },
  {
    icon: Headset,
    title: "24/7 Concierge Support",
    description: "Our dedicated technology specialists are ready to support your setup at any hour."
  },
  {
    icon: CreditCard,
    title: "Fully Encrypted Checkout",
    description: "Your financial details are securely processed via industry-standard SSL 256-bit encryption."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-background transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionTitle
          badge="Brand Values"
          title="The AURA Difference"
          subtitle="Discover why elite buyers trust us with their electronic acquisitions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group p-8 rounded-[32px] border border-border bg-card hover:bg-muted hover:border-border-hover hover:shadow-xl transition-all duration-300 flex flex-col text-left"
              >
                {/* Icon Container with subtle glow */}
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon size={22} />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-sm font-light text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
