"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CreditCard,
  Lock,
  ArrowLeft,
  CheckCircle,
  Truck,
  Package,
  Calendar,
  DollarSign
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Breadcrumb, EmptyState } from "@/components/Common";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, placeOrder, currentUser } = useApp();

  const [isLoading, setIsLoading] = useState(false);
  const [successOrder, setSuccessOrder] = useState<any>(null);

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("United States");
  const [paymentMethod, setPaymentMethod] = useState("credit-card");

  // Card details
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  // Prepopulate with mock user Home address if available
  useEffect(() => {
    if (currentUser) {
      setFullName(currentUser.name);
      setEmail(currentUser.email);
      setPhone(currentUser.phone);
      const homeAddr = currentUser.addresses.find((a) => a.type === "Home");
      if (homeAddr) {
        setAddress(homeAddr.address);
        setCity(homeAddr.city);
        setPostalCode(homeAddr.postalCode);
        setCountry(homeAddr.country);
      }
    }
  }, [currentUser]);

  const cartSubtotal = cart.reduce(
    (sum, item) =>
      sum + item.product.price * (1 - item.product.discount / 100) * item.quantity,
    0
  );
  const shippingCharge = cartSubtotal > 150 ? 0 : 15;
  const finalTotal = cartSubtotal + shippingCharge;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !address || !city || !postalCode) {
      alert("Please fill in all required shipping fields.");
      return;
    }

    setIsLoading(true);

    // Simulate gateway delay
    setTimeout(() => {
      const shippingAddress = {
        fullName,
        email,
        phone,
        address,
        city,
        postalCode,
        country
      };

      const order = placeOrder(shippingAddress, paymentMethod);
      setSuccessOrder(order);
      setIsLoading(false);
    }, 2500);
  };

  if (cart.length === 0 && !successOrder) {
    return (
      <>
        <Navbar />
        <main className="flex-grow pt-24">
          <EmptyState
            icon={<Package size={48} className="text-muted-foreground" />}
            title="Checkout is Empty"
            description="Your shopping cart is currently empty. Add items to cart before proceeding."
            actionLabel="Return to Shop"
            actionHref="/shop"
          />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow py-24 bg-background transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-8 text-left">
          <Breadcrumb items={[{ label: "Checkout Process" }]} />

          {/* Success Overlay screen */}
          {successOrder ? (
            <div className="max-w-2xl mx-auto py-12 px-6 bg-card border border-border rounded-[40px] shadow-2xl text-center space-y-8 mt-6">
              <div className="w-16 h-16 rounded-full bg-success/10 text-success-custom flex items-center justify-center mx-auto animate-pulse">
                <CheckCircle size={32} />
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl font-black text-foreground tracking-tight">
                  Simulated Order Confirmed!
                </h1>
                <p className="text-sm font-light text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Thank you for your purchase. We have received your order details and generated your simulated tracking coordinates.
                </p>
              </div>

              {/* Order detail cards */}
              <div className="p-6 rounded-3xl bg-muted border border-border text-left space-y-4 max-w-md mx-auto text-xs">
                <div className="flex justify-between border-b border-border pb-2.5">
                  <span className="font-semibold text-muted-foreground">Order ID:</span>
                  <span className="font-bold text-foreground">{successOrder.id}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2.5">
                  <span className="font-semibold text-muted-foreground">Tracking Code:</span>
                  <span className="font-bold text-secondary tracking-widest">{successOrder.trackingCode}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2.5">
                  <span className="font-semibold text-muted-foreground">Total Valuation:</span>
                  <span className="font-black text-foreground">{formatPrice(successOrder.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-muted-foreground">Delivery Timeline:</span>
                  <span className="font-medium text-foreground flex items-center gap-1">
                    <Truck size={12} /> 2-4 Business Days
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href={`/track-order?code=${successOrder.trackingCode}`}>
                  <Button variant="primary" className="px-8 select-none">
                    Track Simulated Order Status
                  </Button>
                </Link>
                <Link href="/shop">
                  <Button variant="outline" className="px-8 select-none">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-6">
              {/* Shipping & Payment Form Column (Lg: 8 columns) */}
              <form onSubmit={handleSubmit} className="lg:col-span-8 flex flex-col gap-8">
                {/* Section 1: Address Details */}
                <div className="bg-card border border-border rounded-[32px] p-6 md:p-8 shadow-sm space-y-6">
                  <h3 className="text-lg font-bold text-foreground border-b border-border/50 pb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center dark:bg-white dark:text-primary">1</span>
                    Shipping Coordinates
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Phone Coordinate</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Street Address</label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">City</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Postal Code</label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                      />
                    </div>
                    <div className="col-span-2 md:col-span-1 flex flex-col gap-1.5 text-left">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Country</label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover cursor-pointer"
                      >
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="Germany">Germany</option>
                        <option value="Japan">Japan</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 2: Payment Options */}
                <div className="bg-card border border-border rounded-[32px] p-6 md:p-8 shadow-sm space-y-6">
                  <h3 className="text-lg font-bold text-foreground border-b border-border/50 pb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center dark:bg-white dark:text-primary">2</span>
                    Payment Configuration
                  </h3>

                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "credit-card", label: "Credit Card" },
                      { id: "paypal", label: "PayPal" },
                      { id: "emi", label: "EMI Option" }
                    ].map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`py-3 px-4 rounded-2xl border text-xs font-bold tracking-wide transition-all cursor-pointer ${
                          paymentMethod === method.id
                            ? "border-secondary bg-secondary/10 text-secondary"
                            : "border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === "credit-card" && (
                    <div className="space-y-4 pt-2">
                      <div className="flex flex-col gap-1.5 text-left">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Card Number</label>
                        <input
                          type="text"
                          required
                          placeholder="4111 2222 3333 4444"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5 text-left">
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Expiry Date</label>
                          <input
                            type="text"
                            required
                            placeholder="MM / YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5 text-left">
                          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">CVC Code</label>
                          <input
                            type="text"
                            required
                            placeholder="123"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="px-4 py-2.5 border border-border rounded-full bg-background text-sm outline-none text-foreground focus:border-border-hover"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "paypal" && (
                    <p className="text-xs text-muted-foreground bg-muted p-4 rounded-2xl border border-border">
                      Simulated Integration. You will be redirected to PayPal sandbox account upon clicking place order.
                    </p>
                  )}

                  {paymentMethod === "emi" && (
                    <p className="text-xs text-muted-foreground bg-muted p-4 rounded-2xl border border-border">
                      EMI terms: 3 months at 0% APR of <span className="font-bold text-foreground">{formatPrice(finalTotal / 3)}/mo</span> or 6 months at 4.9% APR.
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-center">
                  <Link href="/cart" className="text-xs font-bold text-muted-foreground hover:text-foreground flex items-center gap-1">
                    <ArrowLeft size={14} /> Back to Cart
                  </Link>

                  <Button type="submit" variant="primary" size="lg" isLoading={isLoading} className="px-10">
                    Place Simulated Order
                  </Button>
                </div>
              </form>

              {/* Order checkout summary column (Lg: 4 columns) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="bg-card border border-border rounded-[32px] p-6 shadow-sm flex flex-col gap-5 text-left">
                  <h4 className="font-bold text-base text-foreground border-b border-border/50 pb-2">
                    Review Order
                  </h4>

                  <div className="max-h-48 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
                    {cart.map((item) => (
                      <div key={`${item.product.id}-${item.selectedColor || ""}`} className="flex items-center gap-3">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-11 h-11 object-cover rounded-xl bg-slate-50 border border-border"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs font-bold truncate text-foreground">{item.product.name}</h5>
                          <p className="text-[10px] text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-xs font-bold text-foreground">
                          {formatPrice(
                            item.product.price * (1 - item.product.discount / 100) * item.quantity
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border/50 pt-4 space-y-2 text-xs text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-foreground">{formatPrice(cartSubtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping Charge</span>
                      <span className="font-semibold text-foreground">
                        {shippingCharge === 0 ? "Complimentary" : formatPrice(shippingCharge)}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-border/60 pt-4 flex justify-between items-baseline">
                    <span className="font-bold text-sm text-foreground">Total Valuation</span>
                    <span className="text-xl font-black text-foreground">{formatPrice(finalTotal)}</span>
                  </div>

                  <div className="mt-2 text-[10px] text-muted-foreground border-t border-border/40 pt-4 flex items-center gap-1.5">
                    <Lock size={12} className="text-success-custom" />
                    <span>Transactions are fully simulated. No real cards will be charged.</span>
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
