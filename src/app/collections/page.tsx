"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const collections = [
  {
    title: "Urban Nomad",
    items: "12 Items",
    image: "/images/editorial-hoodie.jpg",
    href: "/shop?collection=urban-nomad"
  },
  {
    title: "Signature Basics",
    items: "24 Items",
    image: "/images/signature-basics.jpg",
    href: "/shop?collection=basics"
  },
  {
    title: "Nightfall Series",
    items: "8 Items",
    image: "/images/hero.jpg",
    href: "/shop?collection=nightfall"
  }
];

export default function CollectionsPage() {
  return (
    <div className="pt-12 pb-24">
      <div className="container">
        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">Collections</h1>
          <p className="text-accent text-sm uppercase tracking-widest font-bold font-sans">
            Curated drops for every street scenario.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((col, i) => (
            <Link key={i} href={col.href} className="group block relative overflow-hidden bg-secondary aspect-[4/5]">
              <Image 
                src={col.image} 
                alt={col.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-background">
                <p className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-80">{col.items}</p>
                <div className="flex items-end justify-between">
                  <h3 className="text-3xl font-black uppercase tracking-tighter">{col.title}</h3>
                  <div className="bg-background text-primary p-3 transition-transform group-hover:translate-x-2">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
