"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, User, ArrowLeft, Clock, ArrowRight, X } from "lucide-react";
import { blogs } from "@/data/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Breadcrumb } from "@/components/Common";

export default function BlogsPage() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  const selectedBlog = blogs.find((b) => b.id === selectedBlogId);

  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Aura Journal" }]} />

          <AnimatePresence mode="wait">
            {!selectedBlog ? (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-10"
              >
                <div className="border-b border-border pb-6 mt-4">
                  <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                    AURA Tech Journal
                  </h1>
                  <p className="text-sm font-light text-muted-foreground mt-1 max-w-xl">
                    Articles written by acoustic engineers and hardware specialists covering displays, chips, and layouts.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {blogs.map((blog) => (
                    <div
                      key={blog.id}
                      className="group flex flex-col h-full rounded-3xl border border-border bg-card overflow-hidden hover:shadow-xl transition-all duration-300"
                    >
                      <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-900 block">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider dark:bg-white dark:text-primary">
                          {blog.category}
                        </span>
                      </div>

                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3 font-medium">
                          <span className="flex items-center gap-1"><Calendar size={13} /> {blog.date}</span>
                          <span className="flex items-center gap-1"><Clock size={13} /> {blog.readTime}</span>
                        </div>

                        <h3 className="font-extrabold text-lg leading-snug text-foreground hover:text-secondary transition-colors line-clamp-2">
                          {blog.title}
                        </h3>

                        <p className="text-sm font-light text-muted-foreground mt-3 line-clamp-3 leading-relaxed">
                          {blog.excerpt}
                        </p>

                        <div className="mt-auto pt-6 border-t border-border/50">
                          <button
                            onClick={() => setSelectedBlogId(blog.id)}
                            className="text-xs font-bold text-secondary hover:text-primary transition-all flex items-center gap-1.5 uppercase tracking-wider cursor-pointer"
                          >
                            Read Full Journal <ArrowRight size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="max-w-3xl mx-auto space-y-8 mt-6"
              >
                {/* Back to list button */}
                <button
                  onClick={() => setSelectedBlogId(null)}
                  className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-all cursor-pointer uppercase tracking-wider"
                >
                  <ArrowLeft size={14} /> Back to journal list
                </button>

                {/* Cover Image */}
                <div className="aspect-video bg-muted border border-border rounded-[32px] overflow-hidden shadow-md">
                  <img
                    src={selectedBlog.image}
                    alt={selectedBlog.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <span className="px-3 py-1 text-[10px] font-bold text-secondary bg-secondary/10 rounded-full uppercase tracking-wider w-max block">
                    {selectedBlog.category}
                  </span>

                  <h1 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
                    {selectedBlog.title}
                  </h1>

                  <div className="flex items-center gap-5 text-xs text-muted-foreground border-y border-border/60 py-4 font-semibold">
                    <span className="flex items-center gap-1.5"><Calendar size={14} /> Published: {selectedBlog.date}</span>
                    <span className="flex items-center gap-1.5"><Clock size={14} /> Reading Speed: {selectedBlog.readTime}</span>
                    <span className="flex items-center gap-1.5"><User size={14} /> By {selectedBlog.author}</span>
                  </div>
                </div>

                {/* Article body */}
                <div className="text-sm font-light text-muted-foreground leading-relaxed space-y-6 pt-2">
                  <p className="text-base text-foreground font-medium leading-relaxed">{selectedBlog.excerpt}</p>
                  <p className="leading-relaxed">{selectedBlog.content}</p>
                  <p className="leading-relaxed">
                    As consumer expectations change, layout architectures will adapt. By combining physical materials like titanium matrices and display elements such as tandem OLED pixels, hardware manufacturers push parameters further. The transition toward local, private AI models (like on-device NPU cores) represents a massive design paradigm that strips latency and enhances daily workflows.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </>
  );
}
