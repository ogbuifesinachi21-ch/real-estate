import { Minus, Plus } from 'lucide-react';
import React, { useState } from 'react'


type askedQuesionProps = {
    id: number;
    question: string;
    answer: React.ReactNode;
    num: number;
    quest: string;
};

function Faq() {
    let askedQuestion = [
        {
            id: 1,
            question: "What types of properties does Serenia offer?",
            answer: (
                <div>
                    <p className="mb-2">We provide a wide range of properties, including:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><span className="font-medium">Residential Homes</span> – exclusive housing with modern design.</li>
                        <li><span className="font-medium">Apartments</span> – vertical living with complete facilities.</li>
                        <li><span className="font-medium">Commercial Spaces</span> – shop houses and business areas in prime locations.</li>
                        <li><span className="font-medium">Integrated Townships</span> – complete with malls, green parks, schools, and lifestyle facilities.</li>
                    </ul>
                </div>
            ),
        },
        {
            id: 2,
            question: "Where are Serenia's projects located?",
            answer: (
                <div>
                    <p className="mb-2">Serenia has projects across major cities in Indonesia, with a focus on strategic and fast-growing urban areas. Contact our sales team for the full list of locations.</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><span className="font-medium">Jakarta Area</span> – Your location here</li>
                        <li><span className="font-medium">Tangerang</span> – Your location here</li>
                        <li><span className="font-medium">Bekasi</span> – Your location here</li>
                        <li><span className="font-medium">Bogor & Depok</span> – Your location here</li>
                    </ul>
                </div>
            ),
        },
        {
            id: 3,
            question: "What are the benefits of owning a Serenia property?",
            answer: (
                <div>
                    <p className="mb-2">Benefits includes modern design, sustainable development, complete facilities, strategic locations, and long-term property value appreciation within a managed community.</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><span className="font-medium">Strategic Location</span> – Easy access to toll roads and public transport.</li>
                        <li><span className="font-medium">Complete Facilities</span> – Clubhouse, parks, security 24/7.</li>
                        <li><span className="font-medium">Modern Design</span> – Contemporary architecture with quality materials.</li>
                        <li><span className="font-medium">Investment Value</span> – High appreciation potential.</li>
                    </ul>
                </div>
            ),
        },
        {
            id: 4,
            question: "How can i purchase a Serenia property?",
            answer: (
                <div>
                    <p className="mb-2">You can purchase through our official marketing gallery, authorized agents, or our website. We offer cash and KPR options with various payment plans.</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><span className="font-medium">Visit Marketing Gallery</span> – Come to our nearest gallery.</li>
                        <li><span className="font-medium">Contact Sales Agent</span> – Call or WhatsApp our team.</li>
                        <li><span className="font-medium">Online Booking</span> – Book via website with e-brochure.</li>
                        <li><span className="font-medium">Choose Payment</span> – Cash, KPR, or installment plan.</li>
                    </ul>
                </div>
            ),
        },
        {
            id: 5,
            question: "Does Serenia offer financing or mortgage options?",
            answer: (
                <div>
                    <p className="mb-2">Yes. We partner with leading banks to provide KPR facilities with competitive interest rates and flexible down payment options.</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><span className="font-medium">Bank KPR</span> – Partnered with 10+ major banks.</li>
                        <li><span className="font-medium">Low DP</span> – Starting from 5% down payment.</li>
                        <li><span className="font-medium">Flexible Tenor</span> – Up to 20 years.</li>
                        <li><span className="font-medium">In-House Installment</span> – 0% interest options available.</li>
                    </ul>
                </div>
            ),
        },
        {
            id: 6,
            question: "Is Serenia suitable for both living and investment?",
            answer: (
                <div>
                    <p className="mb-2">Absolutely. Serenia properties are designed for comfortable living and also offer strong investment potential due to location and community planning.</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><span className="font-medium">For Living</span> – Safe, comfortable, family-friendly environment.</li>
                        <li><span className="font-medium">For Investment</span> – High rental demand and ROI.</li>
                        <li><span className="font-medium">For Business</span> – Commercial areas with high foot traffic.</li>
                    </ul>
                </div>
            ),
        },
        {
            id: 7,
            question: "Does Serenia manage public facilities within its township?",
            answer: (
                <div>
                    <p className="mb-2">Yes. We have a dedicated property management team that maintains parks, security, roads, and other public facilities to ensure quality of life.</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><span className="font-medium">Security</span> – 24/7 security and CCTV.</li>
                        <li><span className="font-medium">Maintenance</span> – Parks, roads, and drainage.</li>
                        <li><span className="font-medium">Community Events</span> – Regular activities for residents.</li>
                        <li><span className="font-medium">Facility Booking</span> – Clubhouse and sports facilities.</li>
                    </ul>
                </div>
            ),
        },
        {
            id: 8,
            question: "Are there any promotion or special payment plans?",
            answer: (
                <div>
                    <p className="mb-2">We regularly run promotions. Please follow our social media or visit our gallery to get the latest info on special payment plans and early bird offers.</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><span className="font-medium">Early Bird Discount</span> – Special price for first 50 buyers.</li>
                        <li><span className="font-medium">Free Fees</span> – Free AJB, BPHTB, and Notary.</li>
                        <li><span className="font-medium">Cashback</span> – Up to 20 million for certain types.</li>
                        <li><span className="font-medium">0% Installment</span> – 12-24 months in-house payment.</li>
                    </ul>
                </div>
            ),
        },
    ];


    const [openId, setOpenId] = useState<number | null>(null)

    const toggleFaq = (id: number) => {
        setOpenId(openId === id ? null : id);

    };
    return (
        <section className='w-full bg-white text-black py-16 px-6 md;px-12'>
            <div className='max-w-3xl mx-auto'>
                <h2 className='text-3xl md:text-4xl font-semibold text-center mb-10'>
                    Frequently <br />asked questions
                </h2>
                <div className='space-y-4'>
                    {askedQuestion.map((quest) => (
                        <div
                            key={quest.id}
                            className='border border-gray-200 rounded-lg p-4 bg-white'>
                            <button
                                onClick={() =>
                                    toggleFaq(quest.id)}
                                className='w-fulll rounded-md flex justify-between items-center p-4'>
                                <span className=''>{quest.question}</span>
                                {openId === quest.id ? (
                                    <Minus size={20} className='w-4 h-4' />
                                ) : (
                                    <Plus size={20} className='w-4 h-4' />

                                )}
                            </button>
                            {openId === quest.id && (
                                <div className='pb-4 pr-8 text-sm text-gray-600 leading-relaxed animate-fade-in'>
                                    <p>{quest.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Faq