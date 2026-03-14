"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ui/product-card";
import { ChevronDown, SlidersHorizontal, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "1",
    name: "Shadow Drip Hoodie",
    price: 89,
    originalPrice: 120,
    category: "Outerwear",
    image: "/images/hoodie-black.jpg",
    isNew: true,
  },
  {
    id: "2",
    name: "Urban Phantom Tee",
    price: 45,
    category: "Tops",
    image: "/images/phantom-tee.jpg",
    isNew: true,
  },
  {
    id: "3",
    name: "Neon Rebellion Hoodie",
    price: 95,
    category: "Outerwear",
    image: "/images/rebellion-hoodie.jpg",
    isNew: true,
  },
  {
    id: "4",
    name: "Signature Basic Crew",
    price: 65,
    category: "Tops",
    image: "/images/signature-basics.jpg",
    isNew: false,
  },
  {
    id: "5",
    name: "Nightfall Oversized Hoodie",
    price: 99,
    originalPrice: 135,
    category: "Outerwear",
    image: "/images/nightfall-hoodie.jpg",
    isNew: false,
  },
  {
    id: "6",
    name: "Spring Tech Jacket",
    price: 155,
    category: "Outerwear",
    image: "/images/spring-tech.jpg",
    isNew: true,
  },
  {
    id: "7",
    name: "Urban Nomad Crew",
    price: 75,
    category: "Tops",
    image: "/images/urban-nomad.jpg",
    isNew: false,
  },
  {
    id: "8",
    name: "Core Napping Hoodie",
    price: 85,
    category: "Outerwear",
    image: "/images/hoodie-black.jpg",
    isNew: false,
  }
];

