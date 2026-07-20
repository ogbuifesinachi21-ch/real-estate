import React, { useState } from 'react'
import image from '../assets/Image.png'
import image14 from '../assets/Image (14).png'
import image15 from '../assets/Image (15).png'
import image16 from '../assets/Image (16).png'
import image18 from '../assets/Image (18).png'
import image19 from '../assets/Image (19).png'
import image20 from '../assets/Image (20).png'



 type Facility = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
};

function GeneralFacility() {


const facilities: Facility[] = [
  {
    id: 1,
    title: "Sports Facilities",
    subtitle: "Tennis courts, basketball courts and multi-purpose fields.",
    image: image14,
  },
  {
    id: 2,
    title: "The Lifestyle Center",
    subtitle: "Gym, spa, and community spaces for residents.",
    image: image15,
  },
  {
    id: 3,
    title: "Children's Playground",
    subtitle: "Safe and modern play areas for all ages.",
    image: image16,
  },
  {
    id: 4,
    title: "Golf central playground",
    subtitle: "A modern residents-only swimming pool with dedicated kids' area and relaxing lounge spaces.",
    image: image, // this is your uploaded golf image
  },
  {
    id: 5,
    title: "Retail & Lifestyle Center",
    subtitle: "Shops, cafes and services within walking distance.",
    image: image18,
  },
  {
    id: 6,
    title: "Cluster clubhouse",
    subtitle: "Private clubhouse for gatherings and events.",
    image: image19,
  },
  {
    id: 7,
    title: "Jogging track",
    subtitle: "Scenic tracks for walking and running.",
    image: image20,
  },
];


  const [active, setActive] = useState<Facility>(facilities[3]); // default to Golf
  return (
     <section className="w-full bg-white py-16 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-black">General facilities</h2>
          <p className="mt-2 text-sm text-gray-500 max-w-md mx-auto">
            Facilities and amenities available in all types of clusters, from Type-A to Type-C
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left: Image + Description */}
          <div className="relative">
            <img
              src={active.image}
              alt={active.title}
              className="w-full h-125 object-cover rounded-lg"
              onError={(e) => {
                // Fallback if image fails to load
                (e.target as HTMLImageElement).src = "/images/placeholder.jpg";
              }}
            />
            <div className="mt-4">
              <h3 className="text-lg font-semibold text-black">{active.title}</h3>
              <p className="text-sm text-gray-600 mt-1 max-w-md">{active.subtitle}</p>
            </div>
          </div>

          {/* Right: List */}
          <div className="flex flex-col">
            {facilities.map((facility) => (
              <button
                key={facility.id}
                onClick={() => setActive(facility)}
                onMouseEnter={() => setActive(facility)} // hover to change
                className={`flex justify-between items-center py-4 border-b border-gray-200 text-left transition-all
                  ${active.id === facility.id? "font-semibold text-black" : "text-gray-400 hover:text-black"}`}
              >
                <span>{facility.title}</span>
                <span className="text-xs">0{facility.id}</span>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default GeneralFacility