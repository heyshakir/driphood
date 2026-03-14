"use client";

import { Button } from "@/components/ui/button";
import { ChevronRight, ShieldCheck, CreditCard, Truck } from "lucide-react";
import Image from "next/image";

import { motion } from "framer-motion";

export default function CheckoutPage() {
  return (
    <div className="pt-8 md:pt-12 pb-24">
      <div className="container">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-8 md:mb-16 text-center leading-none"
        >
          Checkout
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Checkout Form */}
          <div className="lg:col-span-7 space-y-12 order-2 lg:order-1">
            {/* Shipping Details */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center justify-between mb-8 border-b border-border pb-4">
                <h2 className="text-xl font-black uppercase tracking-tighter flex items-center">
                  <span className="w-8 h-8 rounded-full border border-primary flex items-center justify-center text-[10px] mr-4 font-black">1</span>
                  Shipping
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">First Name</label>
                  <input type="text" className="w-full bg-secondary border border-border px-4 py-5 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-bold transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Last Name</label>
                  <input type="text" className="w-full bg-secondary border border-border px-4 py-5 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-bold transition-colors" />
                </div>
                <div className="col-span-full space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Address</label>
                  <input type="text" className="w-full bg-secondary border border-border px-4 py-5 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-bold transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">City</label>
                  <input type="text" className="w-full bg-secondary border border-border px-4 py-5 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-bold transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Postcode</label>
                  <input type="text" className="w-full bg-secondary border border-border px-4 py-5 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-bold transition-colors" />
                </div>
              </div>
            </motion.section>

            {/* Payment Method */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-8 border-b border-border pb-4">
                <h2 className="text-xl font-black uppercase tracking-tighter flex items-center">
                  <span className="w-8 h-8 rounded-full border border-primary flex items-center justify-center text-[10px] mr-4 font-black">2</span>
                  Payment
                </h2>
              </div>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-6 border-2 border-primary bg-secondary ring-1 ring-primary/20">
                  <div className="flex items-center">
                    <CreditCard className="w-6 h-6 mr-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Credit / Debit Card</span>
                  </div>
                  <div className="w-4 h-4 rounded-full border-4 border-primary" />
                </button>
                <button className="w-full flex items-center justify-between p-6 border border-border hover:bg-secondary transition-colors group">
                  <div className="flex items-center">
                    <span className="text-blue-600 font-bold italic text-sm mr-4">PayPal</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-accent group-hover:text-foreground">Checkout with PayPal</span>
                  </div>
                  <div className="w-4 h-4 rounded-full border border-border" />
                </button>
              </div>
              
              <div className="mt-8 space-y-6 bg-secondary/50 p-6 md:p-8 border border-border">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Card Number</label>
                  <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full bg-background border border-border px-4 py-5 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-bold" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Expiry</label>
                    <input type="text" placeholder="MM/YY" className="w-full bg-background border border-border px-4 py-5 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">CVV</label>
                    <input type="text" placeholder="XXX" className="w-full bg-background border border-border px-4 py-5 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-bold" />
                  </div>
                </div>
              </div>
            </motion.section>

            <Button className="w-full h-20 text-xs font-black uppercase tracking-[0.3em] shadow-2xl">Complete Purchase</Button>
          </div>

          {/* Order Summary Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <div className="bg-secondary p-6 md:p-10 border border-border sticky top-32 shadow-xl">
              <h3 className="text-xl font-black uppercase tracking-tighter mb-8 font-sans">Summary</h3>
              
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-4 scrollbar-none">
                {[
                  { name: "Shadow Drip Hoodie", price: 89, size: "M", image: "/images/hoodie-black.jpg" },
                  { name: "Urban Phantom Tee", price: 45, size: "L", image: "/images/phantom-tee.jpg" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 border-b border-border/50 pb-6 last:border-0 last:pb-0">
                    <div className="relative w-16 h-20 bg-background overflow-hidden flex-shrink-0 border border-border">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[10px] font-black uppercase tracking-tighter truncate">{item.name}</h4>
                      <p className="text-[8px] text-accent font-bold uppercase tracking-widest">Size: {item.size}</p>
                    </div>
                    <span className="text-xs font-black font-sans">${item.price}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-8 border-t border-border mb-8">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-accent">Subtotal</span>
                  <span className="font-sans">$134</span>
                </div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-accent">Shipping</span>
                  <span className="font-sans">$15</span>
                </div>
                <div className="flex justify-between items-end pt-6 border-t border-border/50">
                  <span className="text-sm font-black uppercase tracking-tighter text-accent leading-none">Total</span>
                  <span className="text-4xl font-black font-sans leading-none">$149</span>
                </div>
              </div>

              <div className="space-y-4 pt-8 border-t border-border">
                <div className="flex items-center text-accent/60 group">
                  <ShieldCheck className="w-4 h-4 mr-3 group-hover:text-primary transition-colors" />
                  <p className="text-[8px] font-black uppercase tracking-widest group-hover:text-foreground transition-colors">Secure encrypted payment</p>
                </div>
                <div className="flex items-center text-accent/60 group">
                  <Truck className="w-4 h-4 mr-3 group-hover:text-primary transition-colors" />
                  <p className="text-[8px] font-black uppercase tracking-widest group-hover:text-foreground transition-colors">Includes global tracking</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
