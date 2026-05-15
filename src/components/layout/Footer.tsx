import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 pt-12 pb-8 mt-auto">
      <div className="max-w-[1280px] mx-auto px-4">
        
        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-bold text-brand-dark mb-6 text-lg">About Us</h3>
            <ul className="flex flex-col gap-4 text-gray-500 text-sm">
              <li><Link href="#" className="hover:text-brand-dark">Our Company</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Our Coffee</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Stories and News</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Starbucks Archive</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Customer Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-brand-dark mb-6 text-lg">Careers</h3>
            <ul className="flex flex-col gap-4 text-gray-500 text-sm">
              <li><Link href="#" className="hover:text-brand-dark">Culture and Values</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Inclusion, Diversity, and Equity</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">College Achievement Plan</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">U.S. Careers</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">International Careers</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-brand-dark mb-6 text-lg">Social Impact</h3>
            <ul className="flex flex-col gap-4 text-gray-500 text-sm">
              <li><Link href="#" className="hover:text-brand-dark">People</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Planet</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Environmental and Social Impact Reporting</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-brand-dark mb-6 text-lg">For Business Partners</h3>
            <ul className="flex flex-col gap-4 text-gray-500 text-sm">
              <li><Link href="#" className="hover:text-brand-dark">Landlord Support Center</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Suppliers</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Corporate Gift Card Sales</Link></li>
              <li><Link href="#" className="hover:text-brand-dark">Office and Foodservice Coffee</Link></li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-200 mb-8" />

        {/* Social Icons & Legal */}
        <div className="flex flex-col gap-6">
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-dark">
            <li><Link href="#" className="hover:underline">Privacy Notice</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="#" className="hover:underline">Terms of Use</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="#" className="hover:underline">Do Not Share My Personal Information</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="#" className="hover:underline">CA Supply Chain Act</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="#" className="hover:underline">Cookie Preferences</Link></li>
          </ul>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Starbucks Coffee Company. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
