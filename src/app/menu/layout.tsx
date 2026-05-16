"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = [
    { name: "Hot Coffees", slug: "hot-coffees" },
    { name: "Hot Teas", slug: "hot-teas" },
    { name: "Hot Drinks", slug: "hot-drinks" },
    { name: "Frappuccino® Blended Beverages", slug: "frappuccino" },
    { name: "Cold Coffees", slug: "cold-coffees" },
    { name: "Iced Teas", slug: "iced-teas" },
    { name: "Cold Drinks", slug: "cold-drinks" },
    { name: "Hot Breakfast", slug: "hot-breakfast" },
    { name: "Bakery", slug: "bakery" },
    { name: "Lunch", slug: "lunch" },
    { name: "Snacks & Sweets", slug: "snacks-sweets" },
  ];

  const pathname = usePathname();

  const isMenu = pathname === "/menu" || pathname.startsWith("/menu/product") || pathname.includes("#");
  const isFeatured = pathname === "/menu/featured";
  const isPrevious = pathname === "/menu/previous";
  const isFavorites = pathname === "/menu/favorites";

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      {/* Sub-nav for Menu/Featured/Previous */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-[1280px] mx-auto px-4 h-14 flex items-center gap-8 font-semibold text-sm">
          <Link href="/menu" className={`${isMenu ? "text-brand-dark border-b-2 border-brand-green" : "text-gray-500 hover:text-brand-dark"} h-full flex items-center`}>
            Menu
          </Link>
          <Link href="/menu/featured" className={`${isFeatured ? "text-brand-dark border-b-2 border-brand-green" : "text-gray-500 hover:text-brand-dark"} h-full flex items-center`}>
            Featured
          </Link>
          <Link href="/menu/previous" className={`${isPrevious ? "text-brand-dark border-b-2 border-brand-green" : "text-gray-500 hover:text-brand-dark"} h-full flex items-center`}>
            Previous
          </Link>
          <Link href="/menu/favorites" className={`${isFavorites ? "text-brand-dark border-b-2 border-brand-green" : "text-gray-500 hover:text-brand-dark"} h-full flex items-center`}>
            Favorites
          </Link>
        </div>
      </div>

      <div className="flex-1 w-full max-w-[1280px] mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <h2 className="font-bold text-lg mb-6 text-brand-dark">Drinks</h2>
          <ul className="flex flex-col gap-4 text-gray-500 text-sm font-medium">
            {categories.slice(0, 7).map(cat => (
              <li key={cat.slug}>
                <Link href={`/menu#${cat.slug}`} className="hover:text-brand-dark">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <h2 className="font-bold text-lg mb-6 mt-8 text-brand-dark">Food</h2>
          <ul className="flex flex-col gap-4 text-gray-500 text-sm font-medium">
            {categories.slice(7).map(cat => (
              <li key={cat.slug}>
                <Link href={`/menu#${cat.slug}`} className="hover:text-brand-dark">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1">
          {children}
        </main>
      </div>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
