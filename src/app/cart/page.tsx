"use client";

import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const cartItems = [
  {
    id: "1",
    name: "Shadow Drip Hoodie",
    price: 89,
    size: "M",
    color: "Black",
    image: "/images/hoodie-black.jpg",
    quantity: 1
  },
  {
    id: "2",
    name: "Urban Phantom Tee",
    price: 45,
    size: "L",
    color: "White",
    image: "/images/phantom-tee.jpg",
    quantity: 2
  }
];

import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const [items, setItems] = useState(cartItems);

  const updateQuantity = (id: string, delta: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <div className="pt-8 md:pt-12 pb-24">
      <div className="container">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 md:mb-12 leading-none"
        >
          Your Bag
        </motion.h1>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Items List */}
            <div className="lg:col-span-8">
              <div className="hidden md:grid grid-cols-12 gap-4 border-b border-border pb-6 text-[10px] font-black uppercase tracking-widest text-accent">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              <div className="divide-y divide-border">
                <AnimatePresence mode="popLayout">
                  {items.map((item, index) => (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.1 }}
                      className="grid grid-cols-12 gap-4 md:gap-8 items-center py-8"
                    >
                      {/* Product Info */}
                      <div className="col-span-12 md:col-span-6 flex items-center space-x-4 md:space-x-6">
                        <div className="relative w-20 h-28 md:w-24 md:h-32 bg-secondary overflow-hidden shrink-0 border border-border">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xs md:text-sm font-black uppercase tracking-tighter mb-1 truncate">{item.name}</h3>
                          <p className="text-[9px] md:text-[10px] text-accent font-bold uppercase tracking-widest leading-none">
                            {item.size} / {item.color}
                          </p>
                          <div className="mt-4 flex items-center md:hidden justify-between">
                            <div className="flex items-center border border-border bg-background">
                              <button 
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-2 hover:bg-secondary transition-colors"
                              ><Minus className="w-3 h-3" /></button>
                              <span className="px-3 text-[10px] font-bold">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-2 hover:bg-secondary transition-colors"
                              ><Plus className="w-3 h-3" /></button>
                            </div>
                            <span className="font-bold text-sm">${item.price * item.quantity}</span>
                          </div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="mt-4 md:mt-2 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-accent hover:text-primary flex items-center transition-colors group"
                          >
                            <Trash2 className="w-3 h-3 mr-2 group-hover:scale-110 transition-transform" />
                            Remove
                          </button>
                        </div>
                      </div>
                      
                      {/* Price (Desktop) */}
                      <div className="hidden md:block md:col-span-2 text-center font-bold text-sm">
                        ${item.price}
                      </div>
                      
                      {/* Quantity (Desktop) */}
                      <div className="hidden md:flex md:col-span-2 justify-center">
                        <div className="flex items-center border border-border bg-background">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-2 hover:bg-secondary transition-colors"
                          ><Minus className="w-3 h-3" /></button>
                          <span className="px-4 text-xs font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-2 hover:bg-secondary transition-colors"
                          ><Plus className="w-3 h-3" /></button>
                        </div>
                      </div>
                      
                      {/* Total (Desktop) */}
                      <div className="hidden md:block md:col-span-2 text-right font-black text-sm">
                        ${item.price * item.quantity}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Order Summary */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-4"
            >
              <div className="bg-secondary p-6 md:p-8 sticky top-32 border border-border shadow-xl">
                <h3 className="text-xl font-black uppercase tracking-tighter mb-8 border-b border-border pb-4 font-sans">Summary</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-accent">Subtotal</span>
                    <span className="font-sans">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-accent">Shipping</span>
                    <span className="font-sans">{shipping === 0 ? "FREE" : `$${shipping}`}</span>
                  </div>
                </div>
                
                <div className="border-t border-border pt-6 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-black uppercase tracking-tighter text-accent">Total</span>
                    <span className="text-4xl font-black font-sans leading-none">${total}</span>
                  </div>
                </div>
                
                <Link href="/checkout">
                  <Button className="w-full h-16 group relative overflow-hidden">
                    <span className="relative z-10 font-black">Checkout Now</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1 relative z-10" />
                  </Button>
                </Link>
                
                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] mb-4 text-accent/60">Secure Checkout</p>
                  <div className="flex flex-wrap gap-4 opacity-30 grayscale contrast-125">
                    <div className="w-10 h-6 bg-accent" />
                    <div className="w-10 h-6 bg-accent" />
                    <div className="w-10 h-6 bg-accent" />
                    <div className="w-10 h-6 bg-accent" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-32 text-center border border-dashed border-border flex flex-col items-center"
          >
            <div className="relative mb-8">
              <ShoppingBag className="w-20 h-20 text-accent opacity-10" />
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <ShoppingBag className="w-10 h-10 text-primary opacity-40" />
              </motion.div>
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Your Bag is Empty</h2>
            <p className="text-accent text-[10px] uppercase tracking-[0.2em] font-black mb-10 max-w-xs leading-loose">
              Looks like you haven't added any culture to your bag yet.
            </p>
            <Link href="/shop">
              <Button className="px-12">Start Shopping</Button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
