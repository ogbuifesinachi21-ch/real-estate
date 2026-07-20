import { House } from 'lucide-react'
// import React from 'react'
import { Award, Search } from 'lucide-react'
import { useState } from 'react'

function Winner() {
    
  const [cluster, setCluster] = useState("Ardenia park");
  const [price, setPrice] = useState("$85,000 - $120,000");
  const [bedroom, setBedroom] = useState("3");
  const [address, setAddress] = useState("");

  const handleSearch = () => {
    console.log({ cluster, price, bedroom, address });
    // TODO: call your API here
  };
  return (
    <section className="w-full bg-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-800 text-xs font-medium px-3 py-1 rounded-full mb-4">
            <Award size={14} />
            Winner of the IFA 2025
          </div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Timeless living <br /> modern touch.
          </h1>

          <p className="mt-4 text-gray-600 max-w-md">
            Explore thoughtfully designed residences that combine comfort, style, 
            and a sense of belonging.
          </p>
        </div>

        {/* Right Search Card */}
        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100">
          <div className="flex items-center gap-2 mb-4 text-gray-700 font-medium">
            <House size={18} />
            Find your house preference
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            {/* Cluster */}
            <div>
              <label className="text-xs text-black">Cluster</label>
              <select 
                value={cluster}
                onChange={(e) => setCluster(e.target.value)}
                className="mt-1 w-full text-black border-gray-400 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 outline-none"
              >
                <option>Ardenia park</option>
                <option>Rivera Hills</option>
                <option>Green Valley</option>
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="text-xs text-black">Price range</label>
              <select 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1 w-full border text-black border-gray-400 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 outline-none"
              >
                <option>$85,000 - $120,000</option>
                <option>$120,000 - $200,000</option>
                <option>$200,000+</option>
              </select>
            </div>

            {/* Bedroom */}
            <div>
              <label className="text-xs text-black">Bedroom</label>
              <select 
                value={bedroom}
                onChange={(e) => setBedroom(e.target.value)}
                className="mt-1 w-full border text-black border-gray-400 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 outline-none"
              >
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4+</option>
              </select>
            </div>
          </div>

          {/* Address + Button */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Enter address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border text-black border-gray-400 rounded-md pl-9 pr-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 outline-none"
              />
            </div>

            <button
              onClick={handleSearch}
              className="bg-[#4a5a3a] hover:bg-[#3d4b30] text-white font-medium px-6 py-2 rounded-md transition"
            >
              Show the result
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};


export default Winner