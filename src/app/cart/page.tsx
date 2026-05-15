"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch with Zustand
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const subtotal = getSubtotal();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      <main className="flex-1 w-full max-w-[800px] mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-brand-dark mb-8 pb-4 border-b border-gray-200">Review Order</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-gray-400 mb-4">Your cart is empty</h2>
            <Link href="/menu">
              <Button variant="primary">Browse Menu</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {/* Cart Items */}
            <div className="flex flex-col gap-6 border-b border-gray-200 pb-8">
              {items.map((item) => (
                <div key={item.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl">
                  <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-lg text-brand-dark">{item.product.name}</h3>
                      <span className="font-bold text-lg">${item.itemTotal.toFixed(2)}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-1">{item.size}</p>
                    <p className="text-gray-500 text-sm mb-4">
                      {item.customizations.milk}, {item.customizations.syrup}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-2 py-1">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-3 hover:text-brand-green transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-3 hover:text-brand-green transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-gray-50 p-6 rounded-2xl flex flex-col gap-4">
              <h3 className="font-bold text-xl text-brand-dark mb-2">Order Summary</h3>
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-brand-dark mt-2 pt-4 border-t border-gray-200">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Action */}
            <div className="flex justify-end pt-4">
              <Link href="/checkout" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full flex items-center gap-2 px-12">
                  Continue to Checkout <ArrowRight size={20} />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
