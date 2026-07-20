//import React from 'react'
import { useState } from 'react'
import Mainimage from '../assets/Main Image.png'
import Imagecontainer from '../assets/Image Container 1.png'
import Imagecontainer2 from '../assets/Image Container 2.png'
import Imagecontainer3 from '../assets/Image Container 3.png'
import Imagecontainer4 from '../assets/Image Container 4.png'

type Property = {
  id: number;
  tag: string;
  title: string;
  desc: string;
  features: string[];
  price: number;
  priceLabel: string;
  location: string;
  image: string;
}

function PropertyList() {

   const [location, setLocation] = useState("All location");
  const [price, setPrice] = useState("All price");
  const [search, setSearch] = useState("");

  // 2. DATA - matches your screenshot
  const properties: Property[] = [
    {
      id: 1,
      tag: "Elegant living, modern",
      title: "Liora estate",
      desc: "Premium cluster with modern architecture, upscale clubhouse, and 24/7 security — offering both style and peace of mind for residents.",
      features: ["3-4 Bedroom options", "Private gate & 24/7 security", "Near Lifestyle Center"],
      price: 120000,
      priceLabel: "$120,000",
      location: "Lagos",
      image: Mainimage,
    },
    {
      id: 2,
      tag: "Nature meets luxury",
      title: "Nava heights",
      desc: "Designed for everything with wide open spaces, rustic chipping floors, and elevated views that bring nature closer to home.",
      features: ["2-4 Bedroom options", "Wide roads & open spaces", "Scenic jogging tracks"],
      price: 98000,
      priceLabel: "$98,000",
      location: "Abuja",
      image: Imagecontainer,
    },
    {
      id: 3,
      tag: "The modern comfort",
      title: "Aruna residence",
      desc: "Spacious homes with minimalist design, surrounded by lush parks and playgrounds — the perfect place for families to grow and thrive.",
      features: ["3-4 Bedroom options", "Family-friendly facilities", "Easy access to main boulevard"],
      price: 85000,
      priceLabel: "$85,000",
      location: "Lagos",
      image: Imagecontainer2,
    },
    {
      id: 4,
      tag: "Dynamic living, urban chic",
      title: "Velora park",
      desc: "Contemporary cluster with stylish facades, pocket parks, and direct access to shopping and dining hubs.",
      features: ["3-4 Bedroom options", "Pocket parks & community spaces", "Trendy design homes"],
      price: 105000,
      priceLabel: "$105,000",
      location: "Port Harcourt",
      image: Imagecontainer3
    },
    {
      id: 5,
      tag: "Living with neighborhood",
      title: "Seraya grove",
      desc: "A vibrant cluster blending modern housing with lush greenery, close to schools and community spaces.",
      features: ["2-3 Bedroom options", "Community & kids area"],
      price: 92000,
      priceLabel: "$92,000",
      location: "Onitsha",
      image: Imagecontainer4,
    }
  ];

  // 3. FILTER LOGIC - this fixes "property not found"
  const filteredProperties = properties.filter((property) => {
    const matchesLocation = location === "All location" || property.location === location;
    
    let matchesPrice = true;
    if (price === "$0 - $50,000") matchesPrice = property.price <= 50000;
    if (price === "$50,000 - $100,000") matchesPrice = property.price > 50000 && property.price <= 100000;
    if (price === "$100,000+") matchesPrice = property.price > 100000;
    
    const matchesSearch = property.title.toLowerCase().includes(search.toLowerCase()) || 
                          property.desc.toLowerCase().includes(search.toLowerCase());
    
    return matchesLocation && matchesPrice && matchesSearch;
  });

  const locationOptions = ["All location", "Lagos", "Abuja", "Onitsha", "Port Harcourt"];
  const priceOptions = ["All price", "$0 - $50,000", "$50,000 - $100,000", "$100,000+"];

  

  return (
    <div className="bg-white min-h-screen text-gray-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* TOP BAR: Location + Price Left, Search Right */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 pb-6">
          
          {/* LEFT: Filters */}
          <div className="flex flex-col sm:flex-row gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Location:</span>
              <select 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="font-semibold bg-transparent outline-none border-none cursor-pointer"
              >
                {locationOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-500">Price:</span>
              <select 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="font-semibold bg-transparent outline-none border-none cursor-pointer"
              >
                {priceOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          {/* RIGHT: Search */}
          <div className="flex items-center border-b border-gray-200 pb-1 w-full md:w-72">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search cluster name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent outline-none text-sm placeholder-gray-400"
            />
          </div>
        </div>

        {/* PROPERTY LIST */}
        <div className="space-y-10">
          {filteredProperties.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No properties found</p>
              <p className="text-gray-400 text-sm">Try changing your filters</p>
            </div>
          ) : (
            filteredProperties.map((property) => (
              <div 
                key={property.id}
                className="flex flex-col md:flex-row gap-8 pb-8 border-b border-gray-100 last:border-b-0"
              >
                {/* LEFT: IMAGE */}
                <div className="w-full md:w-[48%]">
                  <img 
                    src={property.image} 
                    alt={property.title} 
                    className="w-full h-64 md:h-72 object-cover rounded-lg"
                  />
                </div>

                {/* RIGHT: DETAILS */}
                <div className="w-full md:w-[52%] flex flex-col justify-between">
                  <div>
                    {/* Tag */}
                    <span className="inline-block text-xs bg-amber-50 text-amber-700 font-medium px-3 py-1 rounded-full mb-3">
                      {property.tag}
                    </span>

                    {/* Title */}
                    <h3 className="text-2xl font-bold mb-2">{property.title}</h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{property.desc}</p>

                    {/* Features */}
                    <ul className="space-y-2 mb-4">
                      {property.features.map((feature, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-gray-400">•</span> {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price + Button */}
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <p className="text-xs text-gray-500">Start from</p>
                      <p className="text-2xl font-bold">{property.priceLabel}</p>
                    </div>
                    <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center gap-1 text-sm font-medium transition">
                      Discover ↗
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default PropertyList