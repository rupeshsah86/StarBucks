import React from "react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { Sparkles } from "lucide-react";

export default function FeaturedPage() {
  // Select a few featured items
  const featuredProducts = products.filter(p => p.temperature === 'Iced' || p.category === 'Hot Coffees').slice(0, 6);

  return (
    <div className="flex flex-col gap-8">
      <div className="bg-brand-green/10 p-8 rounded-2xl border border-brand-green/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={120} className="text-brand-green" />
        </div>
        <h1 className="text-3xl font-bold text-brand-dark mb-4 relative z-10">Featured</h1>
        <p className="text-lg text-gray-700 max-w-xl relative z-10">
          Discover our latest creations, seasonal favorites, and recommended pairings curated just for you.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-brand-dark mb-6 border-b border-gray-200 pb-4">
          Seasonal Favorites
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={`feat-${product.id}`} {...product} />
          ))}
        </div>
      </section>
    </div>
  );
}
