"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import { motion, AnimatePresence } from "framer-motion";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
}

const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  image,
  category,
  isNew,
}: ProductCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group relative"
    >
      {/* Badge */}
      <AnimatePresence>
        {isNew && (
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-4 left-4 z-10 bg-primary text-background text-[10px] font-black px-2 py-1 uppercase tracking-widest"
          >
            New
          </motion.span>
        )}
      </AnimatePresence>

      {/* Wishlist Button */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur-sm p-2 hover:bg-primary hover:text-background transition-colors duration-300 border border-border"
      >
        <Heart className="w-4 h-4" />
      </motion.button>

      {/* Image Container */}
      <Link href={`/product/${id}`} className="block overflow-hidden bg-secondary aspect-[3/4] relative">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          className="w-full h-full"
        >
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-black/40 to-transparent">
          <Button variant="primary" className="w-full h-10 text-[10px] shadow-2xl" onClick={(e) => {
            e.preventDefault();
            // Add to cart logic
          }}>
            Quick Add To Cart
          </Button>
        </div>
      </Link>

      {/* Info */}
      <div className="mt-4 space-y-1">
        <div className="flex justify-between items-start">
          <p className="text-[10px] text-accent uppercase tracking-widest font-bold font-sans">{category}</p>
        </div>
        <Link href={`/product/${id}`} className="block">
          <h3 className="text-sm font-black uppercase tracking-tighter line-clamp-1 group-hover:text-accent transition-colors">
            {name}
          </h3>
        </Link>
        <div className="flex items-center space-x-2">
          <p className="text-sm font-bold font-sans">${price}</p>
          {originalPrice && (
            <p className="text-xs text-accent line-through tracking-tighter font-sans">${originalPrice}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
