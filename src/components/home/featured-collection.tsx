"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const FeaturedCollection = () => {
  return (
    <section className="py-24 bg-primary text-background overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-black uppercase tracking-[0.3em] mb-4 block text-accent"
            >
              Featured Collection
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.9]"
            >
              The Urban<br />Nomad<br />Series
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-accent text-sm md:text-base mb-12 max-w-md uppercase tracking-widest font-bold font-sans leading-relaxed"
            >
              A statement piece with vibrant neon rebellion and a street-life aesthetic 
              inspired by city nights. Built for the bold, designed for the streets.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Button variant="secondary" size="lg" className="min-w-[240px]">
                Explore Collection
              </Button>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 relative aspect-[4/5] bg-secondary">
            <Image
              src="/images/editorial-hoodie.jpg"
              alt="Urban Nomad Collection"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Overlay detail */}
            <div className="absolute -bottom-8 -left-8 bg-background p-8 hidden xl:block border border-border">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Collection 24/01</p>
              <p className="text-xl font-black uppercase tracking-tighter text-primary">Limited Release</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
