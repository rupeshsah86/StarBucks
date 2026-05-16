"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/userStore";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

export default function SignInPage() {
  const router = useRouter();
  const login = useUserStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login by parsing first part of email
    const name = email.split("@")[0] || "User";
    login(name.charAt(0).toUpperCase() + name.slice(1), "", email);
    router.push("/account");
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      <main className="flex-1 w-full max-w-[500px] mx-auto px-4 py-16 flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-black mb-10 text-center tracking-tight">Sign in or create an account</h1>
        
        <form onSubmit={handleSubmit} className="w-full space-y-6">
          <div>
            <p className="text-sm font-bold text-black mb-1">* indicates required field</p>
          </div>
          
          <div className="space-y-2">
            <input 
              type="email" 
              placeholder="* Username or email address" 
              className="w-full px-4 py-4 rounded-xl border-2 border-gray-300 text-brand-dark font-medium focus:border-brand-green focus:ring-0 outline-none bg-white transition-colors placeholder:text-gray-500 placeholder:font-normal"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <input 
              type="password" 
              placeholder="* Password" 
              className="w-full px-4 py-4 rounded-xl border-2 border-gray-300 text-brand-dark font-medium focus:border-brand-green focus:ring-0 outline-none bg-white transition-colors placeholder:text-gray-500 placeholder:font-normal"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="keep-signed-in" className="w-5 h-5 accent-brand-green" />
            <label htmlFor="keep-signed-in" className="text-gray-700 font-medium">Keep me signed in.</label>
          </div>
          
          <div className="flex flex-col items-center pt-8 space-y-4">
            <button type="submit" className="w-32 py-4 rounded-full bg-[#00704A] text-white font-bold text-lg hover:bg-[#005c3c] shadow-lg transition-all self-end">
              Sign in
            </button>
          </div>
        </form>

        <div className="mt-20 text-center w-full max-w-sm">
          <h2 className="text-sm font-extrabold text-[#00704A] mb-4 tracking-widest uppercase">Join Starbucks® Rewards</h2>
          <p className="text-gray-600 mb-8 font-medium">Join Starbucks Rewards to earn Stars for free food and drinks, any way you pay. Get access to mobile ordering, a birthday Reward, and more.</p>
          <Link href="/join" className="w-full block">
            <button className="w-full py-3 rounded-full border border-black text-black font-semibold hover:bg-black/5 transition-colors">
              Join now
            </button>
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
