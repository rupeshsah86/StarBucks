import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Coffee, Heart, Clock, Settings, CreditCard, Receipt } from "lucide-react";
import Link from "next/link";

export default function AccountPage() {
  const recentOrder = products[0];
  const favoriteDrink = products[1];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
        
        {/* Account Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <h1 className="text-3xl font-bold text-brand-dark mb-8">Account</h1>
          <nav className="flex flex-col gap-2">
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg bg-white shadow-sm border border-brand-green/20 text-brand-green font-bold">
              <Coffee size={20} /> Dashboard
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm text-gray-600 hover:text-brand-dark transition-all">
              <Receipt size={20} /> Order History
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm text-gray-600 hover:text-brand-dark transition-all">
              <Heart size={20} /> Favorites
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm text-gray-600 hover:text-brand-dark transition-all">
              <CreditCard size={20} /> Payment Methods
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm text-gray-600 hover:text-brand-dark transition-all">
              <Settings size={20} /> Settings
            </Link>
          </nav>
        </aside>

        {/* Dashboard Content */}
        <div className="flex-1 flex flex-col gap-8">
          
          {/* Welcome Card */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-brand-dark mb-2">Good morning, Alex</h2>
            <p className="text-gray-600">You are a Gold member with 310 Stars. Your next reward is waiting!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 1-Tap Reorder (CRO feature) */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 text-brand-dark font-bold mb-6">
                <Clock size={20} />
                <h3>Recent Order</h3>
              </div>
              
              <div className="flex gap-4 items-center mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={recentOrder.imageUrl} alt={recentOrder.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">{recentOrder.name}</h4>
                  <p className="text-sm text-gray-500">Grande, Oatmilk, Extra Caramel</p>
                </div>
              </div>
              
              <Button variant="primary" className="w-full">Reorder - $6.25</Button>
            </div>

            {/* Favorites */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between text-brand-dark font-bold mb-6">
                <div className="flex items-center gap-2">
                  <Heart size={20} className="text-brand-green" fill="currentColor" />
                  <h3>Your Favorite</h3>
                </div>
              </div>
              
              <div className="flex gap-4 items-center mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={favoriteDrink.imageUrl} alt={favoriteDrink.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">{favoriteDrink.name}</h4>
                  <p className="text-sm text-gray-500">Venti, No Ice</p>
                </div>
              </div>
              
              <Button variant="outline" className="w-full">Order Favorite</Button>
            </div>
          </div>
        </div>

      </main>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
