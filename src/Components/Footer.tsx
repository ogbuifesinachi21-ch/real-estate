//import React from 'react'
import { useState } from 'react';
import Container0 from '../assets/Container 0.png'
//import { Building } from 'lucide-react';

//type FooterProps = {
  //title: //string;
 // links: //{ label: //string; href: string }[];
//}

function Footer() {
const [email, setEmail] = useState("");

// 2. DATA: Just plain arrays. This is the "JS part"
const companyLinks = [
  { label: "About us", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Press & Media", href: "#" },
  { label: "Opportunity", href: "#" },
];

const servicesLinks = [
  { label: "Property listings", href: "#" },
  { label: "Progress tracking", href: "#" },
  { label: "Virtual tours", href: "#" },
  { label: "Consultation", href: "#" },
];

const resourcesLinks = [
  { label: "Blog & articles", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Guide & Tutorials", href: "#" },
  { label: "Help Center", href: "#" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Cookie policy", href: "#" },
  { label: "Disclaimer", href: "#" },
];

// 3. FUNCTION: What happens when you click Subscribe
function handleSubscribe(e: React.FormEvent) {
  e.preventDefault(); // stops page from refreshing
  alert("Subscribed with: " + email); // just to test it
  setEmail(""); // clear the input
}

return ( 
 <footer className="w-full bg-[#0a0a0a] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">

        {/* TOP SECTION: CTA + IMAGE */}
        {/* mobile: stack, md: side by side */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8 mb-10">
          {/* Left Text */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-5 leading-tight">
              Create rare <br /> moments with <br /> your family now
            </h2>
            <button className="px-4 py-2 mr-3 bg-white text-black rounded">
              Schedule a tour
            </button>
            <button className="px-4 py-2 bg-neutral-800 text-white rounded">
              View clusters
            </button>
          </div>

          {/* Right Image */}
          <div className="border border-neutral-800 p-2 self-center">
            <img 
              src={Container0} 
              alt="house" 
              className="w-64 h-44 object-cover" 
            />
          </div>
        </div>

        {/* MIDDLE SECTION: Logo + Subscribe */}
        {/* mobile: stack, sm: side by side */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-6 py-5 border-t border-b border-neutral-800">
          {/* Left: Logo + Contact */}
          <div className="text-center sm:text-left">
            <p className="font-bold mb-2">☐ Serenia</p>
            <p className="text-xs text-gray-400">sereniasupport@serenia.com</p>
            <p className="text-xs text-gray-400">(+1) 345 - 3345 - 005</p>
          </div>

          {/* Right: Subscribe Form */}
          <div className="text-center sm:text-left">
            <p className="mb-2">Subscribe to get the <br /> latest information from us</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-3 py-2 bg-black border-neutral-800 text-white rounded w-full sm:w-auto"
              />
              <button type="submit" className="px-4 py-2 bg-white text-black rounded">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* BOTTOM SECTION: 5 COLUMNS */}
        {/* mobile: 2 columns, sm: 3 columns, md: 5 columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 pt-8 text-sm">
          
          {/* Column 1 */}
          <div>
            <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-4">COMPANY</h4>
            <ul className="space-y-2">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-4">SERVICES</h4>
            <ul className="space-y-2">
              {servicesLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-4">RESOURCES</h4>
            <ul className="space-y-2">
              {resourcesLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-4">LEGAL</h4>
            <ul className="space-y-2">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5 - Duplicate LEGAL */}
          <div>
            <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-4">LEGAL</h4>
            <ul className="space-y-2">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </footer>
)
}

export default Footer