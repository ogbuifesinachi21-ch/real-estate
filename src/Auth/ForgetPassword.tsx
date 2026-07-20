//import React from 'react'
import { useState } from "react";
import { Info, X } from "lucide-react";
import { Link } from "react-router-dom";

// FAKE API
const fakeResetPassword = (email: string) => {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if(email.includes("@")) {
        resolve("Reset link sent to your email")
      } else {
        reject("Please enter a valid email address")
      }
    }, 1000)
  })
}




function ForgetPassword() {
    const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showAlert, setShowAlert] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const res = await fakeResetPassword(email);
      setMessage(res);
    } catch (err) {
      setError(err as string);
    } finally {
      setLoading(false);
    }
  };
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
      <div className="w-full max-w-md bg-white rounded shadow-sm">
        
        {/* FORM HEADER */}
        <div className="p-8 border-b">
          <h2 className="text-2xl font-bold mb-2">Forgot password?</h2>
          <p className="text-gray-500 text-sm">
            Enter your registered email, and we'll send you a reset link to recover your account.
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          {error && <div className="bg-red-50 text-red-600 p-3 rounded text-sm">{error}</div>}
          {message && <div className="bg-green-50 text-green-600 p-3 rounded text-sm">{message}</div>}

          <div>
            <label className="text-sm font-medium text-gray-700">Email address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address" 
              className="w-full border-gray-200 rounded px-3 py-2.5 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b5b3d]" 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#4a4a2f] text-white py-2.5 rounded font-medium hover:bg-[#3a3a24] disabled:opacity-50 transition"
          >
            {loading ? "Sending..." : "Send reset link"}
          </button>

          <Link to="/login">
            <button 
              type="button"
              className="w-full bg-gray-100 text-gray-700 py-2.5 rounded font-medium hover:bg-gray-200 transition"
            >
              Didn't get the link?
            </button>
          </Link>
        </form>

        {/* IMPORTANT ALERT */}
        {showAlert && (
          <div className="m-4 p-4 bg-amber-50 border border-amber-200 rounded flex gap-3 relative">
            <Info size={18} className="text-amber-600 mt-0.5 flex-shrink-0"/>
            <div>
              <p className="font-semibold text-sm text-gray-800">Important!</p>
              <p className="text-xs text-gray-600 mt-1">
                Make sure you enter the correct email address, and if you forget which email address you registered with, contact the system administrator.
              </p>
            </div>
            <button onClick={() => setShowAlert(false)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
              <X size={16}/>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ForgetPassword