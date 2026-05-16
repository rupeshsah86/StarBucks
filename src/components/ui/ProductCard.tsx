import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";

export interface ProductCardProps {
  id: string;
  name: string;
  calories?: number;
  imageUrl?: string;
}

export function ProductCard({ id, name, calories, imageUrl }: ProductCardProps) {
  // Using a placeholder image if none provided
  const imgSrc = imageUrl || `https://placehold.co/400x400/00704A/FFF?text=${encodeURIComponent(name.charAt(0))}`;

  return (
    <Link href={`/menu/product/${id}`} className="group flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
      <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
        <Image 
          src={imgSrc} 
          alt={name}
          fill
          sizes="96px"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex flex-col justify-center flex-1">
        <h4 className="font-semibold text-brand-dark text-lg mb-1">{name}</h4>
        {calories && (
          <span className="text-gray-500 text-sm">{calories} calories</span>
        )}
      </div>
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors">
          <Plus size={20} />
        </div>
      </div>
    </Link>
  );
}
