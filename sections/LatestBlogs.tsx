"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, User } from "lucide-react";
import { blogs } from "@/data/mockData";
import { SectionTitle } from "@/components/Common";

export default function LatestBlogs() {
  return (
    <section className="py-20 bg-background transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionTitle
          badge="AURA Journal"
          title="Latest Design & Tech Insights"
          subtitle="Keep pace with advancements in engineering, acoustics, and mobile architectures."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col h-full rounded-[32px] border border-border bg-card overflow-hidden hover:shadow-xl transition-all duration-300 text-left"
            >
              {/* Blog Image */}
              <Link href={`/blogs`} className="relative aspect-video overflow-hidden bg-muted block">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {blog.category}
                </span>
              </Link>

              {/* Blog Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Meta details */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3 font-medium">
                  <div className="flex items-center gap-1">
                    <Calendar size={13} />
                    <span>{blog.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={13} />
                    <span>{blog.author}</span>
                  </div>
                </div>

                {/* Title */}
                <Link href={`/blogs`} className="font-bold text-lg leading-tight text-foreground hover:text-secondary transition-colors line-clamp-2">
                  {blog.title}
                </Link>

                {/* Excerpt */}
                <p className="text-sm font-light text-muted-foreground mt-3 line-clamp-3 leading-relaxed">
                  {blog.excerpt}
                </p>

                {/* Read More button */}
                <div className="mt-auto pt-6 border-t border-border/50 flex items-center">
                  <Link href={`/blogs`} className="text-xs font-bold text-secondary hover:text-primary transition-colors flex items-center gap-1.5 uppercase tracking-wider group-hover:gap-2.5 duration-200">
                    Read Journal Article <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
