import React, { useState } from 'react'
import image1 from '../assets/Image (1).png'
import image2 from '../assets/Image (2).png'
import image3 from '../assets/Image (3).png'
import image4 from '../assets/Image (4).png'
import image5 from '../assets/Image (5).png'
import image6 from '../assets/Image (6).png'
import image7 from '../assets/Image (7).png'
import image8 from '../assets/Image (8).png'
import image9 from '../assets/Image (9).png'
import image10 from '../assets/Image (10).png'
import image11 from '../assets/Image (11).png'
import image12 from '../assets/Image (12).png'
import image13 from '../assets/Image (13).png'
import image14 from '../assets/Image (14).png'
import image15 from '../assets/Image (15).png'
import image16 from '../assets/Image (16).png'


type GalleryItem = {
    src: string;
    label?: string;
    description?: string;
};

type GalleryData = {
    [key: string]: GalleryItem[];
};

function OurGallery() {
    const galleryData: GalleryData = {
        "Outlook": [
            { src: image1, label: "Nava Heights - Type II", description: "Modern exterior with clean lines and natural materials" },
            { src: image9 },
        ],
        "Kitchen": [
            { src: image2, label: "Nava Heights - Type II", description: "Modern kitchen with premium finishes, designed for both style and function" },
            { src: image3 },
            { src: image4 },
            { src: image5 },
            { src: image6 },
            { src: image7 },
            { src: image8 },
        ],
        "Park": [
            { src: image10 },
        ],
        "Bedroom": [
            { src: image11 },
        ],
        "Rooftop": [
            { src: image12 },
        ],
        "Playground": [
            { src: image13 },
        ],
        "Bathroom": [
            { src: image14 },
        ],
        "Family room": [
            { src: image15 },
        ],
        "Clubhouse": [
            { src: image16 },
        ],
        "Street": [
            { src: image1 },
        ],
    };

    const tabs = Object.keys(galleryData);
    const clusters = ["All clusters", "Nava Heights", "Liora estate", "Aruna residence"];


    const [activeTab, setActiveTab] = useState("Kitchen");
    const [selectedCluster, setSelectedCluster] = useState("All clusters");

    const currentItems = galleryData[activeTab] || [];
    const activeDescription = currentItems.find(i => i.description)?.description || "";
    return (
        <div className='bg-white'>
            <div className="max-w-7xl mx-auto px-4 py-12 bg-white">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-8">
                    <div>
                        <h1 className="text-3xl text-black font-bold mb-2">Our gallery</h1>
                        <p className="text-gray-600 max-w-md text-sm">
                            Explore our community's charm with elegant homes and amenities, perfect for your family's comfort.
                        </p>
                    </div>

                    <div className="mt-4 md:mt-0">
                        <label className="text-xs text-black font-medium block mb-1">Clusters</label>
                        <select
                            value={selectedCluster}
                            onChange={(e) => setSelectedCluster(e.target.value)}
                            className="border rounded-md px-3 py-2 text-black text-sm w-56"
                        >
                            {clusters.map(c => <option key={c}>{c}</option>)}
                        </select>
                    </div>
                </div>

                {/* Tabs - FIX 1: border-transparent prevents height jump */}
                <div className="bg-gray-100 rounded-md p-1 mb-6 overflow-x-auto">
                    <div className="flex gap-1">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`
                px-4 py-2 text-sm rounded-md text-black whitespace-nowrap transition-colors
                border-b-2 border-transparent /* reserve space */
                ${activeTab === tab
                                        ? "bg-white shadow-sm font-medium border-b-2 border-[#6B7351]"
                                        : "text-gray-600 hover:text-black"
                                    }
              `}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Description Box - FIX 2: min-h prevents layout shift */}
                <div className="min-h-20 mb-4"> {/* reserves 80px */}
                    {activeDescription && (
                        <div className="bg-[#A8B59A] text-white p-3 rounded-md text-sm max-w-md">
                            {activeDescription}
                        </div>
                    )}
                </div>

                {/* Gallery Grid - FIX 3: fixed image heights prevent jumping */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {currentItems.map((item, index) => (
                        <div
                            key={index}
                            className="relative group"
                            style={{ height: index % 3 === 0 ? '400px' : '200px' }} /* masonry effect with fixed height */
                        >
                            <img
                                src={item.src}
                                alt={`${activeTab} ${index}`}
                                className="w-full h-full object-cover rounded-md"
                                loading="lazy"
                            />
                            {item.label && (
                                <span className="absolute top-3 left-3 bg-white text-xs px-2 py-1 rounded shadow-sm">
                                    {item.label}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default OurGallery