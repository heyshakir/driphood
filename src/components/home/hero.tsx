"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden bg-secondary">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Streetwear Culture"
          fill
          priority
          className="object-cover object-center brightness-[0.8]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="container relative h-full flex flex-col justify-end pb-20 md:pb-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-[12vw] md:text-8xl lg:text-[120px] font-black text-background mb-6 md:mb-8 leading-[0.85] tracking-tighter uppercase">
              Community-<br />Driven<br />Culture
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-background/80 text-xs md:text-base max-w-sm md:max-w-lg mb-8 md:mb-12 uppercase tracking-widest font-bold font-sans leading-relaxed"
          >
            More than just a brand, we're a movement — connecting creatives, 
            skaters, and trendsetters who define the streets.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 md:gap-6"
          >
            <Button variant="primary" size="lg" className="bg-background text-primary hover:bg-background/90 w-full sm:min-w-[220px] sm:w-auto rounded-full group px-6">
              Shop Now
              <ArrowRight className="w-5 h-5 ml-3 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="border-background text-background hover:bg-background/10 w-full sm:min-w-[220px] sm:w-auto rounded-full px-6">
              New Drops
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Stats/Features bar */}
      <div className="absolute bottom-0 left-0 right-0 py-6 border-t border-background/10 backdrop-blur-sm hidden md:block">
        <div className="container grid grid-cols-5 gap-8">
          {[
            { id: "01", title: "Limited Drops", desc: "Maximum Impact" },
            { id: "02", title: "Built For", desc: "The Streets" },
            { id: "03", title: "Art Meets", desc: "Attitude" },
            { id: "04", title: "Future-Ready", desc: "Fashion" },
            { id: "05", title: "Community", desc: "Driven" },
          ].map((item) => (
            <div key={item.id} className="text-background/60">
              <span className="text-[10px] font-black block mb-1">{item.id}</span>
              <h4 className="text-[10px] font-black uppercase text-background">{item.title}</h4>
              <p className="text-[10px] uppercase font-bold text-background/40">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
