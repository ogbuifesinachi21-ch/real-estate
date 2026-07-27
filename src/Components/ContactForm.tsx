//import React from 'react'
//import { useState } from "react";
import { X } from "lucide-react";
import hero from '../assets/Hero Image.png'

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

function ContactForm({ isOpen, onClose }: ContactModalProps) {
    //const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

    if (!isOpen) return null;

    return (
        <div
            className="fixed top-20 left-0 right-0 z-40 flex justify-center bg-transparent p-4 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
        >

            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className='relative w-full h-40 md:h-52'>
                        <img src={hero} alt="living room"
                         className='w-full h-full object-cover'/>
                    </div>
                <div className="grid md:grid-cols-2">

                    {/* LEFT SIDE */}
                    <div className="p-8 md:p-12">
                        <h2 className="text-3xl text-black font-bold mb-3">Let’s connect<br /> with us</h2>
                        <p className="text-gray-600 text-sm mb-8">
                            Discover Serenia up close. Whether you want to<br />  ask a question or schedule a private tour our<br />  team is ready to assist you.
                        </p>

                        <div className="border border-gray-200 rounded-lg p-4 mb-4 flex items-center gap-3">
                            <span>📧</span>
                            <div>
                                <p className="text-xs text-black">Email address</p>
                                <p className="text-sm text-black font-medium">sereniasupport@serenia.com</p>
                            </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4 flex items-center gap-3">
                            <span>📞</span>
                            <div>
                                <p className="text-xs text-black">Phone number</p>
                                <p className="text-sm  text-black font-medium">1-8 345 - 3345 - 005</p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE - FORM */}
                    <div className="bg-gray-50 p-8 md:p-12">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-semibold  text-black flex items-center gap-2">
                                <span className="text-black">📋</span> Quick contact
                            </h3>
                            <button onClick={onClose}><X size={20} className='text-black' /></button>
                        </div>

                        <form className="space-y-4">
                            <div>
                                <label className="text-sm text-black font-medium">Full Name</label>
                                <input type="text" placeholder="Enter your name" className="w-full border rounded text-black px-3 py-2 mt-1" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-black font-medium">Email</label>
                                    <input type="email" placeholder="Enter your email" className="w-full border text-black rounded px-3 py-2 mt-1" />
                                </div>
                                <div>
                                    <label className="text-sm text-black font-medium">Phone number</label>
                                    <div className="flex">
                                        <span className="border rounded-lg text-black  px-2 py-2 bg-white">🇺🇸 +1</span>
                                        <input type="tel" placeholder="Enter your number" className="w-full border border-l-0 text-black rounded-r px-3 py-2" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-black font-medium">Message</label>
                                <textarea rows={4} placeholder="Enter your message" className="w-full border text-black rounded px-3 py-2 mt-1"></textarea>
                            </div>

                            <button type="submit" className="w-full bg-[#5b5b3d] text-white py-3 rounded font-medium hover:opacity-90">
                                Submit
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ContactForm