"use client";

import React, { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { products, Product } from "@/lib/data";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Info, Sparkles } from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const addItem = useCartStore((state) => state.addItem);
  
  const [product, setProduct] = useState<Product | null>(null);
  const [size, setSize] = useState("Grande");
  const [milk, setMilk] = useState("2% Milk");
  const [syrup, setSyrup] = useState("None");
  const [pairing, setPairing] = useState<string | null>(null);

  useEffect(() => {
    const found = products.find(p => p.id === id);
    if (found) {
      setProduct(found);
      
      // Fetch Gemini AI Pairing
      fetch("/api/ai/pairing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          productName: found.name, 
          flavorNotes: found.flavor_notes, 
          temperature: found.temperature 
        })
      })
      .then(res => res.json())
      .then(data => {
        if (data.pairing) setPairing(data.pairing);
      })
      .catch(err => console.error("Pairing Error:", err));
    }
  }, [id]);

  if (!product) return <div className="p-20 text-center text-brand-dark">Loading...</div>;

  const handleAddToCart = () => {
    // Add logic for size price adjustment here if real
    const priceAdjustment = size === "Venti" ? 0.5 : size === "Tall" ? -0.5 : 0;
    const itemTotal = product.price + priceAdjustment;
    
    addItem({
      product,
      size,
      quantity: 1,
      customizations: { milk, syrup },
      itemTotal
    });
    
    // Optional: show toast or feedback, then redirect or stay
    router.push("/cart");
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Product Header & Image (Desktop split) */}
      <div className="bg-brand-dark text-white relative">
        <div className="max-w-[1280px] mx-auto px-4 py-8 md:py-16 flex flex-col md:flex-row gap-12 items-center">
          
          {/* Back Button */}
          <Link href="/menu" className="absolute top-4 left-4 text-white/80 hover:text-white flex items-center gap-1 text-sm font-semibold">
            <ChevronLeft size={20} />
            Menu
          </Link>

          <div className="w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden bg-[#005c3c] flex-shrink-0 mt-8 md:mt-0 shadow-2xl border-4 border-[#005c3c]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="object-cover w-full h-full"
            />
          </div>

          <div className="flex-1 text-center md:text-left space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold">{product.name}</h1>
            <p className="text-lg opacity-90 max-w-xl">{product.description}</p>
            <div className="text-2xl font-bold mt-4">${product.price.toFixed(2)}</div>
            <div className="text-sm opacity-80 flex items-center justify-center md:justify-start gap-1">
              <span>{product.calories} calories</span>
              <Info size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* AI Pairing Suggestion */}
      {pairing && (
        <div className="bg-brand-green/10 border-b border-brand-green/20 py-4 px-4">
          <div className="max-w-[800px] mx-auto flex items-start gap-3">
            <Sparkles className="text-brand-green mt-1 flex-shrink-0" size={20} />
            <div>
              <p className="text-brand-dark font-medium">Gemini Suggests</p>
              <p className="text-sm text-gray-700">{pairing}</p>
            </div>
          </div>
        </div>
      )}

      {/* Customization Options */}
      <div className="flex-1 max-w-[800px] mx-auto w-full px-4 py-12 pb-32">
        <h2 className="text-2xl font-bold text-brand-dark mb-8 pb-4 border-b border-gray-200">Customizations</h2>
        
        <div className="space-y-8">
          {/* Size Options */}
          <div>
            <h3 className="font-semibold text-lg text-brand-dark mb-4">Size options</h3>
            <div className="grid grid-cols-3 gap-4">
              {['Tall', 'Grande', 'Venti'].map(s => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`py-4 rounded-xl border-2 font-bold transition-all ${
                    size === s 
                      ? 'border-brand-green bg-brand-green/5 text-brand-dark' 
                      : 'border-gray-200 text-gray-500 hover:border-brand-green/50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Milk Options */}
          <div>
            <h3 className="font-semibold text-lg text-brand-dark mb-4">Milk</h3>
            <select 
              value={milk}
              onChange={(e) => setMilk(e.target.value)}
              className="w-full p-4 rounded-xl border-2 border-gray-200 text-brand-dark font-medium focus:border-brand-green focus:ring-0 outline-none appearance-none bg-white"
            >
              <option>Whole Milk</option>
              <option>2% Milk</option>
              <option>Nonfat Milk</option>
              <option>Oatmilk</option>
              <option>Almondmilk</option>
              <option>Soymilk</option>
            </select>
          </div>

          {/* Syrup Options */}
          <div>
            <h3 className="font-semibold text-lg text-brand-dark mb-4">Flavors</h3>
            <select 
              value={syrup}
              onChange={(e) => setSyrup(e.target.value)}
              className="w-full p-4 rounded-xl border-2 border-gray-200 text-brand-dark font-medium focus:border-brand-green focus:ring-0 outline-none appearance-none bg-white"
            >
              <option>None</option>
              <option>Vanilla Syrup</option>
              <option>Caramel Syrup</option>
              <option>Classic Syrup</option>
              <option>Hazelnut Syrup</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sticky Add to Cart (Mobile & Desktop) */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] p-4 z-40">
        <div className="max-w-[800px] mx-auto flex items-center justify-between">
          <div className="hidden sm:block">
            <div className="font-bold text-lg text-brand-dark">${(product.price + (size === "Venti" ? 0.5 : size === "Tall" ? -0.5 : 0)).toFixed(2)}</div>
            <div className="text-sm text-gray-500">200 ★ Stars</div>
          </div>
          <Button variant="primary" size="lg" className="w-full sm:w-auto px-12" onClick={handleAddToCart}>
            Add to Order
          </Button>
        </div>
      </div>

    </div>
  );
}
