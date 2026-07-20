import React, { useState } from 'react'
import ImageContainer from '../assets/Image Container.png'
import mainimage from '../assets/Main Image.png'
import { ArrowLeft, ArrowRight, Bed, ChevronLeft, ChevronRight, MapPin, Sparkles, Users } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'

function Communities() {
    const [current, setCurrent] = useState(0);
    const community = [current];

    const next = () => setCurrent((prev) => (prev + 1) % Communities.length);
    const prev = () => setCurrent((prev) => (prev - 1 + Communities.length) % Communities.length);


    return (
        <section className='w-full bg-gray-50 py-16 px-6 md:px-12'>
            <div className='max-w-6xl mx-auto'>
                <h2 className='text-center text-3xl md:text-4xl font-semibold text-gray-900 mb-10'>Discover signature <br />communities</h2>
                <div className='bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden grid md:grid-cols-2'>
                    <div className='relative'>
                        <img src={ImageContainer} alt="Community Image" className="w-full h-72 object-cover md:h-full" />
                        
                    </div>
                    

                    <div className='p-6 md:p-8 flex flex-col justify-between'>
                        <div>
                            <div className='inline-flex items-center gap-2 text-xs font-medium text-amber-800 bg-amber-50 px3 py-1 rounded-full mb-3'>
                                <Sparkles size={14} />
                                <span>The modern comfort</span>
                            </div>
                            <h3 className='text-2xl font-bold text-gray-900 mb-2'>
                                Aruna residence
                            </h3>
                            <p className="text-gray-600 text-sm mb-35">Spacious homes with minimalist design, surrounded by lush parks and playgrounds — the perfect place for families to grow and thrive</p>

                            <ul className="space-y-3 text-sm text-gray-700">
                                <li className="flex items-center gap-2">
                                    <Bed size={16} className="text-gray-500" /> <p>2-4 Bedroom options</p>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Users size={16} className="text-gray-500" /><p>Family-friendly facilities</p>
                                </li>
                                <li className="flex items-center gap-2">
                                    <MapPin size={16} className="text-gray-500" />
                                    <p>Easy access to main boulevard</p>
                                </li>
                            </ul>
                        </div>

                        <div className="flex items-center justify-between mt-6 boder border-t border-gray-200 pt-4">
                            <div>
                                <p className="text-xs text-gray-500">Starts from</p>
                                <p className="text-xl font-bold text-gray-900">$85,000</p>
                            </div>

                            <button className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-medium px-4 py-2 rounded-md transition ">
                                Discover <ArrowRight size={14} className='-rotate-45' />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Slider Controls + Progress */}
            <div>
                <div className="flex items-center justify-between mt-6">
                    <div className="w-24 h-1 bg-gray-300 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gray-900 transition-all duration-300" style={{ width: `${((current + 1) / Communities.length) * 100}%` }}
                        />
                    </div>

                    <div className='flex gap-2'>
                        <button onClick={prev} className='p-2 rounded-md border-gray-600 hover:bg-gray-100 transition'>
                            <ArrowLeft size={24} className='text-black'/>
                        </button>
                        <button onClick={next} className='p-2 rounded-md border-gray-600 hover:bg-gray-100 transition'>
                            <ArrowRight size={24} className='text-black'/>
                        </button>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default Communities 