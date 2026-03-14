"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const BrandStory = () => {
  return (
    <section className="py-24">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square bg-secondary overflow-hidden">
            <Image
              src="/images/newsletter.jpg"
              alt="Brand Philosophy"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          
          <div className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9]"
            >
              Born in the Streets,<br />Made for the<br />Movement.
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <p className="text-accent text-sm md:text-base uppercase tracking-widest font-bold font-sans leading-relaxed">
                Driphood is more than just apparel. It's a statement of identity, 
                a commitment to the raw energy of urban culture. 
              </p>
              <p className="text-foreground text-sm md:text-base uppercase tracking-widest font-bold font-sans leading-relaxed">
                We believe in quality over quantity, authenticity over trends, 
                and community over everything. Each piece is designed with 
                meticulous attention to detail, ensuring it stands the test 
                of time and the streets.
              </p>
            </motion.div>
            
            <div className="pt-4 grid grid-cols-3 gap-8 border-t border-border">
              {[
                { label: "Founded", value: "2024" },
                { label: "Community", value: "50K+" },
                { label: "Drops", value: "Limited" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-[10px] text-accent uppercase font-black mb-1">{stat.label}</p>
                  <p className="text-xl font-black uppercase tracking-tighter">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
