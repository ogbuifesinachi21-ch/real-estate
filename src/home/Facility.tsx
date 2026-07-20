import React, { useState } from 'react'
import Image from '../assets/Image.png'
import Logo from '../assets/Logo.png'
import Logo1 from '../assets/Logo 1.png'
import Logo2 from '../assets/Logo 2.png'
import Logo3 from '../assets/Logo 3.png'
import Logo4 from '../assets/Logo 4.png'
import Logo5 from '../assets/Logo 5.png'


type Facility = {
    id: number;
    name: string;
    number: string;
    image: string;

};

function Facility() {
    const facilities: Facility[] = [
        {
            id: 1,
            name: "Sport facilities",
            number: "01",
            image: "",
        },
        {
            id: 2,
            name: "The lifestyle center",
            number: "02",
            image: "",
        },
        {
            id: 3,
            name: "Children's playground",
            number: "03",
            image: "",
        },
        {
            id: 4,
            name: "Golf central playground",
            number: "04",
            image: "",
        },
        {
            id: 5,
            name: "Retail & Lifestyle Center",
            number: "05",
            image: "",
        },
        {
            id: 6,
            name: "Cluster clubhouse",
            number: "06",
            image: "",
        },
        {
            id: 7,
            name: "Jogging track",
            number: "07",
            image: "",
        }
    ];

    const awards = [
        { id: 1, image: Logo, title: "best of innovation" },
        { id: 2, image: Logo1 },
        { id: 3, image: Logo2 },
        { id: 4, image: Logo3 },
        { id: 5, image: Logo4 },
        { id: 6, image: Logo5 },
    ];

    const [activeFacility, setActiveFacility] = useState(4);
    const current = facilities.find(f => f.id === activeFacility) || facilities[3];
    return (
        <section className='w-full bg-gray-50 py-16 px-6 md:px-12'>
            <div className='max-w-7xl mx-auto'>
                <h2 className='text-center text-3xl md:text-4xl font-semibold text-black mb-10'>
                    Facility & amenities
                </h2>

                <div className='grid md:grid-cols-2 gap-8 mb-20'>
                    <div className='relative rounded-lg overflow-hidden'>
                        <img src={Image} alt="Golf field" className='w-full h-105 object-cover' />
                        <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white'>
                            <h3 className='text-xl font-semibold mb-1'>
                                Golf central playground
                            </h3>
                            <p className='text-sm text-white max-w-md'>A modern residents-only swimming pool with <br />dedicated kids area and relaxing lounge space.</p>
                        </div>
                    </div>

                    <div className='bg-white rounded-lg border-gray-300 divide-y divide-gray-200'>
                        {facilities.map((facility) => (
                            <button key={facility.id}
                                onClick={() => setActiveFacility(facility.id)} className={`w-full justify-between items-center px-6 py-5 text-lrft transition ${activeFacility === facility.id
                                    ? "text-gray-900 font-semibold"
                                    : "text-gray-400 hover:text-gray-700"}`}>
                                <span className='text-base'>{facility.name}</span>
                                <span className='text-xs'>{facility.number}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className='bg-white rounded-lg p-8 md:p-12 border border-gray-100'>
                    <div className='grid md:grid-cols-2 gap-12'>
                        <div>
                            <h2 className='text-3xl font-semibold text-gray-900 mb-4'>
                                Our awards & <br /> global recongnition
                            </h2>
                            <p className='text-gray-600 text-sm leading-relaxed mb-20'>Our achievements are recognized not only locally but also on the international stage.
                                From prestigious industry awards to global certifications, each recognition reflects our
                                commitment to excellence, innovation, and quality that meets world-class standards.
                            </p>
                            <p className="font-medium mb-10">More than 20 years, we known as</p>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                                    The best housing in Asia
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                                    Housing with the most optimal resource management
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                                    Housing with an eco-friendly concept
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                                    Housing with the most demand in 2023
                                </li>
                            </ul>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <img src={Logo} alt="" />
                            <img src={Logo1} alt="" />
                            <img src={Logo2} alt="" />
                            <img src={Logo3} alt="" />
                            <img src={Logo4} alt="" />
                            <img src={Logo5} alt="" />

                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Facility