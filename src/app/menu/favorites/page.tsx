import React from "react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  // Mock favorites
  const favoriteProducts = products.filter(p => p.name.includes("Caramel") || p.name.includes("Mocha"));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-brand-dark mb-2">Favorites</h1>
        <p className="text-gray-600">Your saved drinks and food.</p>
      </div>

      {favoriteProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {favoriteProducts.map((product) => (
            <div key={`fav-${product.id}`} className="relative">
              <div className="absolute top-4 right-4 z-10 text-brand-green bg-white p-2 rounded-full shadow-sm border border-gray-100">
                <Heart size={20} fill="currentColor" />
              </div>
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <Heart size={48} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-bold text-brand-dark mb-2">Save your favorites</h2>
          <p className="text-gray-500">Tap the heart icon on any menu item to save it here for easy ordering.</p>
        </div>
      )}
    </div>
  );
}
