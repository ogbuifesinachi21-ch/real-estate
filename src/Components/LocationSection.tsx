import { GraduationCap, Hospital, MapPin, ShoppingBag, Train } from 'lucide-react';
//import React from 'react'
import mapcontainer from '../assets/Map Container.png'

type NearbyPlace = {
  id: number;
  icon: React.ReactNode;
  name: string;
  distance: string;
  time: string;
}

function LocationSection() {

    const nearbyPlaces: NearbyPlace[] = [
  {
    id: 1,
    icon: <GraduationCap size={18} />,
    name: "Greenfield International School",
    distance: "2.1 km",
    time: "5 min drive"
  },
  {
    id: 2,
    icon: <ShoppingBag size={18} />,
    name: "Selhurst Mall & Lifestyle Center",
    distance: "3.4 km",
    time: "10 min drive"
  },
  {
    id: 3,
    icon: <Hospital size={18} />,
    name: "Royal Care Hospital",
    distance: "4.8 km",
    time: "12 min drive"
  },
  {
    id: 4,
    icon: <Train size={18} />,
    name: "Selhurst Central Station",
    distance: "2.7 km",
    time: "8 min drive"
  },
];

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12">
        
        {/* TOP: TEXT + LIST */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* LEFT: TITLE */}
          <div>
            <div className="badge bg-amber-50 text-amber-800 border-amber-200 rounded-full gap-2 mb-4 px-3 py-2">
              <MapPin size={14} /> Strategic location
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-3">
              Discover the <br /> Aruna residence
            </h2>
            
            <p className="text-gray-500 text-sm">
              Serenia Residences, Harmony Street No. 12, <br />
              Selhurst, London, England
            </p>
          </div>

          {/* RIGHT: NEARBY LIST */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2">
            {nearbyPlaces.map((place, i) => (
              <div 
                key={place.id} 
                className={`flex items-center justify-between p-4 ${i!== nearbyPlaces.length - 1? 'border-b border-gray-100' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className="text-gray-400">
                    {place.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">{place.name}</h4>
                    <p className="text-gray-500 text-xs">{place.distance} • {place.time}</p>
                  </div>
                </div>
                <button className="btn btn-ghost btn-sm btn-circle">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM: MAP */}
      <div className="relative w-full h-[400px] md:h-[500px] bg-[#e9e4d9]">
        {/* Use Google Maps, Mapbox, or static image here */}
        <img
          src={mapcontainer}
          alt="Location map"
          className="w-full h-full object-cover"
        />
        
        {/* MAP PINS - positioned absolute */}
        <div className="absolute top-[20%] left-[45%]">
          <div className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center border">
            <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
          </div>
        </div>
        
        <div className="absolute top-[50%] left-[40%]">
          <div className="w-10 h-10 bg-gray-900 rounded-full shadow-lg flex items-center justify-center border-4 border-white">
            <MapPin size={18} className="text-white" />
          </div>
        </div>

        <div className="absolute top-[30%] left-[55%]">
          <div className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center border">
            <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
          </div>
        </div>

        <div className="absolute top-[55%] left-[35%]">
          <div className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center border">
            <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
          </div>
        </div>

        <div className="absolute top-[60%] left-[45%]">
          <div className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center border">
            <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LocationSection