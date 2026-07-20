import { Minus, Plus } from 'lucide-react';
import React, { useState } from 'react'
import image20 from '../assets/Image (20).png'


  type FacilityItem = {
  id: string;
  name: string;
  description: string;
  image?: string;
};

type Cluster = {
  id: string;
  name: string;
  facilities: FacilityItem[];
};

function ExclusiveFacility() {

  

const clusters: Cluster[] = [
  {
    id: "liora",
    name: "Liora estate",
    facilities: [
      {
        id: "liora-1",
        name: "Infinity Swimming Pool",
        description: "A stylish pool that blends seamlessly with the horizon, offering breathtaking scenic views. It's designed for both relaxation and leisure swims, creating a great serene atmosphere where you can unwind and enjoy moments of tranquility.",
        image: image20,
      },
      { id: "liora-2", name: "Residents' Lounge & Coffee Corner", description: "A cozy space for residents to relax and socialize." },
      { id: "liora-3", name: "Children's Creative Playground", description: "Safe and engaging play area for kids." },
      { id: "liora-4", name: "Private Jogging Loop", description: "Scenic jogging path within the estate." },
    ],
  },
  {
    id: "nava",
    name: "Nava heights",
    facilities: [
      { id: "nava-1", name: "Sky Deck Viewing Terrace", description: "Panoramic views of the city skyline." },
      { id: "nava-2", name: "Rooftop Yoga & Wellness Area", description: "Peaceful space for wellness activities." },
      { id: "nava-3", name: "Indoor Gym & Fitness Studio", description: "Fully equipped modern gym." },
      { id: "nava-4", name: "BBQ & Outdoor Dining Pavilion", description: "Perfect for gatherings and events." },
    ],
  },
  {
    id: "aruna",
    name: "Aruna residence",
    facilities: [
      { id: "aruna-1", name: "Central Playground with Smart Play Equipment", description: "Interactive play equipment for children." },
      { id: "aruna-2", name: "Multipurpose Community Hall", description: "Space for events and gatherings." },
      { id: "aruna-3", name: "Mini Market & Daily Needs Kiosk", description: "Convenience store within the residence." },
      { id: "aruna-4", name: "Cycling Track", description: "Dedicated track for cycling enthusiasts." },
    ],
  },
  {
    id: "velora",
    name: "Velora park",
    facilities: [
      { id: "velora-1", name: "Basketball Court", description: "Full-size court for sports." },
      { id: "velora-2", name: "Skate & Roller Park", description: "Dedicated area for skating." },
      { id: "velora-3", name: "Open Green Amphitheater", description: "Outdoor venue for events." },
      { id: "velora-4", name: "Community Garden Plots", description: "Garden spaces for residents." },
    ],
  },
  {
    id: "seraya",
    name: "Seraya grove",
    facilities: [
      { id: "seraya-1", name: "Exclusive Clubhouse", description: "Private clubhouse for residents." },
      { id: "seraya-2", name: "Reading Pavilion & Library Corner", description: "Quiet space for reading." },
      { id: "seraya-3", name: "Pet-Friendly Park", description: "Park designed for pets and owners." },
      { id: "seraya-4", name: 'Outdoor Swimming Pool with Kids" Splash Area', description: "Pool with dedicated kids area." },
    ],
  },
];


  const [openItem, setOpenItem] = useState<string>("liora-1"); // default open first item

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? "" : id);
  };

  const activeFacility = clusters
    .flatMap(c => c.facilities)
    .find(f => f.id === openItem);
  return (
    <section className="w-full bg-white py-16 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between mb-12">
          <h2 className="text-3xl font-semibold text-black">
            Exclusive facilities <br /> in each cluster
          </h2>
          <p className="text-sm text-gray-500 max-w-sm mt-4 md:mt-0 md:text-right">
            Every cluster is thoughtfully designed with its own set of facilities, 
            ensuring comfort and convenience for residents in every neighborhood
          </p>
        </div>

        {/* Clusters */}
        <div className="space-y-12">
          {clusters.map((cluster) => (
            <div key={cluster.id} className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Left: Cluster Name */}
              <h3 className="text-xl font-medium text-black">{cluster.name}</h3>

              {/* Right: Facilities List */}
              <div className="md:col-span-2 space-y-0">
                {cluster.facilities.map((facility) => (
                  <div key={facility.id} className="border-b border-gray-200">
                    <button
                      onClick={() => toggleItem(facility.id)}
                      className="w-full flex justify-between items-center py-4 text-left"
                    >
                      <span className="text-sm font-medium text-black">{facility.name}</span>
                      {openItem === facility.id ? <Minus size={16} /> : <Plus size={16} />}
                    </button>

                    {/* Accordion Content */}
                    {openItem === facility.id && (
                      <div className="pb-6">
                        {facility.image && (
                          <img
                            src={facility.image}
                            alt={facility.name}
                            className="w-full h-64 object-cover rounded-md mb-3"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                          />
                        )}
                        <p className="text-sm text-gray-600">{facility.description}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default ExclusiveFacility