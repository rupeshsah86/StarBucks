"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";

export default function Home() {
  const featuredDrinks = products.slice(0, 3);
  const [heroData, setHeroData] = useState({
    headline: "Welcome back, Alex. Ready for your usual?",
    subline: "Autumn is here. Pair your favorite Caramel Macchiato with our new pumpkin bakery treats."
  });

  useEffect(() => {
    // Fetch personalized hero from Gemini
    fetch("/api/ai/hero", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        userName: "Alex", 
        loyaltyTier: "Gold", 
        timeOfDay: new Date().getHours() < 12 ? "morning" : "afternoon", 
        season: "autumn" 
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data.headline) setHeroData(data);
    })
    .catch(err => console.error("Hero API Error:", err));
  }, []);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 w-full">
        {/* 1. Hero Section (Personalization placeholder) */}
        <section className="w-full bg-[#1E3932] text-[#F9F6F0] py-20 px-4 md:px-8">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              {/* Dynamic Headline */}
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {heroData.headline}
              </h1>
              <p className="text-lg md:text-xl opacity-90 max-w-lg">
                {heroData.subline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button variant="primary" size="lg" className="bg-[#00704A] hover:bg-[#005c3c] text-white">
                  Order Now
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 hover:border-white">
                  View Menu
                </Button>
              </div>
            </div>
            <div className="flex-1 w-full flex justify-center">
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-[#00704A]">
                <Image 
                  src={products[0].imageUrl} 
                  alt="Caramel Macchiato" 
                  fill
                  priority
                  sizes="(max-width: 768px) 288px, 384px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Loyalty Banner CTA (Sticky-like feel) */}
        <section className="w-full bg-[#00704A] text-white py-6 px-4">
          <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2 className="text-xl md:text-2xl font-bold">
              Join Starbucks® Rewards to earn free drinks and more.
            </h2>
            <Link href="/rewards">
              <Button variant="secondary" className="bg-white text-[#00704A] border-transparent hover:bg-gray-100 font-bold whitespace-nowrap">
                Join Rewards Now &rarr;
              </Button>
            </Link>
          </div>
        </section>

        {/* 3. Featured Products */}
        <section className="max-w-[1280px] mx-auto px-4 py-20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-brand-dark mb-2">Handcrafted for you</h2>
              <p className="text-gray-600">Discover our most loved beverages.</p>
            </div>
            <Link href="/menu" className="hidden sm:block text-[#00704A] font-semibold hover:underline">
              See full menu
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDrinks.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          
          <div className="mt-8 sm:hidden">
            <Button variant="outline" className="w-full">See full menu</Button>
          </div>
        </section>

        {/* 4. Social Proof / Community Section */}
        <section className="w-full bg-[#F9F6F0] py-20 px-4">
          <div className="max-w-[1280px] mx-auto text-center">
            <h2 className="text-3xl font-bold text-brand-dark mb-12">Loved by the community</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm text-left">
                <div className="flex text-[#CBA258] mb-4">
                  {"★★★★★"}
                </div>
                <p className="text-gray-700 italic mb-4">
                  "The mobile ordering is seamless. I walk in and my drink is perfectly crafted and waiting for me on the counter. Magic!"
                </p>
                <p className="font-bold text-sm text-brand-dark">— Sarah J.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm text-left">
                <div className="flex text-[#CBA258] mb-4">
                  {"★★★★★"}
                </div>
                <p className="text-gray-700 italic mb-4">
                  "The new seasonal Frappuccino is out of this world. I used the AI search to find something new and it nailed it."
                </p>
                <p className="font-bold text-sm text-brand-dark">— Michael T.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm text-left">
                <div className="flex text-[#CBA258] mb-4">
                  {"★★★★★"}
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Gold tier rewards add up fast! Just got my free morning coffee today."
                </p>
                <p className="font-bold text-sm text-brand-dark">— Elena R.</p>
              </div>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
