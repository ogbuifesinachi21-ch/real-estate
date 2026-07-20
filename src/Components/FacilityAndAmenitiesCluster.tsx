import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useRef} from 'react';
import card from '../assets/Card.png'
import card1 from '../assets/Card 1.png'
import card2 from '../assets/Card 2.png'

type Facility = {
  id: number;
  title: string;
  desc: string;
  image: string;
}

function FacilityAndAmenitiesCluster() {
    const facilities: Facility[] = [
  {
    id: 1,
    title: "Landscaped Parks",
    desc: "Green spaces with trees and walking paths.",
    image: card, // park with pond
  },
  {
    id: 2,
    title: "Jogging track",
    desc: "Dedicated path for running and walking.",
    image: card1, // woman jogging
  },
  {
    id: 3,
    title: "Central Playground",
    desc: "A shared play area for children and families.",
    image: card2, // kid on slide
  },
  {
    id: 4,
    title: "Swimming Pool",
    desc: "Olympic size pool with lifeguard on duty.",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800"
  },
  {
    id: 5,
    title: "Community Hall",
    desc: "Space for events and community gatherings.",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800"
  },
];

const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.offsetWidth;
    scrollRef.current.scrollBy({
      left: direction === "left"? -scrollAmount : scrollAmount,
      behavior: "smooth"
    });
  }


  return (
    <div className="bg-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <h2 className="text-3xl text-black md:text-4xl font-bold text-center mb-12">
          Facility & amenities <br /> in this cluster
        </h2>

        {/* CAROUSEL CONTAINER */}
        <div className="relative">
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: 'none' }}
          >
            {facilities.map((facility) => (
              <div 
                key={facility.id}
                className="min-w-[320px] md:min-w-[380px] lg:min-w-[400px] snap-start bg-white rounded-lg shadow-sm border border-gray-100 flex-shrink-0"
              >
                {/* TEXT */}
                <div className="p-5">
                  <h3 className="font-semibold text-black text-lg mb-1">{facility.title}</h3>
                  <p className="text-gray-500 text-sm">{facility.desc}</p>
                </div>

                {/* IMAGE */}
                <img 
                  src={facility.image} 
                  alt={facility.title}
                  className="w-full h-[260px] object-cover rounded-b-lg"
                />
              </div>
            ))}
          </div>

          {/* ARROWS */}
          <div className="flex justify-between items-center mt-6">
            <div className="h-px bg-gray-200 flex-1 mr-4"></div>
            <div className="flex gap-2">
              <button 
                onClick={() => scroll("left")}
                className="btn btn-sm btn-square btn-outline border-gray-300 hover:bg-gray-100"
              >
                <ChevronLeft size={18} className='text-black' />
              </button>
              <button 
                onClick={() => scroll("right")}
                className="btn btn-sm btn-square btn-outline border-gray-300 hover:bg-gray-100"
              >
                <ChevronRight size={18} className='text-black'/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FacilityAndAmenitiesCluster