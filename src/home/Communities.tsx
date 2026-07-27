import { useState } from 'react'
import ImageContainer from '../assets/Image Container.png'
//import mainimage from '../assets/Main Image.png'
import { ArrowLeft, ArrowRight, Bed, MapPin, Sparkles, Users } from 'lucide-react'
//import useEmblaCarousel from 'embla-carousel-react'

const communitiesData = [
    {
        id: 1,
        tag: "The modern comfort",
        name: "Aruna residence",
        description: "Spacious homes with minimalist design, surrounded by lush parks and playgrounds — the perfect place for families to grow and thrive",
        bedrooms: "2-4 Bedroom options",
        facility: "Family-friendly facilities",
        location: "Easy access to main boulevard",
        price: "$85,000",
        image: ImageContainer
    },
    {
        id: 2,
        tag: "Luxury living",
        name: "Victoria Heights",
        description: "Premium apartments with panoramic city views and world-class amenities for modern living",
        bedrooms: "3-5 Bedroom options",
        facility: "Swimming pool & Gym",
        location: "5 min to city center",
        price: "$120,000",
        image: ImageContainer // replace with other image
    },
    {
        id: 3,
        tag: "Eco friendly",
        name: "Green Valley Estate",
        description: "Sustainable living with solar power, green spaces and community gardens",
        bedrooms: "2-3 Bedroom options",
        facility: "Jogging track & Park",
        location: "Close to nature reserve",
        price: "$65,000",
        image: ImageContainer // replace with other image
    }
];

function Communities() {
    const [current, setCurrent] = useState(0);
    const community = communitiesData[current]; // NOW WE'RE USING IT

    const next = () => setCurrent((prev) => (prev + 1) % communitiesData.length); // use communitiesData.length
    const prev = () => setCurrent((prev) => (prev - 1 + communitiesData.length) % communitiesData.length);

    return (
        <section className='w-full bg-gray-50 py-16 px-6 md:px-12'>
            <div className='max-w-6xl mx-auto'>
                <h2 className='text-center text-3xl md:text-4xl font-semibold text-gray-900 mb-10'>
                    Discover signature <br />communities
                </h2>
                <div className='bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden grid md:grid-cols-2'>
                    <div className='relative'>
                        <img src={community.image} alt={community.name} className="w-full h-72 object-cover md:h-full" />
                    </div>

                    <div className='p-6 md:p-8 flex flex-col justify-between'>
                        <div>
                            <div className='inline-flex items-center gap-2 text-xs font-medium text-amber-800 bg-amber-50 px-3 py-1 rounded-full mb-3'> {/* fixed px3 -> px-3 */}
                                <Sparkles size={14} />
                                <span>{community.tag}</span> {/* NOW DYNAMIC */}
                            </div>
                            <h3 className='text-2xl font-bold text-gray-900 mb-2'>
                                {community.name} {/* NOW DYNAMIC */}
                            </h3>
                            <p className="text-gray-600 text-sm mb-6">{community.description}</p> {/* fixed mb-35 -> mb-6 */}

                            <ul className="space-y-3 text-sm text-gray-700">
                                <li className="flex items-center gap-2">
                                    <Bed size={16} className="text-gray-500" /> <p>{community.bedrooms}</p>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Users size={16} className="text-gray-500" /><p>{community.facility}</p>
                                </li>
                                <li className="flex items-center gap-2">
                                    <MapPin size={16} className="text-gray-500" />
                                    <p>{community.location}</p>
                                </li>
                            </ul>
                        </div>

                        <div className="flex items-center justify-between mt-6 border-t border-gray-200 pt-4"> {/* fixed boder -> border */}
                            <div>
                                <p className="text-xs text-gray-500">Starts from</p>
                                <p className="text-xl font-bold text-gray-900">{community.price}</p> {/* NOW DYNAMIC */}
                            </div>

                            <button className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-medium px-4 py-2 rounded-md transition ">
                                Discover <ArrowRight size={14} className='-rotate-45' />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Slider Controls + Progress */}
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mt-6">
                    <div className="w-24 h-1 bg-gray-300 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gray-900 transition-all duration-300"
                            style={{ width: `${((current + 1) / communitiesData.length) * 100}%` }} // fixed
                        />
                    </div>

                    <div className='flex gap-2'>
                        <button onClick={prev} className='p-2 rounded-md border border-gray-600 hover:bg-gray-100 transition'> {/* added border */}
                            <ArrowLeft size={24} className='text-black' />
                        </button>
                        <button onClick={next} className='p-2 rounded-md border border-gray-600 hover:bg-gray-100 transition'>
                            <ArrowRight size={24} className='text-black' />
                        </button>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default Communities 