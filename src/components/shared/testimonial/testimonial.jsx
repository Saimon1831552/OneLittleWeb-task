"use client";

import React from 'react';

const reviewsData = [
  {
    id: 1,
    name: "Jenny Wilson",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 4,
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    isActive: false,
  },
  {
    id: 2,
    name: "Esther Howard",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 4,
    avatar: "https://randomuser.me/api/portraits/men/46.jpg",
    isActive: true, 
  },
  {
    id: 3,
    name: "Robert Fox",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 4,
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    isActive: false,
  }
];

const StarRating = ({ rating }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => (
        <svg
          key={index}
          className={`w-4 h-4 ${index < rating ? 'text-[#ffb800]' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Check Our Clients <span className="text-[#ed3c6a]">Review</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 relative w-full lg:w-[120%] lg:-ml-[10%]">
          {reviewsData.map((review) => (
            <div 
              key={review.id} 
              className={`flex flex-col sm:flex-row items-center sm:items-start gap-6 p-8 rounded-[2rem] w-full max-w-2xl transition-all duration-300
                ${review.isActive 
                  ? 'bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] z-10 lg:scale-110 border border-gray-50' 
                  : 'bg-[#f8f9fa] z-0'
                }
              `}
            >
              <div className="flex-shrink-0">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className={`w-24 h-24 rounded-full object-cover shadow-sm ${review.isActive ? 'ring-4 ring-pink-50' : ''}`}
                />
              </div>

              <div className="flex flex-col text-center sm:text-left">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {review.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {review.text}
                </p>
                
                <div className="flex justify-center sm:justify-start mt-auto">
                  <StarRating rating={review.rating} />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}