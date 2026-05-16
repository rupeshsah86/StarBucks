import React from "react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PreviousPage() {
  // Mock previous orders
  const previousProducts = products.slice(2, 5);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-brand-dark mb-2">Previous Orders</h1>
        <p className="text-gray-600">Quickly reorder your recent favorites.</p>
      </div>

      {previousProducts.length > 0 ? (
        <div className="space-y-6">
          {previousProducts.map((product, idx) => (
            <div key={`prev-${product.id}-${idx}`} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="text-brand-green bg-brand-green/10 p-3 rounded-full hidden sm:block">
                  <Clock size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-brand-dark text-lg">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">Ordered on {new Date().toLocaleDateString()} • Grande</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-medium bg-gray-100 text-gray-700 px-2 py-1 rounded">Extra shot</span>
                    <span className="text-xs font-medium bg-gray-100 text-gray-700 px-2 py-1 rounded">No foam</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                <div className="font-bold text-brand-dark text-lg">${product.price.toFixed(2)}</div>
                <Button variant="primary">Reorder</Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <Clock size={48} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-bold text-brand-dark mb-2">No previous orders</h2>
          <p className="text-gray-500">When you order, your recent items will appear here.</p>
        </div>
      )}
    </div>
  );
}
