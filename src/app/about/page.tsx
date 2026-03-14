"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative h-[60vh] bg-secondary overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image 
            src="/images/signature-basics.jpg" 
            alt="Our Story" 
            fill 
            className="object-cover brightness-75"
          />
        </motion.div>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-[12vw] font-black uppercase tracking-tighter text-background leading-none"
          >
            Our Story
          </motion.h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container max-w-4xl">
          <div className="space-y-24">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-8 italic">The Movement</h2>
              <p className="text-lg md:text-2xl text-accent uppercase tracking-widest font-bold leading-relaxed border-l-4 border-primary pl-8">
                Founded in 2024, DRIPHOOD was born from a desire to create apparel that 
                speaks the language of the streets. We are not just a clothing brand; 
                we are a community of creatives, rebels, and visionaries.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 pt-12 border-t border-border">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Our Philosophy</h3>
                <p className="text-xs text-accent uppercase tracking-widest font-bold leading-loose">
                  We believe in authenticity. In a world of fast fashion and fleeting trends, 
                  we focus on timeless pieces built with premium materials. Every drop is 
                  limited, ensuring that our community always has something unique.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Quality & Craft</h3>
                <p className="text-xs text-accent uppercase tracking-widest font-bold leading-loose">
                  From heavyweight French Terry to luxury cotton blends, we source only 
                  the finest fabrics. Our construction is meticulous, designed to survive 
                  the rigors of urban life while maintaining a premium aesthetic.
                </p>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-video bg-secondary overflow-hidden shadow-2xl"
            >
              <Image 
                src="/images/hero.jpg" 
                alt="Brand Culture" 
                fill 
                className="object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pt-12 text-center"
            >
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12 italic leading-none">Join The Culture.</h2>
              <Button size="lg" className="h-20 px-12 group">
                Explore Collection
                <motion.span 
                  className="ml-4"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >→</motion.span>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
