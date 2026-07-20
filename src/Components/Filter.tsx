//import React from 'react'
import { useState } from "react";
import { X, Search, Home, FileText, BookOpen, LayoutGrid } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const properties = [
  {
    name: "Aruna Type A",
    desc: "Compact & efficient living - minimalist housing for modern young families",
    price: "2,000,000",
    beds: 3,
    baths: 1,
    img: "/mnt/data/wa_image_116921886248753439" // your uploaded image
  },
  {
    name: "Aruna Type B", 
    desc: "Spacious & well-lit - perfect for growing families who value space and modern comfort",
    price: "2,500,000",
    beds: 4,
    baths: 3,
    img: "/mnt/data/wa_image_116921886248753439"
  },
];

const requests = [
  { name: "Alex Johnson", unit: "Liora estate - Unit A-18", date: "Mon, June 10, 2025", time: "09:00 am - 10:00 am" },
  { name: "Miya Augustine", unit: "Nana heights - Unit B-21", date: "Tue, June 11, 2025", time: "10:00 am - 11:00 am" },
  { name: "Laura Smith", unit: "Aruna residence - Unit C-12", date: "Mon, June 14, 2025", time: "09:00 am - 10:00 am" },
];


function filter({ isOpen, onClose }: Props) {
    const [activeTab, setActiveTab] = useState<"all" | "property" | "request" | "blog">("all");
  const [search, setSearch] = useState("");

  if (!isOpen) return null;

  const tabs = [
    { key: "all", label: "All (blog, property, etc)", icon: <Home size={16}/> },
    { key: "property", label: "Property only", icon: <Home size={16}/> },
    { key: "request", label: "Request only", icon: <FileText size={16}/> },
    { key: "blog", label: "Blogs only", icon: <BookOpen size={16}/> },
  ]

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="p-4 border-b flex justify-between items-center">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <LayoutGrid size={16}/> CATEGORIES
          </div>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        {/* SEARCH */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-2.5 text-gray-400"/>
            <input 
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search anything..." 
              className="w-full bg-gray-100 rounded-lg pl-9 pr-3 py-2 text-sm" 
            />
          </div>
        </div>

        {/* BODY */}
        <div className="flex flex-1 overflow-hidden">
          {/* LEFT TABS */}
          <div className="w-56 border-r p-2 space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left ${
                  activeTab === tab.key? "bg-[#f0f0e8] text-[#5b5b3d] font-semibold" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex-1 p-4 overflow-y-auto">
            {/* PROPERTIES TAB */}
            {(activeTab === "all" || activeTab === "property") && (
              <div>
                <h3 className="font-semibold mb-3">Properties</h3>
                <div className="space-y-3">
                  {properties.map(p => (
                    <div key={p.name} className="flex gap-3 p-2 hover:bg-gray-50 rounded-lg">
                      <img src={p.img} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{p.name}</p>
                        <p className="text-xs text-gray-500 mb-2">{p.desc}</p>
                        <div className="flex gap-3 text-xs">
                          <span className="bg-gray-100 px-2 py-1 rounded">2,000,000</span>
                          <span className="bg-gray-100 px-2 py-1 rounded">{p.beds} beds</span>
                          <span className="bg-gray-100 px-2 py-1 rounded">{p.baths} bath</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* REQUEST TAB */}
            {(activeTab === "all" || activeTab === "request") && (
              <div className="mt-6">
                <h3 className="font-semibold mb-3">Request</h3>
                <div className="space-y-3">
                  {requests.map(r => (
                    <div key={r.name} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-[#f0f0e8] rounded-full flex items-center justify-center text-xs font-semibold text-[#5b5b3d]">
                        {r.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{r.name}</p>
                        <p className="text-xs text-gray-500">{r.unit}</p>
                      </div>
                      <div className="text-right text-xs">
                        <p className="text-gray-500">Date tour</p>
                        <p>{r.date}</p>
                        <p className="text-gray-500">Time tour</p>
                        <p>{r.time}</p>
                      </div>
                    </div>
                  ))}
                  <button className="text-sm text-[#5b5b3d] font-medium">View 4 other →</button>
                </div>
              </div>
            )}

            {/* BLOG TAB - empty for now */}
            {activeTab === "blog" && <p className="text-gray-400 text-center mt-10">No blogs found</p>}
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-3 border-t flex justify-between items-center text-sm">
          <span className="text-gray-500">Close</span>
          <div className="flex items-center gap-2 text-gray-500">
            Navigate 
            <span className="border px-1 rounded">↑</span>
            <span className="border px-1 rounded">↓</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default filter