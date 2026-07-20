import React, { useEffect } from 'react'
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import imagecontainer from '../assets/Image Container.png';
import container from '../assets/Container 0.png'
import { Link, Navigate, useNavigate } from 'react-router-dom';

 function Login() {
 const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if(email === "harrison@gmail.com" && password === "123456"){
      localStorage.setItem("user", JSON.stringify({email}));
      navigate("/dashboard");
      window.location.reload(); 
    } else {
      setError("Invalid email or password");
    }
  }


    return (
           <div className="min-h-screen flex bg-gray-100">
      
      {/* LEFT SIDE: IMAGE - NO STYLE USED */}
      <div className="hidden md:flex w-1/2 relative">
        <img 
          src="/serenia-house.jpg" 
          alt="Serenia House"
          className="w-full h-full object-cover"
        />
        
        {/* Dark overlay so text is readable */}
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>

        {/* Logo */}
        <div className="absolute top-8 left-8">
          <img src={imagecontainer} alt="Serenia" className="h-8" />
        </div>

        {/* Bottom Text */}
        <div className="absolute bottom-12 left-8 right-8 text-white z-10">
          <h2 className="text-3xl font-bold mb-2">Serenia House</h2>
          <p className="text-sm">Every house is built with sincerity, and a wise vision to help families create moments together from it.</p>
        </div>
      </div>

      {/* RIGHT SIDE: FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-sm">
          
          <h1 className="text-2xl font-bold text-black mb-2">Welcome back!</h1>
          <p className="text-sm text-gray-600 mb-8">Please log in to manage your properties and clusters.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">Email address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full border-gray-300 rounded px-3 py-2 text-black text-sm outline-none focus:border-[#4A5A3A]"
                required
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border-gray-300 rounded px-3 py-2 text-black text-sm outline-none focus:border-[#4A5A3A] pr-10"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-500"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}

            {/* LOGIN BUTTON */}
            <button 
              type="submit"
              className="w-full bg-[#4A5A3A] text-white py-2.5 rounded text-sm font-semibold hover:bg-[#3a4a2a] transition"
            >
              Login now
            </button>

            <p className="text-center text-sm text-gray-600">
              <a href="#" className="hover:underline">Forgot password?</a>
            </p>
          </form>

          <p className="text-xs text-center text-gray-500 mt-12">
            If you don't have an account, please contact the system administrator to request access.
          </p>
        </div>
      </div>
    </div>
        
    )
}

export default Login