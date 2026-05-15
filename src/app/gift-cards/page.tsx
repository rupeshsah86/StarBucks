import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";
import { Button } from "@/components/ui/button";
import { Send, Gift } from "lucide-react";

export default function GiftCardsPage() {
  const cardDesigns = [
    { id: 1, category: "Featured", src: "https://images.unsplash.com/photo-1543888350-dfc7a7b8e5c8?q=80&w=400&auto=format&fit=crop" },
    { id: 2, category: "Birthdays", src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=400&auto=format&fit=crop" },
    { id: 3, category: "Thank You", src: "https://images.unsplash.com/photo-1606216091216-16e53003058b?q=80&w=400&auto=format&fit=crop" },
    { id: 4, category: "Coffee Love", src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=400&auto=format&fit=crop" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      <main className="flex-1">
        {/* Header */}
        <div className="bg-gray-50 py-12 px-4 border-b border-gray-200">
          <div className="max-w-[1280px] mx-auto">
            <h1 className="text-4xl font-bold text-brand-dark mb-4">Gift Cards</h1>
            <p className="text-lg text-gray-600 max-w-xl">
              A gift that makes their day. Send an eGift instantly or schedule it for later.
            </p>
          </div>
        </div>

        {/* Gallery */}
        <div className="max-w-[1280px] mx-auto px-4 py-16">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-bold text-brand-dark">Featured Designs</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {cardDesigns.map(card => (
              <div key={card.id} className="group cursor-pointer">
                <div className="aspect-[1.58] rounded-xl overflow-hidden bg-gray-200 shadow-sm border border-gray-200 group-hover:shadow-md transition-shadow relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.src} alt={card.category} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-brand-green/0 group-hover:bg-brand-green/20 transition-colors flex items-center justify-center">
                    <Button variant="secondary" className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all bg-white text-brand-dark border-none shadow-md">
                      Select
                    </Button>
                  </div>
                </div>
                <p className="mt-3 font-semibold text-brand-dark">{card.category}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="bg-[#1E3932] text-white py-20 px-4">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <Gift size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Check Balance</h3>
                <p className="opacity-80 mb-6">Got a physical card? Check your balance online.</p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto md:mx-0">
                  <input type="text" placeholder="Card Number" className="px-4 py-3 rounded-lg text-brand-dark flex-1 focus:outline-none" />
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-dark">Check</Button>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <Send size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Corporate Gifting</h3>
                <p className="opacity-80 mb-6">Send Starbucks cards in bulk to your team or clients.</p>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-dark">Learn More</Button>
              </div>
            </div>
          </div>
        </div>

      </main>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
