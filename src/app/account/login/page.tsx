"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-24">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:divide-x divide-border">
          {/* Login Form */}
          <div className="space-y-12">
            <div>
              <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">Login</h1>
              <p className="text-xs text-accent uppercase tracking-widest font-bold">Welcome back to the culture.</p>
            </div>
            
            <form className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-accent">Email</label>
                <input type="email" className="w-full bg-secondary border border-border px-4 py-4 text-xs focus:outline-none focus:border-primary uppercase tracking-widest" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-accent">Password</label>
                <input type="password" className="w-full bg-secondary border border-border px-4 py-4 text-xs focus:outline-none focus:border-primary uppercase tracking-widest" />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 accent-primary" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-accent">Remember Me</span>
                </label>
                <button className="text-[10px] font-black uppercase tracking-widest underline underline-offset-4 hover:text-accent transition-colors">Forgot Password?</button>
              </div>
              <Button className="w-full h-14">Sign In</Button>
            </form>
          </div>

          {/* Signup CTA */}
          <div className="md:pl-16 space-y-12 h-fit">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">New Here?</h2>
              <p className="text-xs text-accent uppercase tracking-widest font-bold">Create an account for personalized drops.</p>
            </div>
            
            <div className="space-y-6">
              <p className="text-sm text-accent uppercase tracking-widest font-bold leading-relaxed">
                By creating an account with our store, you will be able to move through 
                the checkout process faster, store multiple shipping addresses, 
                view and track your orders in your account and more.
              </p>
              
              <ul className="space-y-4 text-[10px] font-black uppercase tracking-widest">
                <li className="flex items-center"><ArrowRight className="w-3 h-3 mr-3" /> Early Access to Drops</li>
                <li className="flex items-center"><ArrowRight className="w-3 h-3 mr-3" /> Order Tracking</li>
                <li className="flex items-center"><ArrowRight className="w-3 h-3 mr-3" /> Wishlist Sync</li>
                <li className="flex items-center"><ArrowRight className="w-3 h-3 mr-3" /> Exclusive Rewards</li>
              </ul>
              
              <Link href="/signup" className="block">
                <Button variant="outline" className="w-full h-14">Create An Account</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
