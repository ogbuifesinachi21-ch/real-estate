//import React from 'react'
import { MapPin, Building2, BedDouble, Bath, Car, Layers, Calendar, Rotate3d, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from 'react';
import image11 from '../assets/Image 11.png'
import image12 from '../assets/Image 12.png'
import image13 from '../assets/Image 13.png'


type Spec = { icon: React.ReactNode; label: string; value: string }
type HomeType = {
  id: number;
  name: string;
  available: string;
  desc: string;
  specs: Spec[];
  image: string; 
  thumbnails?: string[]; // optional so it won't break other cards
}



function HomeTypes() {

const homeTypes: HomeType[] = [
  {
    id: 1,
    name: "Aruna Type-A",
    available: "12 Unit available",
    desc: "Compact & efficient living - minimalist housing for practical young families.",
    specs: [
      { icon: <MapPin size={16} />, label: "Land area", value: "2,000 ft²" },
      { icon: <Building2 size={16} />, label: "Building Area", value: "1,200 ft²" },
      { icon: <BedDouble size={16} />, label: "Bedrooms", value: "3 bedrooms" },
      { icon: <Bath size={16} />, label: "Bathrooms", value: "2 bathrooms" },
      { icon: <Car size={16} />, label: "Carport", value: "For 1 car" },
      { icon: <Layers size={16} />, label: "Floors", value: "2 floors" },
    ],
    image: image11,
    thumbnails: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=200",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=200",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=200",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=200",
    ]
  },
  {
    id: 2,
    name: "Aruna Type-B",
    available: "8 Unit available",
    desc: "Spacious & stylish living - perfect for growing families who need more room and modern comfort.",
    specs: [
      { icon: <MapPin size={16} />, label: "Land area", value: "2,500 ft²" },
      { icon: <Building2 size={16} />, label: "Building Area", value: "1,650 ft²" },
      { icon: <BedDouble size={16} />, label: "Bedrooms", value: "4 bedrooms" },
      { icon: <Bath size={16} />, label: "Bathrooms", value: "3 bathrooms" },
      { icon: <Car size={16} />, label: "Carport", value: "For 2 cars" },
      { icon: <Layers size={16} />, label: "Floors", value: "2 floors" },
    ],
    image: image12,
    thumbnails: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=200",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=200",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=200",
      "https://images.unsplash.com/photo-1600566753190-17fe4f17eadd?q=80&w=200",
    ]
  },
  {
    id: 3,
    name: "Aruna Type-C",
    available: "11 Unit available",
    desc: "Premium & elegant living - designed for larger households seeking luxury and comfort.",
    specs: [
      { icon: <MapPin size={16} />, label: "Land area", value: "3,000 ft²" },
      { icon: <Building2 size={16} />, label: "Building Area", value: "2,000 ft²" },
      { icon: <BedDouble size={16} />, label: "Bedrooms", value: "2 bedrooms" },
      { icon: <Bath size={16} />, label: "Bathrooms", value: "1 bathroom" },
      { icon: <Car size={16} />, label: "Carport", value: "For 1 car" },
      { icon: <Layers size={16} />, label: "Floors", value: "2 floors" },
    ],
    image: image13,
    thumbnails: [
      "https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=200",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=200",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=200",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=200",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=200",
    ]
  },
];

const [activeIndex, setActiveIndex] = useState<Record<number, number>>({});

  const getActiveImage = (home: HomeType) => {
    const index = activeIndex[home.id]?? 0;
    return home.thumbnails?.[index]?? home.image; // fallback prevents crash
  }

  const scrollThumbnails = (homeId: number, dir: "left" | "right") => {
    const el = document.getElementById(`thumbs-${homeId}`);
    if (!el) return;
    const scrollAmount = 120;
    el.scrollBy({ left: dir === "left"? -scrollAmount : scrollAmount, behavior: "smooth" });
  }



    return (
        <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-12">
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            Available <br /> home types
          </h2>
          <p className="text-sm text-gray-500 max-w-sm mt-4 md:mt-0 md:text-right">
            Find the type of house that suits your needs in this cluster, use the 360° preview for a better experience. here the types:
          </p>
        </div>

        {/* CARDS */}
        <div className="space-y-8">
          {homeTypes.map((home) => (
            <div key={home.id} className="card bg-white shadow-xl border-gray-100 rounded-2xl p-6 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* LEFT - DETAILS */}
                <div className="flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-3xl font-bold text-gray-900">{home.name}</h3>
                    <div className="badge bg-[#6B7A5F]/10 text-[#6B7A5F] border-none rounded-full px-3 py-3 text-xs font-medium">
                      {home.available}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-6">{home.desc}</p>
                  
                  <div className="divide-y divide-gray-100 flex-1">
                    {home.specs.map((spec, i) => (
                      <div key={i} className="flex items-center justify-between py-4">
                        <div className="flex items-center gap-3 text-gray-600">
                          <span className="text-gray-400">{spec.icon}</span>
                          <span className="text-sm">{spec.label}</span>
                        </div>
                        <div className="font-semibold text-gray-900 text-sm">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-3 mt-8">
                    <button className="btn rounded-full bg-[#6B7A5F] hover:bg-[#5a684f] text-white border-none gap-2 px-6">
                      <Calendar size={16} /> Schedule tour
                    </button>
                    <button className="btn btn-outline rounded-full gap-2 px-6 text-black border-gray-300">
                      <Rotate3d size={16} /> Preview 360°
                    </button>
                  </div>
                </div>

                {/* RIGHT - IMAGE */}
                <div className="relative">
                  <img
                    src={getActiveImage(home)}
                    alt={home.name}
                    className="w-full h-120 object-cover rounded-xl"
                  />

                  {/* THUMBNAILS WITH ARROWS */}
                  {home.thumbnails && home.thumbnails.length > 0 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[92%]">
                      <div className="relative bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg">
                        
                        {/* Left Arrow */}
                        <button 
                          onClick={() => scrollThumbnails(home.id, "left")}
                          className="absolute left-1 top-1/2 -translate-y-1/2 z-10 btn btn-xs btn-circle bg-white border-none shadow"
                        >
                          <ChevronLeft size={14} />
                        </button>

                        {/* Scrollable Thumbnails */}
                        <div 
                          id={`thumbs-${home.id}`}
                          className="flex gap-2 overflow-x-auto scroll-smooth px-6"
                          style={{ scrollbarWidth: 'none' }}
                        >
                          {home.thumbnails.map((thumb, i) => (
                            <img
                              key={i}
                              src={thumb}
                              alt=""
                              onClick={() => setActiveIndex(prev => ({...prev, [home.id]: i}))}
                              className={`w-20 h-16 object-cover rounded-lg cursor-pointer border-2 transition-all flex-shrink-0 ${
                                (activeIndex[home.id]?? 0) === i? 'border-[#6B7A5F] scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                              }`}
                            />
                          ))}
                        </div>

                        {/* Right Arrow */}
                        <button 
                          onClick={() => scrollThumbnails(home.id, "right")}
                          className="absolute right-1 top-1/2 -translate-y-1/2 z-10 btn-xs btn-circle bg-white border-none shadow"
                        >
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>


    )
}

export default HomeTypes