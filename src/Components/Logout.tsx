//import React from 'react'
//import { LogOut } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}


function Logout({ isOpen, onClose, onConfirm }: Props) {
    if (!isOpen) return null;
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-sm p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* DOOR ICON */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-[#ff4d2e] rounded flex items-center justify-center">
            <div className="w-8 h-12 bg-white rounded-sm relative">
              <div className="w-1 h-2 bg-[#ff4d2e] absolute right-1 top-1/2 -translate-y-1/2"></div>
            </div>
          </div>
        </div>

        <h2 className="text-lg font-semibold mb-1">Sure want to log out?</h2>
        <p className="text-sm text-gray-500 mb-6">
          Are you sure you want to log out of this account?
        </p>

        {/* BUTTONS */}
        <div className="space-y-2">
          <button 
            onClick={onConfirm}
            className="w-full bg-[#ff4d2e] text-white py-2.5 rounded font-medium hover:opacity-90"
          >
            Yes, log out
          </button>
          <button 
            onClick={onClose}
            className="w-full bg-gray-100 text-gray-700 py-2.5 rounded font-medium hover:bg-gray-200"
          >
            No, keep here
          </button>
        </div>
      </div>
    </div>
  )
}

export default Logout