import { ChevronDown, Hamburger, Menu, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/Vector.png'
import ContactForm from './ContactForm';
import MobileMenu from './MobileMenu';

type Branch = {
    id: string;
    name: string;
    count: number;
    image: string;
    description: string;
    features: string[];
};

function NavBar() {

    const branches: Branch[] = [
        {
            id: "liora-estate",
            name: "Liora estate",
            count: 12,
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1170",
            description: "Luxury villas with private gardens and modern architecture.",
            features: ["3-5 Bedroom options", "Private pools", "24/7 security"]
        },
        {
            id: "aruna-residence",
            name: "Aruna residence",
            count: 22,
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1153",
            description: "High-rise apartments with city views and premium amenities.",
            features: ["1-3 Bedroom options", "Rooftop lounge", "Gym & spa"]
        },
        {
            id: "aruna-type-a",
            name: "Aruna Type A",
            count: 30,
            image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1170",
            description: "Spacious homes with minimalist design, surrounded by lush parks and playgrounds — the perfect place for families to grow and thrive.",
            features: ["2-4 Bedroom options", "Family-friendly facilities", "Easy access to main boulevard"]
        },
        {
            id: "velora-park",
            name: "Velora park",
            count: 14,
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1170",
            description: "Eco-friendly townhouses in a green community setting.",
            features: ["2-3 Bedroom options", "Community park", "Solar powered"]
        },
        {
            id: "seraya-grove",
            name: "Seraya grove",
            count: 10,
            image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1170",
            description: "Contemporary homes with open-plan living and natural light.",
            features: ["3-4 Bedroom options", "Smart home features", "Near international school"]
        },
    ];

    const [isContactOpen, setIsContactOpen] = useState(false);
    

    const [isPropertiesOpen, setIsPropertiesOpen] = useState(false);
    const [hoverBranch, setHoverBranch] = useState<Branch>(branches[2]); // default Aruna like screenshot
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
const [isPropOpen, setIsPropOpen] = useState(false);

    const [isTourOpen, setIsTourOpen] = useState(false);

    const [isLoggedIn, setIsLoggedIn] = useState(false);


    useEffect(() => {
        const user = localStorage.getItem("user");
        setIsLoggedIn(!!user);;
    }, []);

    const handleBranchClick = (branchId: string) => {
        setIsPropertiesOpen(false);
        navigate(`/properties/${branchId}`);
    };

    return (
        <nav className='flex justify-between items-center p-4 bg-white border-b-2 border-gray-300'>
            <ul className='text-black text-lg'>
                <li className='flex items-center gap-1'>
                    <img src={logo} alt="Serenia Logo" className="h-8 w-8" />
                    <Link to="/" >Serenia</Link>
                </li>
            </ul>
            <ul className='flex gap-8 text-black text-lg hidden md:flex items-center '>
                <li
                    className="relative"

                    onMouseLeave={() => setIsPropertiesOpen(false)}
                >
                    <button
                        onClick={() => setIsPropertiesOpen(!isPropertiesOpen)}
                        className="flex items-center gap-1 hover:text-[#6B7351]"
                    >
                        Properties
                        <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${isPropertiesOpen ? 'rotate-180' : ''}`}
                        />
                    </button>

                    {/* THE DROPDOWN CARD - EXACTLY LIKE YOUR SCREENSHOT */}
                    {isPropertiesOpen && (
                        <div className="absolute top-10 left-0 bg-white shadow-2xl rounded-lg border w-[720px] flex p-4 gap-4 z-50">

                            {/* LEFT: Branch List */}
                            <ul className="w-52 border-r pr-4">
                                {branches.map((branch) => (
                                    <li key={branch.id}>
                                        <button
                                            onMouseEnter={() => setHoverBranch(branch)} // hover changes right side
                                            onClick={() => handleBranchClick(branch.id)} // click routes
                                            className={`w-full text-left px-3 py-2.5 flex justify-between items-center rounded-md text-sm
                          ${hoverBranch.id === branch.id
                                                    ? "bg-gray-50 font-semibold text-[#6B7351]"
                                                    : "hover:bg-gray-50"
                                                }`}
                                        >
                                            <span>{branch.name}</span>
                                            <span className="text-xs text-gray-500">{branch.count}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            {/* MIDDLE: Image */}
                            <div className="w-56 h-40">
                                <img
                                    src={hoverBranch.image}
                                    alt={hoverBranch.name}
                                    className="w-full h-full object-cover rounded-md"
                                />
                            </div>

                            {/* RIGHT: Details */}
                            <div className="w-64">
                                <h3 className="text-base font-bold mb-2">{hoverBranch.name}</h3>
                                <p className="text-gray-600 text-xs mb-3 leading-snug">{hoverBranch.description}</p>

                                <ul className="space-y-1.5 text-xs mb-4">
                                    {hoverBranch.features.map((f, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <span className="text-[#6B7351]">•</span> {f}
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => handleBranchClick(hoverBranch.id)}
                                    className="w-full bg-[#6B7351] text-white text-center px-3 py-2 rounded-md text-xs hover:bg-[#5a6145] transition"
                                >
                                    View {hoverBranch.name}
                                </button>
                            </div>
                        </div>
                    )}
                </li>

                <li><Link to="/amenities">Amenities</Link></li>
                <li>
                    <Link to='/gallery' className='flex items-center gap-1'>
                        Gallery<ChevronDown />
                    </Link>
                </li>
                <li>
                    <Link to="/blogs">Blogs</Link>
                </li>
            </ul>
            <div className='flex gap-4 hidden md:flex items-center'>
                <button
                    onClick={() => setIsContactOpen(true)}
                    className='btn btn-square whitespace-nowrap bg-white px-12 py-2 text-black text-sm'>Contact us</button>
                <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
                <button
                    onClick={() => setIsTourOpen(true)}
                    className='btn btn-square whitespace-nowrap bg-gray-300 px-12 py-2 text-black'>Request tour</button>
                <div className='flex gap-4'>
                    {/* LOGGED IN */}
                    {isLoggedIn && (
                        <>

                            <button
                                onClick={() => navigate("/dashboard")}
                                className="btn btn-square whitespace-nowrap bg-[#4A5A3A] text-white px-12 py-2 text-sm rounded-lg"
                            >
                                Dashboard
                            </button>
                        </>
                    )}

                    {/* GUEST */}
                    {!isLoggedIn && (
                        <button
                            onClick={() => navigate("/login")}
                            className="btn btn-square whitespace-nowrap bg-[#4A5A3A] text-white px-12 py-2 text-sm rounded-lg"
                        >
                            Login
                        </button>
                    )}
                </div>
            </div>
            {isTourOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">

                        {/* HEADER */}
                        <div className="flex justify-between items-center p-5 border-b">
                            <h2 className="text-lg text-black font-semibold">Request tour</h2>
                            <button onClick={() => setIsTourOpen(false)} className="text-2xl text-black">&times;</button>
                        </div>

                        {/* BODY */}
                        <form className="p-6 grid md:grid-cols-2 gap-6" onSubmit={(e) => {
                            e.preventDefault();
                            alert("Tour Request Sent!");
                            setIsTourOpen(false);
                        }}>

                            {/* LEFT SIDE: CALENDAR + TIME */}
                            <div className="space-y-6">
                                <div>
                                    <div className="flex items-center  text-black gap-2 mb-3 text-sm font-medium">
                                        📅 Select date
                                    </div>
                                    <input
                                        type="date"
                                        className="w-full border rounded-lg px-3  text-black py-2"
                                        required
                                    />
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 mb-3 text-sm  text-black font-medium">
                                        ⏰ Select time
                                    </div>
                                    <select className="w-full border rounded-lg px-3  text-black py-2">
                                        <option>Select time</option>
                                        <option>9:00 AM</option>
                                        <option>11:00 AM</option>
                                        <option>2:00 PM</option>
                                        <option>4:00 PM</option>
                                    </select>
                                </div>
                            </div>

                            {/* RIGHT SIDE: FORM FIELDS */}
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm  text-black font-medium">Full name</label>
                                    <input placeholder="Enter your name" className="w-full  text-black border rounded-lg px-3 py-2 mt-1" required />
                                </div>
                                <div>
                                    <label className="text-sm  text-black font-medium">Email address</label>
                                    <input type="email" placeholder="Enter your email" className="w-full  text-black border rounded-lg px-3 py-2 mt-1" required />
                                </div>
                                <div>
                                    <label className="text-sm  text-black font-medium">Phone number</label>
                                    <input placeholder="Enter your number" className="w-full border  text-black rounded-lg px-3 py-2 mt-1" />
                                </div>
                                <div>
                                    <label className="text-sm  text-black font-medium">Cluster</label>
                                    <select className="w-full  text-black border rounded-lg px-3 py-2 mt-1">
                                        <option>Select cluster</option>
                                        <option>Cluster A</option>
                                        <option>Cluster B</option>
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-sm  text-black font-medium">Property type</label>
                                        <select className="w-full  text-black border rounded-lg px-3 py-2 mt-1">
                                            <option>Select type</option>
                                            <option>Apartment</option>
                                            <option>Duplex</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium  text-black">Unit</label>
                                        <select className="w-full border rounded-lg px-3  text-black py-2 mt-1">
                                            <option>Select unit</option>
                                            <option>Unit 1</option>
                                            <option>Unit 2</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm  text-black font-medium">Note</label>
                                    <textarea placeholder="Enter message" className="w-full border  text-black rounded-lg px-3 py-2 mt-1 h-24"></textarea>
                                </div>
                            </div>

                            {/* FOOTER */}
                            <div className="md:col-span-2 flex justify-end pt-4 border-t">
                                <button type="submit" className="bg-[#4A5A3A] text-white px-8 py-2 rounded-lg font-semibold">
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className='md:hidden'>
                        <button onClick={() => setIsOpen(true)}>
                        <Menu size={28} className='text-black' />
                        </button>
                    </div>
                    <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} />
                </div>
            )}
        </nav>
    )
}

export default NavBar