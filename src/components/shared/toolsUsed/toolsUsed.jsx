import React from 'react';

const toolsData = [
  { id: 1, name: "PriceLabs", imagePath: "https://i.ibb.co.com/Psm07Fwh/1.png" },
  { id: 2, name: "Wheelhouse", imagePath: "https://i.ibb.co.com/wFZVbyLg/2.png" },
  { id: 3, name: "Beyond Pricing", imagePath: "https://i.ibb.co.com/zhbnPDMb/3.png" },
  { id: 4, name: "Hostfully", imagePath: "https://i.ibb.co.com/sdwJ2MFq/4.png" },
  { id: 5, name: "Guesty For Hosts", imagePath: "https://i.ibb.co.com/zhbnPDMb/3.png" },
  { id: 6, name: "Lodgify", imagePath: "https://i.ibb.co.com/sdwJ2MFq/4.png" },
  { id: 7, name: "Hostfully", imagePath: "https://i.ibb.co.com/MD66qGHZ/5.png" },
  { id: 8, name: "Guesty For Hosts", imagePath: "https://i.ibb.co.com/B5KCY8qB/6.png" },
  { id: 9, name: "Lodgify", imagePath: "https://i.ibb.co.com/MD66qGHZ/5.png" },
];

export default function Tools() {
  return (
    <section className="w-full flex flex-col">
      
     
      <div className="bg-white pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Our <span className="text-[#ed3c6a]">Tools</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
      </div>

      <div className="bg-[#f8f9fa] py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {toolsData.map((tool, index) => (
              <div 
                key={tool.id}
                className={`group bg-white rounded-2xl h-32 md:h-36 flex items-center justify-center p-8 transition-all duration-300 
                  ${index === 0 
                    ? 'shadow-[0_8px_30px_-4px_rgba(237,60,106,0.15)]' 
                    : 'shadow-sm hover:shadow-md'
                  }`}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <img 
                    src={tool.imagePath} 
                    alt={`${tool.name} logo`} 
                    className="max-h-full max-w-full object-contain grayscale-[20%] group-hover:grayscale-0 transition-all duration-300" 
                  />
                  
                  <span className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold opacity-0 group-hover:opacity-10 pointer-events-none">
                    {tool.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}