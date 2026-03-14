"use client";

import ProductCard from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";

const NewDrops = () => {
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
  ];

  return (
    <section className="py-24">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
              New Drops
            </h2>
            <p className="text-accent text-sm uppercase tracking-widest font-bold font-sans">
              Stand out with our latest collection—bold designs, premium fabrics, 
              and street-ready fits. Once they're gone, they're gone.
            </p>
          </div>
          <Button variant="outline" className="min-w-[160px]">
            View All
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewDrops;
