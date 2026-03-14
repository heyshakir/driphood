"use client";

import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook } from "lucide-react";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="pt-8 md:pt-12 pb-24">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-none">Get In <br /> Touch</h1>
              <p className="text-accent text-[10px] md:text-xs uppercase tracking-[0.2em] font-black leading-loose max-w-md border-l-2 border-primary pl-6">
                Have a question about a drop? Need help with an order? 
                Our community support team is ready to assist you in the shadows.
              </p>
            </motion.div>

            <div className="space-y-10">
              {[
                { icon: Mail, label: "Email Us", value: "SUPPORT@DRIPHOOD.COM", delay: 0.2 },
                { icon: Phone, label: "Call Us", value: "+1 (555) 000-0000", delay: 0.3 },
                { icon: MapPin, label: "Visit HQ", value: "789 Urban Way, Brooklyn, NY 11201", delay: 0.4 }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: item.delay }}
                  className="flex items-start space-x-6 group"
                >
                  <div className="bg-secondary p-4 border border-border group-hover:border-primary transition-colors">
                    <item.icon className="w-5 h-5 group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">{item.label}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <h3 className="text-[10px] font-black uppercase tracking-widest mb-6">Follow The Movement</h3>
              <div className="flex flex-wrap gap-x-8 gap-y-4 font-black uppercase tracking-widest text-[10px]">
                {[
                  { icon: Instagram, name: "Instagram" },
                  { icon: Twitter, name: "Twitter" },
                  { icon: Facebook, name: "Facebook" }
                ].map((social, i) => (
                  <a key={i} href="#" className="hover:text-primary transition-colors flex items-center group">
                    <social.icon className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    {social.name}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-secondary p-8 md:p-12 border border-border h-fit shadow-2xl relative"
          >
            <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-primary/20 -m-[1px]" />
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-10 italic">Send A Message</h2>
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-accent">Full Name</label>
                  <input type="text" className="w-full bg-background border border-border px-4 py-4 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-black" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-accent">Email</label>
                  <input type="email" className="w-full bg-background border border-border px-4 py-4 text-xs focus:outline-none focus:border-primary uppercase tracking-widest font-black" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-accent">Subject</label>
                <div className="relative">
                  <select className="w-full bg-background border border-border px-4 py-4 text-xs focus:outline-none focus:border-primary uppercase tracking-widest appearance-none rounded-none cursor-pointer font-black">
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Returns & Exchanges</option>
                    <option>Collaboration</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-accent">Message</label>
                <textarea rows={5} className="w-full bg-background border border-border px-4 py-4 text-xs focus:outline-none focus:border-primary uppercase tracking-widest resize-none font-black"></textarea>
              </div>
              <Button className="w-full h-16 uppercase tracking-[0.2em] font-black transform active:scale-95 transition-transform">
                Send Message
                <motion.span 
                  className="ml-2"
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >_</motion.span>
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

import { ChevronRight } from "lucide-react";
