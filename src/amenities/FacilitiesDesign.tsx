//import React from 'react'
import card from '../assets/Card.png'
import card1 from '../assets/Card 1.png'
import card2 from '../assets/Card 2.png'
import image13 from '../assets/Image (13).png'
import image14 from '../assets/Image (14).png'
import image15 from '../assets/Image (15).png'
import image16 from '../assets/Image (16).png'
import image18 from '../assets/Image (18).png'
import image19 from '../assets/Image (19).png'

type FacilityImage = {
    src: string;
    alt: string;
    className?: string; // for different sizes in grid
}


function FacilitiesDesign() {

    const images: FacilityImage[] = [
        // Left column
        { src: card, alt: "Tennis court", className: "row-span-2" },
        { src: card1, alt: "Basketball court" },

        // Middle left
        { src: card2, alt: "Gym" },
        { src: image13, alt: "Park" },

        // Center - big image
        { src: image14, alt: "Building facade", className: "row-span-2 col-span-2" },

        // Middle right
        { src: image15, alt: "Person running" },
        { src: image16, alt: "Volleyball" },

        // Right column
        { src: image18, alt: "Swimming pool", className: "row-span-2" },
        { src: image19, alt: "Lake view" },
    ]
    return (
        <section className="w-full bg-white py-16 px-4 md:px-12">
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-semibold text-black leading-tight">
                        Facilities designed <br /> around your needs
                    </h2>
                    <p className="mt-4 text-sm md:text-base text-gray-600 max-w-xl mx-auto">
                        Discover thoughtfully planned amenities and modern facilities designed
                        to support a vibrant, comfortable, and connected lifestyle within Serenia.
                    </p>
                </div>

                {/* Masonry Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 auto-rows-[180px]">
                    {images.map((img, i) => (
                        <div
                            key={i}
                            className={`relative overflow-hidden rounded-lg ${img.className}`}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default FacilitiesDesign