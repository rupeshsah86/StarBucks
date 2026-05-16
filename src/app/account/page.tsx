"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/userStore";
import { useCartStore } from "@/store/cartStore";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Coffee, Heart, Clock, Settings, CreditCard, Receipt, ChevronRight } from "lucide-react";

type Tab = "Dashboard" | "Order History" | "Favorites" | "Payment Methods" | "Settings";

export default function AccountPage() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const addItem = useCartStore((state) => state.addItem);
  
  const [activeTab, setActiveTab] = useState<Tab>("Dashboard");

  const recentOrder = products[0];
  const favoriteDrink = products[1];

  const handleReorder = () => {
    addItem({
      product: recentOrder,
      size: "Grande",
      quantity: 1,
      customizations: { milk: "Oatmilk", syrup: "Caramel" },
      itemTotal: 6.25
    });
    router.push("/cart");
  };

  const handleOrderFavorite = () => {
    addItem({
      product: favoriteDrink,
      size: "Venti",
      quantity: 1,
      customizations: { syrup: "None" },
      itemTotal: favoriteDrink.price + 0.5 // mock venti price bump
    });
    router.push("/cart");
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "Order History":
        return (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-brand-dark mb-6">Order History</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                <div>
                  <p className="font-bold text-brand-dark">Today, 8:45 AM</p>
                  <p className="text-gray-500 text-sm mt-1">{recentOrder.name} (Grande)</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-brand-dark">$6.25</p>
                  <button onClick={handleReorder} className="text-brand-green text-sm font-semibold hover:underline mt-1">Reorder</button>
                </div>
              </div>
              <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                <div>
                  <p className="font-bold text-brand-dark">Oct 12, 2:30 PM</p>
                  <p className="text-gray-500 text-sm mt-1">{favoriteDrink.name} (Venti)</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-brand-dark">${(favoriteDrink.price + 0.5).toFixed(2)}</p>
                  <button onClick={handleOrderFavorite} className="text-brand-green text-sm font-semibold hover:underline mt-1">Reorder</button>
                </div>
              </div>
            </div>
          </div>
        );
      case "Favorites":
        return (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-brand-dark mb-6">Your Favorites</h2>
            <div className="flex items-center gap-6 p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={favoriteDrink.imageUrl} alt={favoriteDrink.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-brand-dark text-lg">{favoriteDrink.name}</h4>
                <p className="text-gray-500">Venti, No Ice</p>
              </div>
              <Button variant="primary" onClick={handleOrderFavorite}>Order</Button>
            </div>
          </div>
        );
      case "Payment Methods":
        return (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-brand-dark mb-6">Payment Methods</h2>
            <div className="p-6 border border-brand-green rounded-xl bg-brand-green/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-8 bg-brand-dark rounded flex items-center justify-center text-white text-xs font-bold">VISA</div>
                <div>
                  <p className="font-bold text-brand-dark">Visa ending in 4242</p>
                  <p className="text-sm text-gray-500">Expires 12/28</p>
                </div>
              </div>
              <span className="text-brand-green font-bold text-sm bg-brand-green/10 px-3 py-1 rounded-full">Default</span>
            </div>
            <Button variant="outline" className="mt-6 w-full">Add New Payment Method</Button>
          </div>
        );
      case "Settings":
        return (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-brand-dark mb-6">Account Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl cursor-pointer">
                <div>
                  <p className="font-bold text-brand-dark">Personal Information</p>
                  <p className="text-sm text-gray-500">Update your name and contact info</p>
                </div>
                <ChevronRight className="text-gray-400" />
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl cursor-pointer">
                <div>
                  <p className="font-bold text-brand-dark">Security</p>
                  <p className="text-sm text-gray-500">Change password and 2FA settings</p>
                </div>
                <ChevronRight className="text-gray-400" />
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl cursor-pointer">
                <div>
                  <p className="font-bold text-brand-dark">Notifications</p>
                  <p className="text-sm text-gray-500">Manage email and push preferences</p>
                </div>
                <ChevronRight className="text-gray-400" />
              </div>
            </div>
          </div>
        );
      case "Dashboard":
      default:
        return (
          <>
            {/* Welcome Card */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              <h2 className="text-2xl font-bold text-brand-dark mb-2">Good morning, {user?.firstName || "Alex"}</h2>
              <p className="text-gray-600">You are a Gold member with 310 Stars. Your next reward is waiting!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 1-Tap Reorder */}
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
                
                <Button variant="primary" className="w-full" onClick={handleReorder}>
                  Reorder - $6.25
                </Button>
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
                
                <Button variant="outline" className="w-full" onClick={handleOrderFavorite}>
                  Order Favorite
                </Button>
              </div>
            </div>
          </>
        );
    }
  };

  const navItems = [
    { name: "Dashboard", icon: <Coffee size={20} /> },
    { name: "Order History", icon: <Receipt size={20} /> },
    { name: "Favorites", icon: <Heart size={20} /> },
    { name: "Payment Methods", icon: <CreditCard size={20} /> },
    { name: "Settings", icon: <Settings size={20} /> },
  ] as const;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
        
        {/* Account Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <h1 className="text-3xl font-bold text-brand-dark mb-8">Account</h1>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex items-center gap-3 p-3 rounded-lg w-full text-left transition-all ${
                  activeTab === item.name 
                    ? "bg-white shadow-sm border border-brand-green/20 text-brand-green font-bold" 
                    : "hover:bg-white hover:shadow-sm text-gray-600 hover:text-brand-dark font-medium"
                }`}
              >
                {item.icon} {item.name}
              </button>
            ))}
          </nav>
        </aside>

        {/* Dynamic Content */}
        <div className="flex-1 flex flex-col gap-8">
          {renderTabContent()}
        </div>

      </main>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
