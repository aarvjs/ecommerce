"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatItemProps {
  label: string;
  target: number;
  suffix?: string;
  prefix?: string;
}

function StatCounter({ label, target, suffix = "", prefix = "" }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    const duration = 2000; // 2 seconds
    const increment = end / (duration / 16); // ~60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 text-center">
      <span className="text-4xl md:text-5xl font-black tracking-tight text-primary dark:text-white mb-2">
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </span>
      <span className="text-xs uppercase font-bold tracking-widest text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-16 bg-background border-y border-border transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-border-border">
          <StatCounter label="Happy Customers" target={142} suffix="K+" />
          <StatCounter label="Premium Products" target={60} suffix="+" />
          <StatCounter label="Simulated Orders Placed" target={89} suffix="K+" />
          <StatCounter label="Countries Supported" target={24} />
        </div>
      </div>
    </section>
  );
}
