import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";
import { Button } from "@/components/ui/button";
import { Star, Gift, Coffee, ChevronRight } from "lucide-react";

export default function RewardsPage() {
  const currentStars = 310;
  const nextTier = 400;
  const progressPercent = (currentStars / nextTier) * 100;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      <main className="flex-1">
        {/* Sticky Header */}
        <div className="bg-[#1E3932] text-white py-6 sticky top-[84px] z-40 shadow-md">
          <div className="max-w-[1280px] mx-auto px-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-widest uppercase text-sm">Starbucks® Rewards</h1>
            <Button variant="outline" size="sm" className="border-white text-white hover:bg-white/10 hidden md:inline-flex">
              Sign in
            </Button>
          </div>
        </div>

        {/* Hero Dashboard */}
        <section className="bg-[#D4E9E2] py-16 px-4">
          <div className="max-w-[800px] mx-auto text-center flex flex-col items-center">
            <h2 className="text-4xl font-bold text-brand-dark mb-4">You have {currentStars} Stars</h2>
            
            {/* Progress Bar */}
            <div className="w-full max-w-md my-8">
              <div className="flex justify-between text-sm font-bold text-brand-dark mb-2">
                <span>Green Level</span>
                <span>{nextTier - currentStars} Stars to Gold</span>
              </div>
              <div className="h-4 bg-white rounded-full overflow-hidden border border-[#00704A]/20">
                <div 
                  className="h-full bg-brand-gold transition-all duration-1000 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>0</span>
                <span>400</span>
              </div>
            </div>

            <p className="text-lg text-brand-dark max-w-lg mb-8">
              You're close to a free handcrafted drink! Keep ordering your favorites to reach Gold status.
            </p>
            
            <div className="flex gap-4">
              <Button variant="primary">Order Now</Button>
            </div>
          </div>
        </section>

        {/* Earn Rewards Explainer */}
        <section className="max-w-[1280px] mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-dark mb-4">How to earn Stars</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Earning Stars is easy. You can pay with your phone or a registered Starbucks Card.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mb-6">
                <span className="font-bold text-xl">1★</span>
              </div>
              <h3 className="font-bold text-xl mb-2 text-brand-dark">Pay as you go</h3>
              <p className="text-gray-600">Scan and pay separately at the register. Or, link a payment method to the app to pay directly.</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mb-6">
                <span className="font-bold text-xl">2★</span>
              </div>
              <h3 className="font-bold text-xl mb-2 text-brand-dark">Add funds</h3>
              <p className="text-gray-600">Preload a digital Starbucks Card to earn 2 Stars per $1. You can even set up auto-reload.</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mb-6">
                <Gift size={24} />
              </div>
              <h3 className="font-bold text-xl mb-2 text-brand-dark">Bonus Stars</h3>
              <p className="text-gray-600">Look out for Double Star Days and exclusive personalized offers in the app.</p>
            </div>
          </div>
        </section>

      </main>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
