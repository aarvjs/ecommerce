"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  HelpCircle
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Breadcrumb } from "@/components/Common";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Setup Guidance");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Contact Us" }]} />

          <h1 className="text-3xl md:text-4xl font-extrabold mt-4 text-foreground tracking-tight">
            Connect With Our Concierge
          </h1>
          <p className="text-sm font-light text-muted-foreground mt-1 max-w-lg">
            Have inquiries regarding technical specifications, product bundles, or simulated orders? Contact our experts.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
            {/* Form Column (Lg: 7 columns) */}
            <div className="lg:col-span-7 bg-card border border-border p-6 md:p-8 rounded-[32px] shadow-sm">
              <h3 className="text-lg font-bold text-foreground border-b border-border/50 pb-3 mb-6">
                Transmit a Message
              </h3>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Your Name</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Subject</label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground cursor-pointer"
                      >
                        <option value="Setup Guidance">Aesthetic Setup Guidance</option>
                        <option value="Product Spec">Detailed Specifications Question</option>
                        <option value="Order Status">Simulated Order Coordinates</option>
                        <option value="Returns Help">Return / Exchange Request</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Your Message</label>
                      <textarea
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Enter message details here..."
                        className="px-4 py-3 border border-border rounded-[20px] bg-background text-sm outline-none text-foreground resize-none"
                      />
                    </div>

                    <Button type="submit" variant="primary" className="px-8 cursor-pointer select-none">
                      <Send size={13} /> Transmit Message
                    </Button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-div"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center text-success-custom space-y-3"
                  >
                    <CheckCircle size={32} className="mx-auto" />
                    <h4 className="font-bold text-base text-foreground">Message Transmitted!</h4>
                    <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                      Thank you. A concierge coordinator will respond to your coordinates within 24 hours.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Info details column (Lg: 5 columns) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Coordinates Info */}
              <div className="bg-card border border-border p-6 rounded-[32px] shadow-sm text-left space-y-6">
                <h3 className="text-base font-bold text-foreground border-b border-border/50 pb-2">
                  Headquarters Coordinates
                </h3>

                <div className="space-y-4 text-sm text-muted-foreground">
                  <div className="flex gap-3">
                    <MapPin size={18} className="text-secondary flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Address Coordinate</p>
                      <p className="font-light text-xs mt-0.5">1 Infinite Loop, Cupertino, CA 95014</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Phone size={18} className="text-secondary flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Phone coordinate</p>
                      <p className="font-light text-xs mt-0.5">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Mail size={18} className="text-secondary flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Electronic Mail</p>
                      <p className="font-light text-xs mt-0.5">concierge@aura-electronics.com</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock size={18} className="text-secondary flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Operational Hours</p>
                      <p className="font-light text-xs mt-0.5">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-card border border-border rounded-[32px] overflow-hidden aspect-video relative flex items-center justify-center shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600"
                  alt="Map Placeholder"
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.7] dark:brightness-[0.4]"
                />
                <div className="relative z-10 text-white font-bold text-xs uppercase tracking-widest bg-black/50 px-4 py-2 rounded-full border border-white/20">
                  Cupertino Map Coordinate
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
