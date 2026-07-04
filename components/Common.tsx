"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, StarHalf, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// ================= PREMIUM BUTTON =================
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  isLoading,
  ...props
}: ButtonProps) {
  const baseStyles =
    "relative inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden active:scale-95 cursor-pointer";
  
  const variants = {
    primary:
      "bg-primary text-primary-foreground hover:bg-opacity-95 shadow-[0_4px_14px_rgba(37,99,235,0.15)] focus:ring-primary",
    secondary:
      "bg-card text-foreground border border-border hover:bg-muted shadow-sm focus:ring-primary",
    accent:
      "bg-secondary text-secondary-foreground hover:bg-opacity-90 shadow-[0_4px_14px_rgba(14,165,233,0.15)] focus:ring-secondary",
    outline:
      "bg-transparent text-foreground border border-border hover:bg-muted focus:ring-border",
    ghost:
      "bg-transparent text-foreground hover:bg-muted hover:text-foreground focus:ring-transparent"
  };

  const sizes = {
    sm: "px-4 py-1.5 text-xs tracking-wider uppercase",
    md: "px-6 py-2.5 text-sm tracking-wide",
    lg: "px-8 py-3.5 text-base tracking-wide"
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      ) : null}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}

// ================= SECTION TITLE =================
interface SectionTitleProps {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: "left" | "center";
}

export function SectionTitle({
  title,
  subtitle,
  badge,
  align = "center"
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16 flex flex-col gap-3",
        align === "center" ? "items-center text-center mx-auto max-w-2xl" : "items-start text-left"
      )}
    >
      {badge && (
        <span className="px-4 py-1 text-xs font-semibold tracking-widest text-primary bg-primary/10 rounded-full glow-blue">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base md:text-lg text-muted-foreground font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ================= RATING STARS =================
interface RatingProps {
  rating: number;
  count?: number;
  size?: number;
}

export function Rating({ rating, count, size = 16 }: RatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center text-amber-400">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} size={size} fill="currentColor" />
        ))}
        {hasHalfStar && <StarHalf size={size} fill="currentColor" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} size={size} className="text-slate-200 dark:text-slate-700" />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-muted-foreground ml-1.5 font-medium">
          ({count} reviews)
        </span>
      )}
    </div>
  );
}

// ================= BREADCRUMB =================
interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex py-4 text-xs font-medium text-muted-foreground tracking-wide uppercase">
      <ol className="inline-flex items-center space-x-1 md:space-x-2">
        <li className="inline-flex items-center">
          <Link href="/" className="hover:text-foreground transition-colors duration-200">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center">
            <span className="mx-1 md:mx-2 text-slate-400">/</span>
            {item.href ? (
              <Link href={item.href} className="hover:text-foreground transition-colors duration-200">
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground font-semibold">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// ================= PAGINATION =================
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2.5 rounded-full border border-border hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 text-foreground cursor-pointer"
      >
        <ArrowLeft size={16} />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            "w-10 h-10 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer",
            currentPage === page
              ? "bg-primary text-primary-foreground shadow-md"
              : "border border-border hover:bg-muted text-foreground"
          )}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2.5 rounded-full border border-border hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 text-foreground cursor-pointer"
      >
        <ArrowRight size={16} />
      </button>
    </div>
  );
}

// ================= LOADER =================
export function Loader({ fullPage = false }: { fullPage?: boolean }) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-3">
      <Loader2 className="w-8 h-8 animate-spin text-primary" />
      <span className="text-sm font-medium text-muted-foreground tracking-wider uppercase">
        Loading Excellence...
      </span>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md">
        {content}
      </div>
    );
  }

  return <div className="py-20 flex justify-center w-full">{content}</div>;
}

// ================= EMPTY STATE =================
interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  actionHref
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4 glass-card rounded-3xl max-w-lg mx-auto">
      {icon && <div className="text-muted-foreground mb-6 p-4 bg-muted rounded-full">{icon}</div>}
      <h3 className="text-xl font-bold mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground mb-8 text-sm leading-relaxed max-w-sm">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref}>
          <Button variant="primary">{actionLabel}</Button>
        </Link>
      )}
    </div>
  );
}
