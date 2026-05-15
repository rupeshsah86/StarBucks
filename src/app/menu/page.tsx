"use client";

import React, { useState } from "react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { Search, Loader2 } from "lucide-react";

export default function MenuPage() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);

  const handleSearch = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && query.trim()) {
      setIsSearching(true);
      try {
        const res = await fetch("/api/ai/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: query.trim() })
        });
        const data = await res.json();
        setSearchResults(data.results || []);
      } catch (err) {
        console.error("Search Error:", err);
      } finally {
        setIsSearching(false);
      }
    } else if (e.key === 'Enter' && !query.trim()) {
      setSearchResults([]);
    }
  };

  // Group products by category
  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {} as Record<string, typeof products>);

  return (
    <div className="flex flex-col gap-12">
      {/* Menu Header & AI Search Placeholder */}
      <div>
        <h1 className="text-3xl font-bold text-brand-dark mb-6">Menu</h1>
        
        <div className="relative max-w-xl">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            {isSearching ? <Loader2 className="text-brand-green animate-spin" size={20} /> : <Search className="text-gray-400" size={20} />}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearch}
            className="w-full pl-12 pr-4 py-4 bg-gray-100 border-none rounded-full focus:ring-2 focus:ring-brand-green focus:bg-white transition-colors text-brand-dark font-medium placeholder:text-gray-500 placeholder:font-normal"
            placeholder='Ask Gemini: "Something warm and not too sweet" (Press Enter)'
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
            <span className="bg-brand-green/10 text-brand-green text-xs font-bold px-2 py-1 rounded">AI Powered</span>
          </div>
        </div>
      </div>

      {/* Search Results Section */}
      {searchResults.length > 0 && (
        <section className="bg-brand-green/5 p-6 rounded-2xl border border-brand-green/20">
          <h2 className="text-xl font-bold text-brand-dark mb-4">Gemini Found These For You:</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {searchResults.map(res => {
              const product = products.find(p => p.id === res.id);
              if (!product) return null;
              return (
                <div key={res.id} className="relative">
                  <ProductCard {...product} />
                  <div className="px-4 pb-4 pt-1 ml-[112px] -mt-2">
                    <p className="text-sm text-gray-600 italic">"{res.matchReason}"</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Categories */}
      {Object.entries(groupedProducts).map(([category, items]) => (
        <section key={category} id={category.toLowerCase().replace(/\s+/g, '-')} className="scroll-mt-32">
          <h2 className="text-2xl font-bold text-brand-dark mb-6 border-b border-gray-200 pb-4">
            {category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
