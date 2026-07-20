//import React from 'react'
import { ArrowLeft, Home } from "lucide-react";
import visual from '../assets/Visual Container.png'




function NotFound() {
   const goBack = () => window.history.back();
  const goHome = () => window.location.href = "/";
  return (
    <div className="min-h-screen bg-white flex-col justify-center px-6 md:px-20">
      {/* Leaf 404 Image */}
      <div className="flex justify-center">
        <img 
          src={visual}// upload your image or use the one you sent
          alt="404"
          className="max-w-lg w-full"
        />
      </div>

      {/* Text + Button */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-10 gap-6">
        <h1 className="text-3xl md:text-4xl font-semibold text-black">
          Oops, it seems <br /> you've gotten lost.
        </h1>

        <div className="text-right">
          <p className="text-sm text-gray-600 max-w-xs">
            The page you are looking for is not available or has been moved. 
            Don't worry, let's go back to the previous page.
          </p>
          <div className="flex gap-3 mt-4 justify-end">
            <button 
              onClick={goBack}
              className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-md text-sm hover:bg-gray-200"
            >
              <ArrowLeft size={14} className='text-black'/> Back to previous
            </button>
            <button 
              onClick={goHome}
              className="px-4 py-2 bg-black text-white rounded-md text-sm hover:bg-gray-800"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound