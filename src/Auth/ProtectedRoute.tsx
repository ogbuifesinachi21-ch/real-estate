import React, { useState } from 'react'
import { useEffect } from "react";
import { useNavigate } from 'react-router-dom'; // 1. Use this instead of next/navigation

function ProtectedRoute({ children }: { children: React.ReactNode }) {
const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true); // 1. Add loading

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/login"); // send to login if no user
    } else {
      setIsChecking(false); // 2. We are good, stop loading
    }
  }, [navigate]);

  if (isChecking) {
    return <div className="p-10 text-center">Loading...</div>; // 3. Show loading instead of blank
  }

  return <>{children}</>; // 4. Now show dashboard



  return (
    <div>ProtectedRoute</div>
  )
}

export default ProtectedRoute