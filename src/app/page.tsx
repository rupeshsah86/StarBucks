"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      {/* 
        The real Starbucks homepage uses true full-bleed, edge-to-edge blocks 
        that stack flush against each other with a small margin bottom or none. 
        We use flex flex-col gap-8 to create that authentic spacing.
      */}
      <main className="flex-1 w-full flex flex-col gap-8 pb-8 pt-8">
        
        {/* Block 1: Dark Green Hero (Seasonal) */}
        <section className="w-full">
          <div className="flex flex-col md:flex-row w-full h-auto md:h-[650px] bg-[#1E3932]">
            {/* Image Side */}
            <div className="w-full md:w-1/2 h-[400px] md:h-full relative overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?q=80&w=1200&auto=format&fit=crop" 
                alt="Pumpkin Spice Latte" 
                fill
                priority
                className="object-cover"
              />
            </div>
            {/* Text Side */}
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-16 text-[#F9F6F0] text-center">
              <h1 className="text-4xl md:text-[54px] font-bold mb-6 tracking-wide uppercase font-serif leading-tight">
                Fall is in the air
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-md font-medium leading-relaxed">
                The Pumpkin Spice Latte is back. Sip into the season with our signature autumn favorite.
              </p>
              <Link href="/menu/product/prod_004">
                <button className="px-6 py-2 rounded-full border border-[#F9F6F0] text-[#F9F6F0] font-semibold hover:bg-white/10 transition-colors">
                  Order now
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Block 2: Pastel Pink Promo (Reversed) */}
        <section className="w-full">
          <div className="flex flex-col md:flex-row-reverse w-full h-auto md:h-[650px] bg-[#F19895]">
            {/* Image Side */}
            <div className="w-full md:w-1/2 h-[400px] md:h-full relative overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1628191010210-a59de33e5941?q=80&w=1200&auto=format&fit=crop" 
                alt="Breakfast Sandwich" 
                fill
                className="object-cover"
              />
            </div>
            {/* Text Side */}
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-16 text-[#1E3932] text-center">
              <h2 className="text-4xl md:text-[54px] font-bold mb-6 tracking-wide uppercase font-serif leading-tight">
                Perfect Pairings
              </h2>
              <p className="text-xl md:text-2xl mb-8 max-w-md font-medium leading-relaxed">
                Start your morning right. Pair a hot coffee with our Bacon, Gouda & Egg Sandwich for the perfect start.
              </p>
              <Link href="/menu/product/prod_006">
                <button className="px-6 py-2 rounded-full border border-[#1E3932] text-[#1E3932] font-semibold hover:bg-black/5 transition-colors">
                  Order breakfast
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Block 3: Pale Green Gift Cards */}
        <section className="w-full">
          <div className="flex flex-col md:flex-row w-full h-auto md:h-[650px] bg-[#D4E9E2]">
            {/* Image Side */}
            <div className="w-full md:w-1/2 h-[400px] md:h-full relative overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1543888350-dfc7a7b8e5c8?q=80&w=1200&auto=format&fit=crop" 
                alt="Coffee Gift Cards" 
                fill
                className="object-cover"
              />
            </div>
            {/* Text Side */}
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-16 text-[#1E3932] text-center">
              <h2 className="text-4xl md:text-[54px] font-bold mb-6 tracking-wide uppercase font-serif leading-tight">
                Make their day
              </h2>
              <p className="text-xl md:text-2xl mb-8 max-w-md font-medium leading-relaxed">
                Surprise someone special with a Starbucks eGift. Send it instantly or schedule it for later.
              </p>
              <Link href="/gift-cards">
                <button className="px-6 py-2 rounded-full border border-[#1E3932] text-[#1E3932] font-semibold hover:bg-black/5 transition-colors">
                  Send an eGift
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Block 4: Starbucks Rewards Deep Green */}
        <section className="w-full">
          <div className="w-full bg-[#1E3932] text-[#F9F6F0] text-center py-20 px-8 flex flex-col items-center">
            <h2 className="text-2xl md:text-4xl font-bold mb-6 tracking-wide">
              Starbucks® Rewards
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl font-medium">
              Join today to earn free drinks and treats. Plus, get access to mobile ordering, an annual birthday reward, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/join">
                <button className="px-6 py-2 rounded-full bg-[#00704A] border border-[#00704A] text-white font-semibold hover:bg-[#005c3c] transition-colors">
                  Join now
                </button>
              </Link>
              <Link href="/signin">
                <button className="px-6 py-2 rounded-full border border-[#F9F6F0] text-[#F9F6F0] font-semibold hover:bg-white/10 transition-colors">
                  Sign in
                </button>
              </Link>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
