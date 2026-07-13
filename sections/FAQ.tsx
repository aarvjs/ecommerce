"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqs } from "@/data/mockData";
import { SectionTitle } from "@/components/Common";
import { cn } from "@/lib/utils";

interface FAQItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className={cn(
      "border border-border bg-card rounded-2xl overflow-hidden transition-all duration-300",
      isOpen && "border-border-hover shadow-md shadow-slate-50 dark:shadow-none"
    )}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left font-bold text-sm md:text-base text-foreground cursor-pointer hover:bg-muted transition-colors duration-200"
      >
        <span className="flex items-start gap-3">
          <HelpCircle size={18} className="text-secondary flex-shrink-0 mt-0.5" />
          {question}
        </span>
        <ChevronDown size={18} className={cn("text-muted-foreground transition-transform duration-300 flex-shrink-0", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="p-5 md:p-6 pt-0 border-t border-border/50 text-sm font-light text-muted-foreground leading-relaxed text-left">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 bg-background transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <SectionTitle
          badge="Concierge Support"
          title="Frequently Answered Inquiries"
          subtitle="Quick answers regarding orders, returns, secure payments, and premium warranties."
        />

        <div className="flex flex-col gap-4">
          {faqs.map((faq) => (
            <FAQItem
              key={faq.id}
              id={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openId === faq.id}
              onToggle={() => handleToggle(faq.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
