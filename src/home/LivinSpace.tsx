//import React from 'react'
import group from '../assets/Group.png'

function LivinSpace() {
    return (
        <section className='relative w-full min-h-screen bg-black'>
            <img src={group} alt="livingspace image" className='w-full h-full relative' />
            {/*Top content */}
            <div className='max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12'>
                <div className='absolute top-12 left-6 md:left-16 z-10 max-w-md text-right'>
                    <h1 className='text-4xl md:text-5xl font-semibold leading-tight'>
                        Shaping the <br /> timeless of the <br />living spaces
                    </h1>
                </div>

                <div className='absolute top-12 right-6 md:right-16 z-10 max-w-md text-right flex flex-col items-start md:items-end'>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-md text-left md:text-right">
                        With a vision to redefine urban living, Serenia brings together
                        world-class design, trusted quality, and thoughtful planning. Each
                        of the development is more than just a home — it’s a vibrant
                        community where families grow, and memories are made.
                        <br /><br />
                        Guided by innovation and sustainability, Serenia continuously
                        strives to deliver living spaces that harmonize comfort,
                        accessibility, and long-term value.
                    </p>

                    <div className="flex gap-3 mt-6">
                        <button className="bg-white text-black px-5 py-2 text-sm font-medium rounded hover:bg-gray-200 transition">
                            View our vision
                        </button>
                        <button className="bg-[#2a2a2a] text-white px-5 py-2 text-sm font-medium rounded hover:bg-[#3a3a3a] transition">
                            Explore community
                        </button>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default LivinSpace