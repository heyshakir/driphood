"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { Heart, ShoppingBag, ChevronRight, Star, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/ui/product-card";

const products = [
  {
    id: "1",
    name: "Shadow Drip Hoodie",
    price: 89,
    originalPrice: 120,
    category: "Outerwear",
    image: "/images/hoodie-black.jpg",
    description: "The Shadow Drip Hoodie is a statement of urban utility. Crafted from 450GSM heavyweight French Terry, it features a relaxed silhouette with drop shoulders and a double-layered hood. The minimalist aesthetic is complemented by high-density screen-printed details.",
    features: [
      "Heavyweight 450GSM French Terry",
      "Relaxed, oversized fit",
      "Double-layered hood",
      "Ribbed cuffs and hem",
      "Hidden side pockets"
    ],
    gallery: [
      "/images/hoodie-black.jpg",
      "/images/hero.jpg",
      "/images/signature-basics.jpg",
    ]
  },
  {
    id: "5",
    name: "Nightfall Oversized Hoodie",
    price: 99,
    originalPrice: 135,
    category: "Outerwear",
    image: "/images/nightfall-hoodie.jpg",
    description: "The Nightfall Oversized Hoodie redefines comfort with its plush lining and structured exterior. Contrast piping adds a technical edge to this streetwear staple. Perfect for layered looks or as a standalone piece.",
    features: [
      "Ultra-soft brushed interior",
      "Contrast piping details",
      "Kangaroo front pocket",
      "Adjustable drawstring hood"
    ],
    gallery: [
      "/images/nightfall-hoodie.jpg",
      "/images/urban-nomad.jpg",
    ]
  }
];

const sizes = ["S", "M", "L", "XL"];
const colors = [
  { name: "Black", class: "bg-black" },
  { name: "Charcoal", class: "bg-zinc-800" },
  { name: "Cream", class: "bg-orange-50" }
];

import { motion } from "framer-motion";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  
  const [selectedSize, setSelectedSize] = useState("M");
  const [activeImage, setActiveImage] = useState(product.gallery[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="pt-4 md:pt-8 pb-24">
      <div className="container">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-accent mb-8 md:mb-12 overflow-x-auto whitespace-nowrap pb-2 scrollbar-none">
          <a href="/" className="hover:text-foreground shrink-0">Home</a>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <a href="/shop" className="hover:text-foreground shrink-0">Shop</a>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-foreground shrink-0">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4 md:sticky md:top-32 h-fit">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-[3/4] bg-secondary overflow-hidden group cursor-zoom-in"
            >
              <Image
                src={activeImage}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            
            {/* Thumbnail Selection - Scrollable on mobile */}
            <div className="flex lg:grid lg:grid-cols-3 gap-4 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none snap-x">
              {product.gallery.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImage(img)}
                  className={cn(
                    "relative aspect-square flex-shrink-0 w-24 lg:w-full bg-secondary overflow-hidden border-2 transition-all snap-start",
                    activeImage === img ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <Image src={img} alt={`${product.name} ${i}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-8 md:space-y-10">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-4">{product.category}</p>
              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-[0.9]">
                {product.name}
              </h1>
              <div className="flex items-center space-x-6">
                <span className="text-3xl font-black font-sans">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-accent line-through tracking-tighter font-black font-sans">${product.originalPrice}</span>
                )}
              </div>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xs md:text-sm text-accent uppercase tracking-widest font-bold font-sans leading-relaxed border-l-2 border-border pl-6"
            >
              {product.description}
            </motion.p>

            {/* Size selection */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-[10px] font-black uppercase tracking-widest">Select Size</h3>
                <button className="text-[10px] uppercase font-black underline underline-offset-4 text-accent hover:text-primary transition-colors">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "py-4 border text-[10px] font-black transition-all",
                      selectedSize === size ? "border-primary bg-primary text-background" : "border-border hover:border-primary active:bg-secondary"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Add to Cart - Sticky on mobile? Let's just stack it well */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <div className="flex items-center border border-border h-16 sm:h-auto">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-6 h-full hover:bg-secondary transition-colors"
                >-</button>
                <span className="px-6 font-black text-xs">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-6 h-full hover:bg-secondary transition-colors"
                >+</button>
              </div>
              <Button size="lg" className="flex-1 h-16 sm:h-auto group">
                <ShoppingBag className="w-5 h-5 mr-3 transition-transform group-hover:-translate-y-1" />
                Add To Bag
              </Button>
              <button className="h-16 w-16 flex items-center justify-center border border-border hover:bg-secondary transition-colors group">
                <Heart className="w-5 h-5 transition-colors group-hover:fill-primary group-hover:text-primary" />
              </button>
            </motion.div>

            {/* Features/Details */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="space-y-4 pt-10 border-t border-border"
            >
              <div className="grid grid-cols-3 gap-4 md:gap-8">
                <div className="flex flex-col items-center text-center space-y-2 group">
                  <div className="p-3 border border-border group-hover:border-primary transition-colors">
                    <Truck className="w-5 h-5 text-accent group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-[7px] md:text-[8px] font-black uppercase tracking-widest">Free Shipping</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-2 group">
                  <div className="p-3 border border-border group-hover:border-primary transition-colors">
                    <ShieldCheck className="w-5 h-5 text-accent group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-[7px] md:text-[8px] font-black uppercase tracking-widest">2 Year Warranty</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-2 group">
                  <div className="p-3 border border-border group-hover:border-primary transition-colors">
                    <RotateCcw className="w-5 h-5 text-accent group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-[7px] md:text-[8px] font-black uppercase tracking-widest">30 Day Returns</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-32">
          <h2 className="text-3xl font-black uppercase tracking-tighter mb-12">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map(p => (
              <ProductCard 
                key={p.id}
                id={p.id}
                name={p.name}
                price={p.price}
                image={p.image}
                category={p.category}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
