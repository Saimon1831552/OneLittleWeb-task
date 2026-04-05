'use client';

import React, { useState } from 'react';

const pricingPlans = [
  {
    name: "Freebie",
    description: "Ideal for individuals who need quick access to basic features.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    isHighlighted: false,
    features: [
      { text: "20,000+ of PNG & SVG graphics", included: true },
      { text: "Access to 100 million stock images", included: true },
      { text: "Upload custom icons and fonts", included: false },
      { text: "Unlimited Sharing", included: false },
      { text: "Upload graphics & video in up to 4k", included: false },
      { text: "Unlimited Projects", included: false },
      { text: "Instant Access to our design system", included: false },
      { text: "Create teams to collaborate on designs", included: false },
    ],
  },
  {
    name: "Professional",
    description: "Ideal for individuals who who need advanced features and tools for client work.",
    monthlyPrice: 25,
    yearlyPrice: 19, 
    isHighlighted: true,
    features: [
      { text: "20,000+ of PNG & SVG graphics", included: true },
      { text: "Access to 100 million stock images", included: true },
      { text: "Upload custom icons and fonts", included: true },
      { text: "Unlimited Sharing", included: true },
      { text: "Upload graphics & video in up to 4k", included: true },
      { text: "Unlimited Projects", included: true },
      { text: "Instant Access to our design system", included: false },
      { text: "Create teams to collaborate on designs", included: false },
    ],
  },
  {
    name: "Enterprise",
    description: "Ideal for businesses who need personalized services and security for large teams.",
    monthlyPrice: 100,
    yearlyPrice: 75, 
    isHighlighted: false,
    features: [
      { text: "20,000+ of PNG & SVG graphics", included: true },
      { text: "Access to 100 million stock images", included: true },
      { text: "Upload custom icons and fonts", included: true },
      { text: "Unlimited Sharing", included: true },
      { text: "Upload graphics & video in up to 4k", included: true },
      { text: "Unlimited Projects", included: true },
      { text: "Instant Access to our design system", included: true },
      { text: "Create teams to collaborate on designs", included: true },
    ],
  }
];

const CheckIcon = ({ isHighlighted, included }) => {
  if (!included && !isHighlighted) {
    return (
      <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 text-gray-500 mt-0.5">
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
    );
  }
  if (!included && isHighlighted) {
    return (
      <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-white text-[#ed3c6a] mt-0.5">
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
    );
  }
  
  return (
    <div className={`flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full mt-0.5 ${isHighlighted ? 'bg-white text-[#ed3c6a]' : 'bg-pink-100 text-[#ed3c6a]'}`}>
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>
  );
};

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Airbnb Assistant <span className="text-[#ed3c6a]">pricing</span>
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Choose a plan that&apos;s right for you</p>

          <div className="flex items-center justify-center gap-4 relative">
            <span className={`text-sm font-medium ${!isYearly ? 'text-gray-900' : 'text-gray-500'}`}>Pay Monthly</span>
            
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300 transition-colors focus:outline-none"
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isYearly ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
            
            <span className={`text-sm font-medium ${isYearly ? 'text-gray-900' : 'text-gray-500'}`}>Pay Yearly</span>

            <div className="absolute left-[55%] -top-4 md:left-[58%] lg:left-[65%] hidden md:block">
              <svg width="80" height="40" viewBox="0 0 100 50" fill="none" className="text-[#ed3c6a] overflow-visible">
                <path d="M5 25 Q 30 5, 50 25 T 90 40" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <path d="M5 25 L 15 15 M 5 25 L 15 35" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
              </svg>
              <span className="absolute top-8 left-20 text-[#ed3c6a] text-sm font-medium whitespace-nowrap">Save 25%</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {pricingPlans.map((plan, index) => (
            <div 
              key={index}
              className={`rounded-2xl p-8 flex flex-col transition-all duration-300
                ${plan.isHighlighted 
                  ? 'bg-[#ed3c6a] text-white shadow-xl scale-105' 
                  : 'bg-white text-gray-900 border border-pink-100 shadow-sm hover:shadow-md'
                }`}
            >
              <h3 className={`text-2xl font-bold mb-3 ${plan.isHighlighted ? 'text-white' : 'text-gray-900'}`}>
                {plan.name}
              </h3>
              
              <p className={`text-sm mb-8 ${plan.isHighlighted ? 'text-pink-100' : 'text-gray-500'}`}>
                {plan.description}
              </p>

              <div className="mb-8">
                <span className="text-5xl font-extrabold tracking-tight">
                  ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className={`text-sm ml-2 ${plan.isHighlighted ? 'text-pink-100' : 'text-gray-500'}`}>
                  / Month
                </span>
              </div>

              <button 
                className={`w-full py-3 px-4 rounded-md font-medium transition-colors mb-8
                  ${plan.isHighlighted 
                    ? 'bg-white text-[#ed3c6a] hover:bg-gray-50' 
                    : 'bg-white border border-[#ed3c6a] text-[#ed3c6a] hover:bg-pink-50'
                  }`}
              >
                Get Started Now
              </button>

              <ul className="flex flex-col gap-4 flex-grow">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <CheckIcon isHighlighted={plan.isHighlighted} included={feature.included} />
                    <span className={`text-sm ${
                      plan.isHighlighted 
                        ? 'text-white' 
                        : (feature.included ? 'text-gray-700' : 'text-gray-400')
                    }`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}