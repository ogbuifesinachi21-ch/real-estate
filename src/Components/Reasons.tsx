import { ArrowUpRight } from 'lucide-react'
//import React from 'react'

type Reason = {
  id: number;
  icon: string;
  title: string;
  desc: string;
  offset: string; // for the staggered effect
}
function Reasons() {
    const reasons: Reason[] = [
  {
    id: 1,
    icon: "🌱",
    title: "Green living environment",
    desc: "Surrounded by landscaped parks and open spaces, offering fresh air and a healthier lifestyle.",
    offset: "mt-0" // first card, top
  },
  {
    id: 2,
    icon: "🛋️",
    title: "Modern minimalist design",
    desc: "Homes designed for comfort and functionality, blending aesthetics with practical living.",
    offset: "mt-12" // second card, pushed down
  },
  {
    id: 3,
    icon: "⛹️",
    title: "Family-oriented lifestyle",
    desc: "Safe playgrounds and community spaces that nurture connection, growth, and togetherness.",
    offset: "mt-24" // third card, pushed down more
  },
];

  return (
    <div className="bg-black text-white py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-16 leading-tight">
          The reasons why must <br /> choose this clusters
        </h2>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reasons.map((item) => (
            <div 
              key={item.id}
              className={`bg-[#1a1a1a] p-6 rounded-lg ${item.offset} hover:bg-[#222] transition-colors`}
            >
              {/* ICON */}
              <div className="text-3xl mb-6">{item.icon}</div>

              {/* TITLE */}
              <h3 className="text-lg font-semibold mb-3">{item.title}</h3>

              {/* DESC */}
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                {item.desc}
              </p>

              {/* BUTTON */}
              <button className="btn btn-sm bg-[#2a2a2a] hover:bg-[#333] border-none text-white rounded-md flex items-center gap-2">
                Learn more <ArrowUpRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Reasons