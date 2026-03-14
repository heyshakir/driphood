"use client";

import ProductCard from "@/components/ui/product-card";

const products = [
  {
    id: "1",
    name: "Shadow Drip Hoodie",
    price: 89,
    originalPrice: 120,
    category: "Outerwear",
    gender: "Unisex",
    image: "/images/hoodie-black.jpg",
    isNew: true,
  },
  {
    id: "2",
    name: "Urban Phantom Tee",
    price: 45,
    category: "Tops",
    gender: "Unisex",
    image: "/images/phantom-tee.jpg",
    isNew: true,
  },
  {
    id: "3",
    name: "Neon Rebellion Hoodie",
    price: 95,
    category: "Outerwear",
    gender: "Unisex",
    image: "/images/rebellion-hoodie.jpg",
    isNew: true,
  },
  {
    id: "6",
    name: "Spring Tech Jacket",
    price: 155,
    category: "Outerwear",
    gender: "Men",
    image: "/images/spring-tech.jpg",
    isNew: true,
  },
];

export default function MenPage() {
  const menProducts = products.filter(p => p.gender === "Men" || p.gender === "Unisex");

  return (
    <div className="pt-12 pb-24">
      <div className="container">
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">Men's Collection</h1>
          <p className="text-accent text-sm uppercase tracking-widest font-bold font-sans">
            Bold fits for those who define the streets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {menProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
}
