import { ChevronDown, X } from 'lucide-react';
import React, { useState } from 'react'

type MobileMenuProps = {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

function MobileMenu({ isOpen, setIsOpen }: MobileMenuProps)  {
    const [isPropOpen, setIsPropOpen] = useState(false);

  return (
    <>
      {/* SLIDE DRAWER */}
      <div className={`
        fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        md:hidden
      `}>
        
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        {/* LINKS */}
        <ul className="px-6 py-4 space-y-2">
          <li className="text-xs text-gray-500 pb-2">MAIN MENU</li>

          {/* DROPDOWN */}
          <li>
            <button 
              onClick={() => setIsPropOpen(!isPropOpen)} 
              className="w-full flex justify-between items-center py-3 px-2 hover:bg-gray-100 rounded"
            >
              Properties <ChevronDown size={16}/>
            </button>
            {isPropOpen && (
              <div className="pl-4 space-y-1">
                <a onClick={() => setIsOpen(false)} href="/aruna-residence" className="block py-2">Aruna Residence</a>
                <a onClick={() => setIsOpen(false)} href="/serenia-heights" className="block py-2">Serenia Heights</a>
              </div>
            )}
          </li>

          <li><a onClick={() => setIsOpen(false)} href="#" className="block py-3 hover:bg-gray-100 px-2 rounded">Amenities</a></li>
          <li><a onClick={() => setIsOpen(false)} href="#" className="block py-3 hover:bg-gray-100 px-2 rounded">Gallery</a></li>
          <li><a onClick={() => setIsOpen(false)} href="#" className="block py-3 hover:bg-gray-100 px-2 rounded">Blogs</a></li>

          <li className="border-t pt-4 mt-2"></li>
          <li><button onClick={() => setIsOpen(false)} className="w-full py-3 border rounded-md">Contact us</button></li>
          <li><button onClick={() => setIsOpen(false)} className="w-full py-3 bg-blue-100 rounded-md">Request tour</button></li>
          <li><button onClick={() => setIsOpen(false)} className="w-full py-3 bg-black text-white rounded-md">Dashboard</button></li>
        </ul>
      </div>

      {/* OVERLAY */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
        ></div>
      )}
    </>
  )
}

export default MobileMenu