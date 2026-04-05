"use client";

import React, { useState } from 'react';

const faqData = [
  {
    id: 1,
    question: "Is there a free trial available?",
    answer: "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible."
  },
  {
    id: 2,
    question: "Can I change my plan later?",
    answer: "Absolutely. You can upgrade or downgrade your plan at any time from your account settings. Prorated charges or credits will automatically be applied to your next billing cycle."
  },
  {
    id: 3,
    question: "What is your cancellation policy?",
    answer: "We understand things change. You can cancel your subscription at any time without penalty. You will continue to have access to your account until the end of your current billing period."
  },
  {
    id: 4,
    question: "Can other info be added to an invoice?",
    answer: "Yes, you can add custom information such as your company's VAT number, physical address, or specific purchase order numbers to your invoices from the billing dashboard."
  },
  {
    id: 5,
    question: "How does billing work?",
    answer: "We bill automatically on a monthly or annual basis depending on the plan you select. You will receive an email receipt immediately after every successful transaction."
  },
  {
    id: 6,
    question: "How do I change my account email?",
    answer: "You can easily update your email address, password, and other personal information by navigating to the 'Profile' section within your account settings."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        
        <div className="bg-[#f8f9fa] rounded-[2rem] p-8 md:p-12 lg:p-16 mb-8">

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Frequently asked <span className="text-[#ed3c6a]">questions</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg">
              Everything you need to know about the product and billing.
            </p>
          </div>

          <div className="flex flex-col">
            {faqData.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div 
                  key={faq.id} 
                  className={`border-t border-pink-100/60 py-6 ${index === faqData.length - 1 ? 'border-b' : ''}`}
                >
                  <button 
                    onClick={() => toggleFAQ(index)}
                    className="flex justify-between items-center w-full text-left group focus:outline-none"
                  >
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#ed3c6a] transition-colors pr-8">
                      {faq.question}
                    </h3>
                    
                    <div className="flex-shrink-0 text-[#ed3c6a]">
                      {isOpen ? (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                          <circle cx="12" cy="12" r="10" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8" />
                        </svg>
                      ) : (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                          <circle cx="12" cy="12" r="10" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8m-4-4h8" />
                        </svg>
                      )}
                    </div>
                  </button>

                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-gray-500 text-base leading-relaxed pr-8 md:pr-12">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

       
        <div className="bg-[#f8f9fa] rounded-[2rem] p-8 md:p-12 text-center flex flex-col items-center">
          
         
          <div className="flex justify-center -space-x-3 mb-6">
            <img 
              className="w-12 h-12 rounded-full border-2 border-white object-cover" 
              src="https://randomuser.me/api/portraits/men/32.jpg" 
              alt="Support Team Member 1" 
            />
            <img 
              className="w-12 h-12 rounded-full border-2 border-white object-cover z-10 -mt-2 shadow-sm" 
              src="https://randomuser.me/api/portraits/women/44.jpg" 
              alt="Support Team Member 2" 
            />
            <img 
              className="w-12 h-12 rounded-full border-2 border-white object-cover" 
              src="https://randomuser.me/api/portraits/women/68.jpg" 
              alt="Support Team Member 3" 
            />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-3">
            Still have Questions?
          </h3>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Can&#39;t find the answer you&apos;re looking for? Please chat to our friendly team.
          </p>

          <button className="px-8 py-3 bg-[#ed3c6a] hover:bg-[#d9355f] text-white font-medium rounded-md transition-colors shadow-sm hover:shadow-md">
            Get in touch
          </button>
          
        </div>

      </div>
    </section>
  );
}