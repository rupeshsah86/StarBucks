"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1280px] mx-auto px-4 h-[84px] flex items-center justify-between">
        
        {/* Left Side: Logo & Primary Nav */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex-shrink-0">
            {/* Authentic Starbucks Siren Logo */}
            <div className="w-12 h-12 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/starbucks-logo.svg" 
                alt="Starbucks Logo" 
                className="w-full h-full object-contain"
              />
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 font-bold tracking-wider text-[13px] uppercase">
            <Link href="/menu" className="text-brand-dark hover:text-brand-green transition-colors">
              Menu
            </Link>
            <Link href="/rewards" className="text-brand-dark hover:text-brand-green transition-colors">
              Rewards
            </Link>
            <Link href="/gift-cards" className="text-brand-dark hover:text-brand-green transition-colors">
              Gift Cards
            </Link>
          </nav>
        </div>

        {/* Right Side: Location, Auth & Mobile Toggle */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6">
            <Link href="/store-locator" className="flex items-center gap-2 text-[14px] font-semibold text-brand-dark hover:text-brand-green transition-colors">
              <MapPin size={20} />
              Find a store
            </Link>
            
            <div className="flex items-center gap-3">
              <Link href="/signin">
                <button className="px-4 py-1.5 rounded-full border border-black text-black font-semibold hover:bg-black/5 transition-colors text-sm">
                  Sign in
                </button>
              </Link>
              <Link href="/join">
                <button className="px-4 py-1.5 rounded-full bg-black border border-black text-white font-semibold hover:bg-black/80 transition-colors text-sm">
                  Join now
                </button>
              </Link>
            </div>
          </div>

          <button 
            className="md:hidden text-brand-dark p-2"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden absolute top-[84px] left-0 w-full h-[calc(100vh-84px)] bg-white p-4 flex flex-col gap-6">
          <nav className="flex flex-col gap-4 text-xl font-semibold">
            <Link href="/menu" className="pb-4 border-b border-gray-100">Menu</Link>
            <Link href="/rewards" className="pb-4 border-b border-gray-100">Rewards</Link>
            <Link href="/gift-cards" className="pb-4 border-b border-gray-100">Gift Cards</Link>
          </nav>
          
          <div className="flex flex-col gap-4 mt-auto mb-8">
            <Link href="/signin" className="w-full">
              <button className="w-full py-3 rounded-full border border-black text-black font-semibold hover:bg-black/5 transition-colors">
                Sign in
              </button>
            </Link>
            <Link href="/join" className="w-full">
              <button className="w-full py-3 rounded-full bg-black border border-black text-white font-semibold hover:bg-black/80 transition-colors">
                Join now
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
