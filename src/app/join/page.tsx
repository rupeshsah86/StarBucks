"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/userStore";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

export default function JoinPage() {
  const router = useRouter();
  const login = useUserStore((state) => state.login);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(firstName, lastName, email);
    router.push("/account");
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      <main className="flex-1 w-full max-w-[500px] mx-auto px-4 py-16 flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-black mb-4 text-center tracking-tight">Create an account</h1>
        <p className="text-center text-gray-600 mb-8 font-medium">STARBUCKS® REWARDS</p>
        <p className="text-center text-gray-500 text-sm mb-8">Join Starbucks Rewards to earn Stars for free food and drinks, any way you pay. Get access to mobile ordering, a birthday Reward, and more.</p>
        
        <form onSubmit={handleSubmit} className="w-full space-y-8">
          <div>
            <p className="text-sm font-bold text-black mb-4">* indicates required field</p>
            <h2 className="text-xl font-extrabold text-black mb-4">Personal Information</h2>
          </div>
          
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="* First name" 
              className="w-full px-4 py-4 rounded-xl border-2 border-gray-300 text-brand-dark font-medium focus:border-brand-green focus:ring-0 outline-none bg-white transition-colors placeholder:text-gray-500 placeholder:font-normal"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input 
              type="text" 
              placeholder="* Last name" 
              className="w-full px-4 py-4 rounded-xl border-2 border-gray-300 text-brand-dark font-medium focus:border-brand-green focus:ring-0 outline-none bg-white transition-colors placeholder:text-gray-500 placeholder:font-normal"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-black mb-4 mt-8">Account Security</h2>
          </div>
          
          <div className="space-y-4">
            <input 
              type="email" 
              placeholder="* Email address" 
              className="w-full px-4 py-4 rounded-xl border-2 border-gray-300 text-brand-dark font-medium focus:border-brand-green focus:ring-0 outline-none bg-white transition-colors placeholder:text-gray-500 placeholder:font-normal"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input 
              type="password" 
              placeholder="* Password" 
              className="w-full px-4 py-4 rounded-xl border-2 border-gray-300 text-brand-dark font-medium focus:border-brand-green focus:ring-0 outline-none bg-white transition-colors placeholder:text-gray-500 placeholder:font-normal"
              required
            />
          </div>

          <div className="flex flex-col gap-4 text-sm text-gray-600 font-medium">
            <div className="flex items-start gap-3">
              <input type="checkbox" id="terms" className="w-5 h-5 accent-brand-green mt-1 flex-shrink-0" required />
              <label htmlFor="terms">
                * I agree to the <a href="#" className="text-brand-green hover:underline">Starbucks® Rewards Terms</a> and the <a href="#" className="text-brand-green hover:underline">Starbucks Card Terms</a> and have read the <a href="#" className="text-brand-green hover:underline">Starbucks Privacy Statement</a>.
              </label>
            </div>
          </div>
          
          <div className="flex flex-col items-center pt-8">
            <div className="w-full flex justify-end">
              <button type="submit" className="w-48 py-4 rounded-full bg-[#00704A] text-white font-bold text-lg hover:bg-[#005c3c] shadow-lg transition-all">
                Create account
              </button>
            </div>
          </div>
        </form>

      </main>

      <Footer />
    </div>
  );
}
