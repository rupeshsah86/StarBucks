"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";
import { MapPin, CreditCard, CheckCircle2, ChevronDown, Coffee } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const total = getSubtotal() * 1.08;

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#1E3932] text-[#F9F6F0] p-4 text-center">
        <CheckCircle2 size={80} className="text-brand-gold mb-6" />
        <h1 className="text-4xl font-bold mb-4">Order Received!</h1>
        <p className="text-xl mb-8 opacity-90 max-w-md">
          Your order is being prepared at Downtown Main St. and will be ready in approx. 5-8 minutes.
        </p>
        <Link href="/">
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#1E3932]">
            Return Home
          </Button>
        </Link>
      </div>
    );
  }

  const handlePayment = () => {
    setIsProcessing(true);
    // Mock Stripe Processing Delay
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white border-b border-gray-200 py-4 px-4 sticky top-0 z-10">
        <div className="max-w-[800px] mx-auto flex items-center justify-between">
          <Link href="/cart" className="text-brand-green font-bold text-sm">Cancel</Link>
          <h1 className="font-bold text-xl text-brand-dark">Checkout</h1>
          <div className="w-12"></div> {/* Spacer */}
        </div>
      </header>

      <main className="max-w-[800px] mx-auto p-4 flex flex-col gap-6 mt-4">
        
        {/* Step 1: Store */}
        <div className={`bg-white rounded-2xl border ${step === 1 ? 'border-brand-green ring-1 ring-brand-green' : 'border-gray-200'} overflow-hidden`}>
          <div 
            className="p-6 flex items-center justify-between cursor-pointer"
            onClick={() => setStep(1)}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === 1 ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-500'}`}>
                <MapPin size={20} />
              </div>
              <div>
                <h2 className="font-bold text-lg text-brand-dark">Pickup Store</h2>
                <p className="text-sm text-gray-500">Downtown Main St.</p>
              </div>
            </div>
            {step !== 1 && <ChevronDown size={20} className="text-gray-400" />}
          </div>
          {step === 1 && (
            <div className="px-6 pb-6 pt-2 border-t border-gray-100">
              <p className="text-sm text-gray-600 mb-4">123 Main St, Cityville (0.8 mi away)</p>
              <Button variant="primary" onClick={() => setStep(2)}>Confirm Store</Button>
            </div>
          )}
        </div>

        {/* Step 2: Review */}
        <div className={`bg-white rounded-2xl border ${step === 2 ? 'border-brand-green ring-1 ring-brand-green' : 'border-gray-200'} overflow-hidden`}>
          <div 
            className="p-6 flex items-center justify-between cursor-pointer"
            onClick={() => step > 1 && setStep(2)}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === 2 ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-500'}`}>
                <Coffee size={20} />
              </div>
              <div>
                <h2 className="font-bold text-lg text-brand-dark">Order Summary</h2>
                <p className="text-sm text-gray-500">{items.length} items • ${total.toFixed(2)}</p>
              </div>
            </div>
            {step !== 2 && <ChevronDown size={20} className="text-gray-400" />}
          </div>
          {step === 2 && (
            <div className="px-6 pb-6 pt-2 border-t border-gray-100">
              <ul className="divide-y divide-gray-100 mb-4">
                {items.map(item => (
                  <li key={item.id} className="py-2 flex justify-between text-sm">
                    <span>{item.quantity}x {item.product.name}</span>
                    <span className="font-medium">${item.itemTotal.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <Button variant="primary" onClick={() => setStep(3)}>Continue to Payment</Button>
            </div>
          )}
        </div>

        {/* Step 3: Payment */}
        <div className={`bg-white rounded-2xl border ${step === 3 ? 'border-brand-green ring-1 ring-brand-green' : 'border-gray-200'} overflow-hidden`}>
          <div 
            className="p-6 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === 3 ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-500'}`}>
                <CreditCard size={20} />
              </div>
              <div>
                <h2 className="font-bold text-lg text-brand-dark">Payment</h2>
                <p className="text-sm text-gray-500">Stripe Integration Mock</p>
              </div>
            </div>
          </div>
          {step === 3 && (
            <div className="px-6 pb-6 pt-2 border-t border-gray-100">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6 flex items-center justify-center h-32 text-gray-400">
                [ Stripe Elements Placeholder ]
              </div>
              
              <Button 
                variant="primary" 
                size="lg" 
                className="w-full relative" 
                onClick={handlePayment}
                disabled={isProcessing}
              >
                {isProcessing ? "Processing..." : `Pay ${"$" + total.toFixed(2)}`}
              </Button>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}
