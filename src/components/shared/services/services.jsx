
'use client';

import React from 'react';

const servicesData = [
  {
    id: 1,
    title: "Manage Property Listings",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconPath: "https://i.ibb.co.com/JFcSrYSc/fi-3176366.png", 
  },
  {
    id: 2,
    title: "Manage Customer Bookings",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconPath: "https://i.ibb.co.com/J64zjnx/fi-1048953.png",
  },
  {
    id: 3,
    title: "Schedule House Cleaning",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconPath: "https://i.ibb.co.com/5gtqcWhK/fi-2954884.png",
  },
  {
    id: 4,
    title: "Monitor Guest Reviews",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconPath: "https://i.ibb.co.com/WNbh4NTT/Layer-13.png",
  },
  {
    id: 5,
    title: "Track & Report Expenses",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconPath: "https://i.ibb.co.com/579198B/Group.png",
  },
  {
    id: 6,
    title: "Guest Inquiry & Support",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconPath: "https://i.ibb.co.com/84m9qgp3/Group-39894.png",
  }
];


const ServiceCard = ({ title, description, iconPath }) => {
  return (
    <div className="bg-white rounded-2xl p-8 border border-pink-100/60 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-lg hover:border-pink-200 transition-all duration-300 flex flex-col items-start text-left">
      
      <div className="mb-6 h-16 w-16">
        
        <img 
          src={iconPath} 
          alt={title} 
          className="h-full w-full object-contain bg-gray-50 rounded-md"
        />
      </div>

      <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 pr-4 leading-tight">
        {title}
      </h3>
      
      <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
        {description}
      </p>
      
      <button className="px-6 py-2 rounded-full border border-[#ed3c6a] text-[#ed3c6a] text-sm font-medium hover:bg-[#ed3c6a] hover:text-white transition-colors">
        Read More
      </button>
    </div>
  );
};

export default function Services() {
  return (
    <section className="py-20 lg:py-28 bg-[#fafbfc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Our <span className="text-[#ed3c6a]">Service</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service) => (
            <ServiceCard 
              key={service.id}
              title={service.title}
              description={service.description}
              iconPath={service.iconPath}
            />
          ))}
        </div>

      </div>
    </section>
  );
}