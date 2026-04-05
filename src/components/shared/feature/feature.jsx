"use client";

import React from 'react';

export default function HowItWorksAndFeatures() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Getting Started is <span className="text-[#ed3c6a]">Easy</span>
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 px-4 lg:px-12">
            
            <div className="flex flex-col items-center text-center">
              <div className="relative w-full max-w-[280px] h-40 border-2 border-[#1877F2] rounded-xl flex items-center justify-center bg-white shadow-sm mb-6">
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-white border-2 border-[#1877F2] rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-gray-900">01</span>
                </div>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-800">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <line x1="19" y1="8" x2="19" y2="14" className="text-[#ed3c6a]"></line>
                  <line x1="22" y1="11" x2="16" y2="11" className="text-[#ed3c6a]"></line>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 max-w-[200px] leading-tight">
                Add requirements & sign up today
              </h3>
            </div>

            {/* Step 2 (Pink State) */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-full max-w-[280px] h-40 border-2 border-pink-100 rounded-xl flex items-center justify-center bg-white mb-6">
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-white border-4 border-[#ed3c6a] rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-gray-900">02</span>
                </div>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-800">
                  <circle cx="12" cy="5" r="2"></circle>
                  <circle cx="19" cy="10" r="2"></circle>
                  <circle cx="5" cy="10" r="2"></circle>
                  <circle cx="15" cy="18" r="2"></circle>
                  <circle cx="9" cy="18" r="2"></circle>
                  <path d="M12 7v3 M12 10l5-2 M12 10l-5-2 M14 16l-2-3 M10 16l2-3" stroke="#ed3c6a" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 max-w-[220px] leading-tight">
                Connect with your CSM & onboarding team
              </h3>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="relative w-full max-w-[280px] h-40 border-2 border-pink-100 rounded-xl flex items-center justify-center bg-white mb-6">
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-white border-4 border-[#ed3c6a] rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-gray-900">03</span>
                </div>
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-800">
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" className="text-[#ed3c6a]"></path>
                  <line x1="12" y1="10" x2="12" y2="14" className="text-[#ed3c6a]"></line>
                  <line x1="10" y1="12" x2="14" y2="12" className="text-[#ed3c6a]"></line>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 max-w-[200px] leading-tight">
                Meet your STR Assistant next week
              </h3>
            </div>

          </div>
        </div>

       
        <div className="bg-[#fdf3f6] rounded-[2.5rem] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-8 overflow-hidden relative">
          
          {/* Left Text Content */}
          <div className="w-full lg:w-1/2 relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Few Reasons Why you <br /> Choose us?
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Brilliant Client Service",
                "Flexibility & Adaptibility",
                "We make it Personal",
                "We have expart in our team"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-pink-200 flex items-center justify-center text-[#ed3c6a]">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-semibold text-gray-900 text-base">{item}</span>
                </li>
              ))}
            </ul>

            <button className="flex items-center gap-2 px-8 py-3.5 bg-[#ed3c6a] hover:bg-[#d9355f] text-white font-medium rounded-md transition-colors">
              Schedule A Meeting <span>→</span>
            </button>
          </div>

         
          <div className="w-full lg:w-1/2 relative h-[400px] md:h-[500px] flex justify-center items-center">
            
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-[#f8b4c4] rounded-full opacity-60 z-0"></div>

            <div className="relative z-10 w-full h-full flex items-end justify-center">
               <img 
                 src="https://i.ibb.co.com/LzhJ5Yr4/smiling-male-office-worker-1.png" 
                 alt="Professional Agent" 
                 className="max-h-[90%] object-contain"
                 onError={(e) => { e.target.style.display = 'none'; }} 
               />
            </div>

            <div className="absolute top-[15%] left-0 md:-left-12 z-20 bg-white p-2 rounded-xl shadow-xl w-48 hidden md:block">
               <img src="/images/property-card.png" alt="Property Listing" className="w-full rounded-lg" onError={(e) => { e.target.style.display = 'none'; }} />
               <div className="w-full h-16 bg-gray-200 rounded-md mb-2"></div>
               <div className="w-3/4 h-3 bg-gray-200 rounded-full mb-1"></div>
               <div className="w-1/2 h-3 bg-gray-200 rounded-full"></div>
            </div>

            <div className="absolute bottom-[5%] left-[5%] md:-left-4 z-20 bg-white p-3 rounded-xl shadow-xl w-44 hidden md:block">
               <img src="/images/calendar-widget.png" alt="Calendar" className="w-full" onError={(e) => { e.target.style.display = 'none'; }} />
               <div className="grid grid-cols-7 gap-1 text-[8px] text-center text-gray-400">
                  <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>
                  <div className="col-span-7 h-16 bg-gray-100 rounded mt-1"></div>
               </div>
            </div>

            <div className="absolute  top-[30%] right-0 md:-right-8 z-20 bg-white p-3 rounded-xl shadow-xl flex justify-center items-center  md:block">
               <img src="https://i.ibb.co.com/hRrbb9SN/Group-39885.png" alt="Apps" className="w-32" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}