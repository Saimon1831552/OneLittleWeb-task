// src/components/layout/Navbar.tsx

import React from 'react';
import Link from 'next/link';
import { BsArrowRight } from "react-icons/bs";

export default function Header() {
  return (
    <header className="w-full bg-white px-6 md:px-10 py-5 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto flex flex-row items-center justify-between w-full">
        
        <div>
          <Link href="/">
            <img 
              className="w-32 h-11 object-contain" 
              src="https://i.ibb.co.com/39d2BPsj/Google-Logo-wine-1.png" 
              alt="Logo" 
            />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex flex-row items-center justify-center">
          <ul className="flex flex-row items-center justify-center gap-6">
            <li>
              <Link href="/" className="text-base font-medium border-b-2 py-1.5 border-[#ED3C6A] text-gray-900">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-base font-medium hover:border-b-2 py-1.5 border-[#ED3C6A] text-gray-600 hover:text-gray-900 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-base font-medium hover:border-b-2 py-1.5 border-[#ED3C6A] text-gray-600 hover:text-gray-900 transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="text-base font-medium hover:border-b-2 py-1.5 border-[#ED3C6A] text-gray-600 hover:text-gray-900 transition-colors">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-base font-medium hover:border-b-2 py-1.5 border-[#ED3C6A] text-gray-600 hover:text-gray-900 transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/resources" className="text-base font-medium hover:border-b-2 py-1.5 border-[#ED3C6A] text-gray-600 hover:text-gray-900 transition-colors">
                Resources
              </Link>
            </li>
          </ul>
        </div> 

     
        <div>
          <Link 
            href="/schedule" 
            className="bg-[#ED3C6A] text-sm text-white px-5 py-2.5 rounded-md hover:bg-[#d9355f] transition-colors flex items-center gap-2 font-medium"
          >
            Schedule A Meeting <BsArrowRight className="text-lg" />
          </Link>
        </div>         
      </nav>
    </header>
  );
}