//import React from 'react'
import { BedDouble, DoorOpen, Square, Home, Wind, Zap, ChevronRight } from "lucide-react";
import Imagecontainer from '../assets/Image Container.png'
import aruna from '../assets/aruna.png'

function ArunaResidence() {

    const specs = [
    { icon: <BedDouble size={18} />, label: "Bedrooms", value: "2-4 bedroom options" },
    { icon: <DoorOpen size={18} />, label: "Wall", value: "Lightweight bricks, plaster, paint" },
    { icon: <Square size={18} />, label: "Floor", value: "60x60 granite floor" },
    { icon: <Home size={18} />, label: "Roof", value: "Lightweight steel frame" },
    { icon: <Wind size={18} />, label: "Door/Windows", value: "Solid wood & aluminum" },
    { icon: <Zap size={18} />, label: "Electricity Supply", value: "2200 VA" },
  ];

  return (
    <div className="bg-white w-full">
      
      {/* SECTION 1: HERO IMAGE */}
      <div className="relative w-full">
        <img 
          src={Imagecontainer}
          alt="Aruna Residence" 
          className="w-full h-[450px] md:h-[550px] object-cover"
        />

        {/* WHITE CARD OVERLAY - This is the exact layout from your screenshot */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 w-[90%] max-w-6xl">
          <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* LEFT: Title + Breadcrumb + Price */}
              <div>
                {/* Breadcrumbs */}
                <div className="text-xs text-gray-500 breadcrumbs mb-3">
                  <ul>
                    <li><a>All clusters</a></li> 
                    <li className="text-gray-900 font-medium">Aruna residence</li>
                  </ul>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Aruna residence</h1>
                <p className="text-sm text-gray-500 mt-2">
                  Start from <span className="font-bold text-gray-900">$85,000</span>
                </p>
              </div>

              {/* RIGHT: Specs with Icons */}
              <div className="border-t lg:border-t-0 lg:border-l border-gray-200 lg:pl-8 pt-6 lg:pt-0">
                <div className="grid grid-cols-1 gap-3">
                  {specs.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 text-sm">
                      <span className="text-gray-400">{item.icon}</span>
                      <p className="text-gray-600">
                        <span className="font-semibold text-gray-800">{item.label}:</span> {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* SPACER so content doesn't hide under the overlapping card */}
      <div className="h-32 md:h-40"></div>

      {/* SECTION 2: SECOND IMAGE */}
      <div className="w-full px-4 md:px-8 ">
        <img 
          src={aruna} 
          alt="Aruna Residence 2" 
          className="w-287 h-10 mx-auto md:h-[450px] object-cover rounded-lg"
        />
      </div>

      {/* SECTION 3: DESCRIPTION CENTER */}
      <div className="max-w-3xl mx-auto text-center px-4 md:px-8 py-16">
        
        {/* Tag with daisyUI badge */}
        <div className="flex justify-center mb-4">
          <div className="badge badge-warning bg-amber-50 text-amber-700 border-amber-200 font-medium gap-1">
            The modern comfort
          </div>
        </div>

        {/* Description */}
        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 leading-relaxed">
          Aruna Residence offers modern residences with an elegant touch, designed <span className='text-gray-600'> to provide 
          maximum comfort for families. With functional layouts, optimal natural lighting, 
          and high-quality materials.</span>
        </h2>

        {/* Button with daisyUI */}
        <button className="btn btn-ghost btn-sm mt-6 text-gray-700 hover:text-primary hover:bg-gray-100">
          Request brochure <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default ArunaResidence