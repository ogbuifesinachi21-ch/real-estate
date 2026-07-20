import { Check } from 'lucide-react'
//import React from 'react'
import { Link } from 'react-router-dom'

function PasswordSuccess() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-16 px-4">
      
      {/* LOGO */}
      <div className="flex items-center gap-2 mb-10">
        <div className="w-7 h-7 bg-[#4a4a2f] rounded flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
        </div>
        <span className="font-bold text-xl text-gray-800">Serenia</span>
      </div>

      {/* CARD */}
      <div className="w-full max-w-md bg-white rounded shadow-sm overflow-hidden">
        
        {/* CONTENT */}
        <div className="p-8 text-center">
          {/* Green Check Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#6b8e23] to-[#4a4a2f] rounded-full flex items-center justify-center shadow-lg">
              <Check size={32} strokeWidth={3} className="text-white" />
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-2">Password updated!</h2>
          <p className="text-gray-500 text-sm">
            Your password has been reset. You can now use your new credentials to log in.
          </p>
        </div>

        {/* BUTTON FOOTER */}
        <div className="p-6 bg-gray-50">
          <Link to="/login">
            <button className="w-full bg-[#4a4a2f] text-white py-2.5 rounded font-medium hover:bg-[#3a3a24] transition">
              Back to login
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PasswordSuccess