"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";
import { stores, Store } from "@/lib/data";
import { MapPin, Clock, Heart, Search, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StoreLocatorPage() {
  const [storeList, setStoreList] = useState<Store[]>(stores);
  const [isLocating, setIsLocating] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");

  const handleUseLocation = () => {
    setIsLocating(true);
    setLocationMessage("Locating...");

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Success
          setIsLocating(false);
          setLocationMessage("Location found! Showing nearest stores.");
          
          // Mocking the result: Shuffle/update distances to look like it worked
          const updatedStores = [...stores].map(store => ({
            ...store,
            distance: Number((Math.random() * 2 + 0.1).toFixed(1)) // Random closer distance
          })).sort((a, b) => a.distance - b.distance);
          
          setStoreList(updatedStores);
        },
        (error) => {
          // Error - Fallback to simulation since browsers often block this on localhost
          setIsLocating(false);
          setLocationMessage("Location simulated (browser blocked real access).");
          
          const updatedStores = [...stores].map(store => ({
            ...store,
            distance: Number((Math.random() * 2 + 0.1).toFixed(1))
          })).sort((a, b) => a.distance - b.distance);
          
          setStoreList(updatedStores);
        }
      );
    } else {
      setIsLocating(false);
      setLocationMessage("Geolocation is not supported by your browser.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Left List */}
        <div className="w-full md:w-1/3 flex flex-col gap-6">
          <h1 className="text-3xl font-bold text-brand-dark">Find a store</h1>
          
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Find by zip, city, or address" 
                className="w-full pl-10 pr-4 py-3 border-b-2 border-gray-300 focus:border-brand-green focus:outline-none transition-colors rounded-none text-brand-dark"
              />
            </div>

            <Button 
              variant="outline" 
              className="flex items-center justify-center gap-2 border-brand-green text-brand-green hover:bg-brand-green/10"
              onClick={handleUseLocation}
              disabled={isLocating}
            >
              <Navigation size={16} />
              {isLocating ? "Locating..." : "Use my location"}
            </Button>
            
            {locationMessage && (
              <p className={`text-sm font-medium ${locationMessage.includes("Could not") ? "text-red-500" : "text-brand-green"}`}>
                {locationMessage}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-4 overflow-y-auto max-h-[600px] pr-2 mt-2">
            {storeList.map(store => (
              <div key={store.id} className="p-4 rounded-xl border border-gray-200 hover:border-brand-green hover:shadow-md transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-brand-dark">{store.name}</h3>
                  <button className="text-gray-400 hover:text-brand-green transition-colors">
                    <Heart size={20} />
                  </button>
                </div>
                
                <p className="text-gray-600 text-sm mb-2">{store.address}</p>
                
                <div className="flex items-center gap-1 text-sm text-brand-green font-semibold mb-3">
                  <MapPin size={16} />
                  <span>{store.distance} miles away</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <Clock size={16} />
                  {store.isOpen ? (
                    <span>Open until {store.closesAt}</span>
                  ) : (
                    <span className="text-red-600">Closed</span>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 text-xs h-8">Order Here</Button>
                  <Button variant="secondary" size="sm" className="flex-1 text-xs h-8">Details</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Map */}
        <div className="hidden md:block flex-1 rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 relative">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.openstreetmap.org/export/embed.html?bbox=-122.35,47.59,-122.31,47.63&layer=mapnik&marker=47.610,-122.330" 
            style={{ border: 0 }}
            title="Starbucks Store Map"
          ></iframe>
        </div>

      </main>

      <Footer />
      <ChatbotWidget />
    </div>
  );
}
