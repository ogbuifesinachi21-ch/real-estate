// import React from 'react'
import gallerycard from '../assets/Gallery Card.png'
import gallerycard1 from '../assets/Gallery Card 1.png'
import gallerycard2 from '../assets/Galery Card 2.png'
import gallerycard3 from '../assets/Gallery Card 3.png'
import gallerycard4 from '../assets/Gallery Card 4.png'
import gallerycard5 from '../assets/Gallery Card 5.png'
import gallerycard6 from '../assets/Gallery Card 6.png'
import gallerycard7 from '../assets/Gallery Card 7.png'
import gallerycard8 from '../assets/Gallery Card 8.png'
import { ArrowRight } from 'lucide-react'

type GalleryItem = {
  id: number;
  title: string;
  image: string;
};

const galleryData: GalleryItem[] = [
  { id: 1, title: "Bathroom", image: gallerycard },
  { id: 2, title: "Kitchen & Dinning", image: gallerycard1 },
  { id: 3, title: "Family Room", image: gallerycard2 },
  { id: 4, title: "Rooftop", image: gallerycard3 },
  { id: 5, title: "Workspace", image: gallerycard4 },
  { id: 6, title: "Bedroom", image: gallerycard5 },
  { id: 7, title: "Stairs", image: gallerycard6 },
  { id: 8, title: "Backyard", image: gallerycard7 },
  { id: 9, title: "Interior", image: gallerycard8 }
]


function OurGallery() {
    const ctaText = "View all gallery's";

    const handleViewAll = ()=> {("Navigate to full gallery page")}
  return (
    <section className="w-full bg-black text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-3xl md:text-4xl font-semibold mb-4">Our gallery</h2>
        <p className='text-white text-sm text-center max-w-xl mb-18 mx-auto leading-relaxed'>temukan berbagai keindahan dari serenia dalam <br /> gallery kami, baik itu eksterior maupun interior</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryData.map((item) => (
            <div key={item.id} className="group">
              <div className="bg-[#111] px-4 py-3">
                <h3 className="text-center text-sm font-medium text-gray-200">{item.title}</h3>
              </div>
              <div className="overflow-hidden">
                <img
                  src={item.image} // <-- use the imported image here
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
            </div>
          ))}
        </div>
        <div className='text-center mt-12'>
            <p className='text-white text-sm mb-4'>
                And there are many other gallery <br />categories and photos, discover now
            </p>
            <button onClick={handleViewAll}
            className='inline-flex items-center gap-2 bg-gray-400 text-white text-sm px-6 py-2 rounded hover:bg-gray-500 transition'>
                {ctaText} <span><ArrowRight className='rotate-[-25deg] transition-transform duration-300 group-hover:rotate-0'/></span>
            </button>
        </div>
      </div>
    </section>
  )
}

export default OurGallery