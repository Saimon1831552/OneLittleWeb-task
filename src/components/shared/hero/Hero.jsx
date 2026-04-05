import React from 'react';
import { BsArrowRight } from "react-icons/bs";

const ColoredDot = ({ color, className }) => (
  <div className={`absolute rounded-full size-1.5 ${color} ${className}`}></div>
);

const FloatingIconCard = ({ children, className }) => (
  <div className={`absolute flex items-center justify-center p-3 lg:p-5 rounded-2xl shadow-xl rotate-[-10deg] ${className}`}>
    {children}
  </div>
);

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-20 lg:pt-32">
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-pink-50/50 to-white"></div>
      
      <div className="absolute inset-0 z-0 bg-[size:40px_40px] bg-[image:linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] opacity-[0.3]"></div>

      <ColoredDot color="bg-purple-600" className="left-[10%] top-[25%] lg:top-[20%]" />
      <ColoredDot color="bg-red-500" className="left-[15%] bottom-[40%] lg:bottom-[35%]" />
      <ColoredDot color="bg-teal-400" className="left-[50%] bottom-[25%] lg:bottom-[30%]" />
      <ColoredDot color="bg-yellow-400" className="right-[15%] top-[35%] lg:top-[30%]" />
      <ColoredDot color="bg-blue-800" className="right-[12%] bottom-[30%] lg:bottom-[25%]" />
      <ColoredDot color="bg-teal-400" className="right-[50%] top-[10%]" />
      <ColoredDot color="bg-red-500" className="right-[35%] top-[15%]" />

      <FloatingIconCard className="bg-pink-500 size-16 lg:size-24 left-[8%] lg:left-[12%] top-[18%] lg:top-[20%] z-10">
        <span className="text-4xl lg:text-5xl font-extrabold text-white">a</span>
      </FloatingIconCard>
      
      <FloatingIconCard className="bg-blue-800 size-16 lg:size-24 right-[8%] lg:right-[10%] top-[15%] lg:top-[18%] z-10">
        <span className="text-3xl lg:text-4xl font-extrabold text-white">B.</span>
      </FloatingIconCard>
      
      <FloatingIconCard className="bg-blue-900 size-16 lg:size-24 left-[10%] lg:left-[15%] bottom-[32%] lg:bottom-[25%] z-10">
        <span className="text-4xl lg:text-5xl font-extrabold text-white tracking-tighter">V</span>
      </FloatingIconCard>
      
      <FloatingIconCard className="bg-teal-400 size-16 lg:size-24 right-[12%] lg:right-[15%] bottom-[30%] lg:bottom-[22%] z-10">
        <div className="flex flex-col items-center">
          <div className="border-[3px] border-white size-7 lg:size-10 rounded-full flex items-center justify-center">
            <div className="bg-white size-3 lg:size-4 rounded-full"></div>
          </div>
          <div className="w-6 h-1 bg-white rounded-full mt-1"></div>
        </div>
      </FloatingIconCard>

      <div className="relative z-20 max-w-7xl mx-auto px-4 pb-20 lg:pb-32 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
          Airbnb Assistants For <br />
          Property Management
        </h1>
        
        <p className="mt-6 max-w-2xl text-base md:text-lg text-gray-500 mx-auto leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        
        <div className="mt-10 flex flex-col items-center gap-4">
          <button className="flex items-center gap-2.5 px-8 py-3.5 bg-[#ed3c6a] hover:bg-[#d9355f] text-white font-medium rounded-md transition-colors shadow-lg">
            Schedule A Meeting <BsArrowRight className="text-xl" />
          </button>
          
          <a href="/pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900 underline decoration-gray-400 hover:decoration-gray-700 underline-offset-4 mt-2">
            See Pricing
          </a>
        </div>
      </div>

      {/* Trusted By Logo Band */}
      <div className="relative z-20 w-full bg-[#f8f9fa] py-8 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-sm md:text-base font-bold text-gray-900 mb-8 tracking-wide">
            Trusted by leaders in 50+ industries
          </p>
          
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
            <img src="https://i.ibb.co.com/JFH3NjjD/Capture1.png" alt="Airbnb" className="h-6 md:h-8 object-contain" />
            <img src="https://i.ibb.co.com/BKw3CBjr/Capture2.png" alt="Booking.com" className="h-5  md:h-7 object-contain" />
            <img src="https://i.ibb.co.com/7NxRD1Hs/Capture3.png" alt="Vrbo" className="h-6 md:h-8 object-contain" />
            <img src="https://i.ibb.co.com/hxhQrJcR/Capture4.png" alt="Tripadvisor" className="h-7 md:h-9 object-contain" />
            <img src="https://i.ibb.co.com/9HMQz1Fc/Capture5.png" alt="Agoda" className="h-5 md:h-7 object-contain" />
            <img src="https://i.ibb.co.com/MDS90wzn/Capture6.png" alt="Expedia" className="h-6 md:h-8 object-contain" />
            <img src="https://i.ibb.co.com/NkNy14x/Capture7.png" alt="HomeToGo" className="h-5 md:h-7 object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}