const categories = ["All", "Outerwear", "Tops", "Accessories", "Shoes"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const colors = ["Black", "White", "Grey", "Beige", "Navy"];

import { motion, AnimatePresence } from "framer-motion";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Featured");
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const filteredProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = !searchQuery || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesSize = selectedSizes.length === 0 || true;
      const matchesColor = selectedColors.length === 0 || true;
      
      return matchesCategory && matchesSearch && matchesSize && matchesColor;
    });

    if (sortBy === "Price: Low-High") result.sort((a, b) => a.price - b.price);
    if (sortBy === "Price: High-Low") result.sort((a, b) => b.price - a.price);
    if (sortBy === "Newest") result.sort((a, b) => (a.isNew ? -1 : 1));

    return result;
  }, [activeCategory, searchQuery, selectedSizes, selectedColors, sortBy]);

  const sortOptions = ["Featured", "Newest", "Price: Low-High", "Price: High-Low"];

  return (
    <div className="pt-8 pb-24">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-[12vw] md:text-7xl font-black uppercase tracking-tighter mb-4 leading-none">
              Shop All
            </h1>
            <p className="text-accent text-[10px] md:text-sm uppercase tracking-[0.2em] font-bold font-sans">
              Explore our full collection of street-ready gear.
            </p>
          </motion.div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center justify-center space-x-2 border border-border px-6 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-secondary transition-colors w-full md:w-auto"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters {(selectedSizes.length + selectedColors.length) > 0 && `(${(selectedSizes.length + selectedColors.length)})`}</span>
            </button>
            <div className="relative group w-full md:w-auto">
              <button 
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex items-center justify-between space-x-2 border border-border px-6 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-secondary transition-colors w-full md:w-auto"
              >
                <span>Sort By: {sortBy}</span>
                <ChevronDown className={cn("w-4 h-4 transition-transform", isSortOpen && "rotate-180")} />
              </button>
              
              <AnimatePresence>
                {isSortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-background border border-border z-50 p-2 shadow-2xl"
                  >
                    {sortOptions.map(option => (
                      <button
                        key={option}
                        onClick={() => {
                          setSortBy(option);
                          setIsSortOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-secondary transition-colors",
                          sortBy === option ? "text-primary" : "text-accent"
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {searchQuery && (
          <div className="mb-12 flex items-center space-x-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Searching for:</span>
            <div className="bg-primary text-background px-4 py-2 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              {searchQuery}
              <button onClick={() => setSearchQuery("")}><X className="w-3 h-3" /></button>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-64 space-y-10">
            <div className="sticky top-32">
              <div className="mb-10">
                <h3 className="text-[10px] font-black uppercase tracking-widest mb-6 border-b border-border pb-2">Category</h3>
                <ul className="space-y-4">
                  {categories.map(cat => (
                    <li key={cat}>
                      <button 
                        onClick={() => setActiveCategory(cat)}
                        className={cn(
                          "text-xs font-bold uppercase tracking-widest hover:text-foreground transition-all duration-300 relative group",
                          activeCategory === cat ? "text-foreground" : "text-accent"
                        )}
                      >
                        {cat}
                        <span className={cn(
                          "absolute -bottom-1 left-0 h-[1px] bg-primary transition-all duration-300",
                          activeCategory === cat ? "w-full" : "w-0 group-hover:w-full"
                        )} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-10">
                <h3 className="text-[10px] font-black uppercase tracking-widest mb-6 border-b border-border pb-2">Size</h3>
                <div className="grid grid-cols-3 gap-2">
                  {sizes.map(size => (
                    <button 
                      key={size} 
                      onClick={() => toggleSize(size)}
                      className={cn(
                        "border py-2 text-[10px] font-black transition-all",
                        selectedSizes.includes(size) 
                          ? "border-primary bg-primary text-background" 
                          : "border-border hover:border-primary"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <h3 className="text-[10px] font-black uppercase tracking-widest mb-6 border-b border-border pb-2">Color</h3>
                <div className="flex flex-wrap gap-3">
                  {colors.map(color => (
                    <button 
                      key={color} 
                      onClick={() => toggleColor(color)}
                      className="group flex flex-col items-center"
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-full border mb-1 transition-all flex items-center justify-center relative",
                        color === "Black" && "bg-black border-zinc-800",
                        color === "White" && "bg-white border-zinc-200",
                        color === "Grey" && "bg-zinc-500 border-zinc-400",
                        color === "Beige" && "bg-orange-100 border-orange-200",
                        color === "Navy" && "bg-blue-900 border-blue-800",
                        selectedColors.includes(color) ? "scale-110 border-primary ring-2 ring-primary ring-offset-2 ring-offset-background" : "border-border"
                      )}>
                        {selectedColors.includes(color) && (
                          <Check className={cn("w-4 h-4", color === "White" || color === "Beige" ? "text-black" : "text-white")} />
                        )}
                      </div>
                      <span className={cn(
                        "text-[8px] font-bold uppercase tracking-widest transition-opacity",
                        selectedColors.includes(color) ? "opacity-100 text-primary" : "opacity-0 text-accent group-hover:opacity-100"
                      )}>{color}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {(selectedSizes.length > 0 || selectedColors.length > 0 || activeCategory !== "All") && (
                <button 
                  onClick={() => {
                    setSelectedSizes([]);
                    setSelectedColors([]);
                    setActiveCategory("All");
                  }}
                  className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {filteredProducts.length > 0 ? (
                <motion.div 
                  key={activeCategory + searchQuery + sortBy}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-16"
                >
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-32 text-center border border-dashed border-border"
                >
                  <p className="text-accent uppercase tracking-[0.2em] text-[10px] font-black">No products found for this criteria.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-[101] w-[85%] max-w-sm bg-background lg:hidden overflow-y-auto"
            >
              <div className="p-8 h-full flex flex-col">
                <div className="flex justify-between items-center mb-12">
                  <h2 className="text-2xl font-black uppercase tracking-tighter">Filters</h2>
                  <button onClick={() => setIsFilterOpen(false)} className="p-2 border border-border">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-12 flex-1">
                  <div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest mb-6 border-b border-border pb-2 text-accent">Category</h3>
                    <div className="flex flex-wrap gap-3">
                      {categories.map(cat => (
                        <button 
                          key={cat}
                          onClick={() => {
                            setActiveCategory(cat);
                          }}
                          className={cn(
                            "px-6 py-3 border text-[10px] font-black uppercase tracking-widest transition-all",
                            activeCategory === cat ? "bg-primary text-background border-primary" : "border-border active:bg-secondary"
                          )}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest mb-6 border-b border-border pb-2 text-accent">Size</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {sizes.map(size => (
                        <button 
                          key={size} 
                          onClick={() => toggleSize(size)}
                          className={cn(
                            "border py-4 text-[10px] font-black transition-all",
                            selectedSizes.includes(size) ? "bg-primary text-background border-primary" : "border-border active:bg-secondary"
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest mb-6 border-b border-border pb-2 text-accent">Color</h3>
                    <div className="flex flex-wrap gap-4">
                      {colors.map(color => (
                        <button 
                          key={color} 
                          onClick={() => toggleColor(color)}
                          className={cn(
                            "w-10 h-10 rounded-full border transition-all flex items-center justify-center relative",
                            color === "Black" && "bg-black",
                            color === "White" && "bg-white",
                            color === "Grey" && "bg-zinc-500",
                            color === "Beige" && "bg-orange-100",
                            color === "Navy" && "bg-blue-900",
                            selectedColors.includes(color) ? "ring-2 ring-primary ring-offset-4 ring-offset-background border-primary" : "border-border"
                          )}
                        >
                          {selectedColors.includes(color) && (
                            <Check className={cn("w-5 h-5", color === "White" || color === "Beige" ? "text-black" : "text-white")} />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-border mt-auto">
                  <Button 
                    onClick={() => setIsFilterOpen(false)}
                    className="w-full h-16 text-xs font-black uppercase tracking-widest"
                  >
                    Show Results ({filteredProducts.length})
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-24 container text-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4 animate-pulse">Loading Collections...</h1>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
