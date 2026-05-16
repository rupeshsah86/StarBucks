"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";
import { Button } from "@/components/ui/button";
import { Send, Gift, ChevronLeft } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

type CardDesign = {
  id: number;
  category: string;
  src: string;
};

export default function GiftCardsPage() {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  const [cardNumber, setCardNumber] = useState("");
  const [balance, setBalance] = useState<string | null>(null);

  // Gift Card Purchase Flow State
  const [selectedCard, setSelectedCard] = useState<CardDesign | null>(null);
  const [amount, setAmount] = useState<number>(25);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleCheckBalance = () => {
    if (cardNumber.length > 5) {
      setBalance("$25.00");
    } else {
      setBalance("Invalid card number");
    }
  };

  const handleLearnMore = () => {
    alert("Corporate gifting details coming soon!");
  };

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCard) return;

    // Create a dummy product for the gift card to fit into the cart store
    const giftCardProduct = {
      id: `giftcard_${Date.now()}`,
      name: `${selectedCard.category} eGift`,
      category: "Gift Card",
      description: `To: ${recipientName} (${recipientEmail}). Message: ${message}`,
      price: amount,
      calories: 0,
      flavor_notes: [],
      temperature: "cold" as const,
      imageUrl: selectedCard.src,
      isSeasonal: false
    };

    addItem({
      product: giftCardProduct,
      size: "N/A",
      quantity: 1,
      customizations: {},
      itemTotal: amount
    });

    router.push("/cart");
  };

  const cardDesigns: CardDesign[] = [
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

        {/* Dynamic Content: Gallery vs Purchase Flow */}
        <div className="max-w-[1280px] mx-auto px-4 py-16">
          {!selectedCard ? (
            // GALLERY VIEW
            <>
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
                        <Button 
                          variant="secondary" 
                          className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all bg-white text-brand-dark border-none shadow-md"
                          onClick={() => setSelectedCard(card)}
                        >
                          Select
                        </Button>
                      </div>
                    </div>
                    <p className="mt-3 font-semibold text-brand-dark">{card.category}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            // PURCHASE FLOW VIEW
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12">
              {/* Left: Preview */}
              <div className="w-full md:w-1/2 flex flex-col items-start gap-4">
                <button 
                  onClick={() => setSelectedCard(null)} 
                  className="flex items-center gap-1 text-brand-green font-semibold hover:underline mb-4"
                >
                  <ChevronLeft size={20} /> Back to designs
                </button>
                <div className="w-full aspect-[1.58] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={selectedCard.src} alt={selectedCard.category} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mt-4">{selectedCard.category} eGift</h3>
              </div>

              {/* Right: Form */}
              <form onSubmit={handleAddToCart} className="w-full md:w-1/2 flex flex-col gap-8 bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <div>
                  <h4 className="font-bold text-brand-dark mb-4 text-lg">Select an Amount</h4>
                  <div className="grid grid-cols-4 gap-3">
                    {[10, 25, 50, 100].map(val => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`py-3 rounded-xl font-bold border-2 transition-colors ${
                          amount === val 
                            ? "border-brand-green bg-brand-green text-white" 
                            : "border-gray-300 bg-white text-brand-dark hover:border-brand-green/50"
                        }`}
                      >
                        ${val}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-brand-dark text-lg">Gift Details</h4>
                  <input 
                    type="text" 
                    placeholder="Recipient Name" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-green outline-none"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                  />
                  <input 
                    type="email" 
                    placeholder="Recipient Email" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-green outline-none"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                  />
                  <textarea 
                    placeholder="Add a message (optional)" 
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-green outline-none resize-none"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full rounded-full py-6 text-lg shadow-md">
                  Add to Cart
                </Button>
              </form>
            </div>
          )}
        </div>

        {/* Actions (Always visible below) */}
        <div className="bg-[#1E3932] text-white py-20 px-4 mt-8">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <Gift size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Check Balance</h3>
                <p className="opacity-80 mb-6">Got a physical card? Check your balance online.</p>
                <div className="flex flex-col gap-2 max-w-md mx-auto md:mx-0">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input 
                      type="text" 
                      placeholder="Card Number" 
                      className="px-4 py-3 rounded-lg text-brand-dark flex-1 focus:outline-none"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                    />
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-dark" onClick={handleCheckBalance}>Check</Button>
                  </div>
                  {balance && (
                    <div className="bg-white/20 p-3 rounded-lg font-bold">
                      Result: {balance}
                    </div>
                  )}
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
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-dark" onClick={handleLearnMore}>Learn More</Button>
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
