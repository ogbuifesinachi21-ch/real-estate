import React, { useState } from 'react'
import { 
  MapPin, Building2, BedDouble, Bath, Car, Layers, Calendar, Rotate3d, 
  Share, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Play,
  EllipsisVertical
} from "lucide-react";
import map from '../assets/Map Container.png'
import container from '../assets/Container.png'
import container2 from '../assets/Container 2.png'
import container3 from '../assets/Container 3.png'

type GalleryTab = "Outside" | "Bedroom" | "Bathroom" | "Kitchen" | "Backyard" | "Family room" | "Other"
type NearbyPlace = { name: string; distance: string; time: string; icon: string }

function ArunaTypeADetail() {

 const [heroIndex, setHeroIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<GalleryTab>("Outside");
  const [openAcc, setOpenAcc] = useState("Interior Features");

  // 1. PUT YOUR UPLOADED IMAGES HERE
  const IMAGES = {
    hero: [
      container, // Main house exterior - from screenshot 1
      container2, // Second hero thumb - from screenshot 2
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800", // Add more as needed
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=800",
    ],
    gallery: {
      Outside: [
        container2, // Big bedroom with garden door
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800",
      ],
      Bedroom: [
        container2,
      ],
      Bathroom: [], Kitchen: [], Backyard: [], "Family room": [], Other: []
    },
    floorPlan: container3, // Floor plan from screenshot 2
    map: map,
    preview3D: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=600"
  }

  const nearby: NearbyPlace[] = [
    { name: "Greenfield International School", distance: "2.1 km", time: "5 min drive", icon: "🎓" },
    { name: "Selhurst Mall & Lifestyle Center", distance: "3.4 km", time: "10 min drive", icon: "🛍️" },
    { name: "Royal Care Hospital", distance: "4.8 km", time: "12 min drive", icon: "🏥" },
    { name: "Selhurst Central Station", distance: "2.7 km", time: "8 min drive", icon: "🚆" },
  ];

  const specs = [
    { icon: <MapPin size={16} />, label: "Land & building size", value: "2,000 ft²" },
    { icon: <Building2 size={16} />, label: "House style", value: "Modern minimalist" },
    { icon: <Layers size={16} />, label: "Total floor", value: "Double floor" },
    { icon: <BedDouble size={16} />, label: "Bedrooms", value: "3 bedrooms" },
    { icon: <Bath size={16} />, label: "Bathrooms", value: "2 bathrooms" },
    { icon: <Building2 size={16} />, label: "Cluster", value: "Aruna residence" },
  ];

  const tabs: GalleryTab[] = ["Outside", "Bedroom", "Bathroom", "Kitchen", "Backyard", "Family room", "Other"];




  return (
    <div className="bg-white text-gray-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        
        {/* BREADCRUMB + SHARE */}
        <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
          <div>All clusters / Aruna residence / <span className="text-gray-900">Type-A</span></div>
          <div className="flex gap-2">
            <button className="btn btn-ghost text-black btn-sm gap-1"><Share size={14}/> Share</button>
            <button className="btn btn-ghost btn-sm btn-circle"><EllipsisVertical size={16}/></button>
          </div>
        </div>

        {/* 1. HERO WITH THUMBNAIL SLIDER */}
        <div className="relative mb-6">
          <img 
            src={IMAGES.hero[heroIndex]} 
            alt="Aruna Type A" 
            className="w-full h-[500px] object-cover rounded-2xl" 
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg">
            <div className="flex gap-2">
              {IMAGES.hero.map((thumb, i) => (
                <img 
                  key={i}
                  src={thumb}
                  onClick={() => setHeroIndex(i)}
                  className={`w-20 h-14 object-cover rounded-lg cursor-pointer border-2 transition ${heroIndex === i? 'border-[#6B7A5F] scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 2 COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT: 2/3 */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* TITLE + SPECS GRID */}
            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h1 className="text-3xl font-bold">Aruna - Type A</h1>
                  <p className="text-gray-500 text-sm">Serenia Residences, Harmony Street No. 12, Selhurst, London, England</p>
                </div>
                <div className="badge bg-[#6B7A5F]/10 text-[#6B7A5F] border-none rounded-full px-3">12 unit available →</div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-5 mt-6">
                {specs.map((s, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-gray-400 mt-1">{s.icon}</span>
                    <div>
                      <p className="text-xs text-gray-500">{s.label}</p>
                      <p className="font-semibold text-sm">{s.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ABOUT */}
            <div>
              <h2 className="text-xl font-bold mb-3">About properties</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Aruna Residence offers modern residences with minimalist designs that blend with the green surroundings, providing comfort for dynamic families. Each unit is designed with an open layout that maximizes natural light and air circulation. With a spacious living room that connects directly to the backyard, this house supports a healthy and harmonious lifestyle.
                <button className="text-[#6B7A5F] font-semibold ml-1">Read more</button>
              </p>
            </div>

            {/* LOCATION + MAP */}
            <div>
              <h2 className="text-xl font-bold mb-3">Locations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img src={IMAGES.map} className="rounded-xl w-full h-[250px] object-cover border" alt="map"/>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="font-semibold mb-3">This residence is near with:</p>
                  {nearby.map((n, i) => (
                    <div key={i} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                      <div className="flex gap-3 items-center">
                        <span className="text-lg">{n.icon}</span>
                        <div>
                          <p className="text-sm font-medium">{n.name}</p>
                          <p className="text-xs text-gray-500">{n.distance} • {n.time}</p>
                        </div>
                      </div>
                      <button className="btn btn-ghost btn-xs">↗</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* GALLERY WITH TABS */}
            <div>
              <h2 className="text-xl font-bold mb-3">Gallery</h2>
              <div className="tabs tabs-boxed bg-gray-100 p-1 mb-4 w-fit">
                {tabs.map(tab => (
                  <a key={tab} onClick={() => setActiveTab(tab)} className={`tab tab-sm rounded-lg ${activeTab === tab? 'tab-active bg-white shadow' : 'text-gray-600'}`}>{tab}</a>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                <img src={IMAGES.gallery[activeTab][0]?? IMAGES.hero[0]} className="col-span-2 row-span-2 rounded-xl h-[300px] w-full object-cover"/>
                {IMAGES.gallery[activeTab].slice(1,3).map((img, i) => 
                  <img key={i} src={img} className="rounded-xl h-[145px] w-full object-cover"/> 
                )}
              </div>
            </div>

            {/* FULL SPECIFICATIONS ACCORDION */}
            <div>
              <h2 className="text-xl font-bold mb-3">Full specifications</h2>
              {[
                "Interior Features", "Property & Layout", "Construction & Materials", 
                "Utilities & Green Energy", "Community & Amenities"
              ].map(title => (
                <div key={title} className="collapse collapse-arrow bg-white border border-gray-200 rounded-lg mb-2">
                  <input type="radio" name="spec-accordion" checked={openAcc === title} onChange={() => setOpenAcc(title)} />
                  <div className="collapse-title font-semibold">{title}</div>
                  <div className="collapse-content text-sm text-gray-600">
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Flooring: Premium wood with acoustic layer for comfort</li>
                      <li>Lighting: LED downlight in all rooms</li>
                      <li>Kitchen: Built-in kitchen set with island, range hood, and oven</li>
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* FLOOR PLAN */}
            <div>
              <h2 className="text-xl font-bold mb-3">Floor plan</h2>
              <div className="flex gap-2 mb-4">
                <button className="btn btn-sm rounded-full bg-[#6B7A5F] text-white">Ground floor</button>
                <button className="btn btn-sm text-black rounded-full btn-outline">First floor</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <img src={IMAGES.floorPlan} alt="floor plan" className="rounded-xl border"/>
                <ul className="space-y-3 text-sm">
                  <li><b>1. Bedroom</b> - Spacious room with sleeping space for two</li>
                  <li><b>2. Kitchen</b> - Modern kitchen designed for cooking</li>
                  <li><b>3. Family room</b> - Spacious area for family gathering</li>
                  <li><b>4. Dining area</b> - Dining table with 4 chairs</li>
                  <li><b>5. Sliding door</b> - Connects to backyard</li>
                  <li><b>6. Balcony</b> - Relaxing outdoor space with view</li>
                </ul>
              </div>
            </div>
          </div>

          {/* RIGHT: 1/3 STICKY SIDEBAR */}
          <div className="space-y-6">
            {/* PRICE & PAYMENT */}
            <div className="card bg-white shadow-lg border border-gray-200 p-5 rounded-2xl sticky top-6">
              <h3 className="font-semibold mb-3">Price & Payment</h3>
              <p className="text-xs text-gray-500">Total Price</p>
              <p className="text-3xl font-bold mb-4">$135,000</p>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Monthly Installment</span><span className="font-medium">From $750 / month</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Down Payment</span><span className="font-medium">Min. 20%</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Loan Tenure</span><span className="font-medium">10 / 15 / 20 years</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Interest Rate</span><span className="font-medium">5% fixed first 5 years</span></div>
              </div>
              <button className="btn w-full mt-4 bg-[#6B7A5F] hover:bg-[#5a684f] text-white border-none rounded-full gap-2"><Calendar size={16}/> Schedule a tour</button>
              <button className="btn btn-outline text-gray-900 w-full mt-2 rounded-full">View more detail</button>
            </div>

            {/* 3D PREVIEW */}
            <div className="card bg-white shadow-lg border border-gray-200 p-5 rounded-2xl">
              <h3 className="font-semibold mb-3">3D Preview</h3>
              <div className="relative">
                <img src={IMAGES.preview3D} className="rounded-xl w-full h-[200px] object-cover"/>
                <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 btn-circle bg-white/80 border-none"><Play size={20}/></button>
              </div>
              <p className="font-semibold mt-3">Great experience</p>
              <p className="text-xs text-gray-500">Get a 3D preview with this feature before you buy it</p>
              <button className="btn btn-outline btn-sm w-full mt-3 rounded-full">Try 360 preview</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArunaTypeADetail