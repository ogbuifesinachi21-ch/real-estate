//import React from 'react'
import { useState } from "react";
import { Eye, EyeOff, Check, X, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

// FAKE API
const fakeUpdatePassword = (password: string) => {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      console.log(password) // <-- now we "use" it
      resolve("Password updated successfully")
    }, 1000)
  })
}

function ResetPassword() {
     const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Password validation rules
  const validations = {
    hasSymbol: /[!@#$%^&*]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasCapital: /[A-Z]/.test(password),
    minLength: password.length >= 8,
  };
  
  const allValid = Object.values(validations).every(Boolean);
  const passwordsMatch = password === confirmPassword && confirmPassword !== "";
  const showMatchError = confirmPassword !== "" && !passwordsMatch;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!allValid) {
      setError("Please meet all password requirements");
      return;
    }
    if (!passwordsMatch) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await fakeUpdatePassword(password);
      alert("Password updated successfully!");
      navigate("/login");
    } catch (err) {
      setError("Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  const ValidationItem = ({ valid, text }: {valid: boolean, text: string}) => (
    <div className="flex items-center gap-2 text-sm">
      {valid ? 
        <Check size={16} className="text-green-600" /> : 
        <X size={16} className="text-red-500" />
      }
      <span className={valid ? "text-gray-700" : "text-gray-500"}>{text}</span>
    </div>
  );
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
        
        {/* FORM HEADER */}
        <div className="p-8 border-b">
          <h2 className="text-2xl font-bold mb-2">Reset your password</h2>
          <p className="text-gray-500 text-sm">
            Enter a new password for your Serenia Admin account.
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <div className="p-8 space-y-5">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded text-sm flex items-center gap-2">
                <AlertCircle size={16}/> {error}
              </div>
            )}

            {/* PASSWORD */}
            <div>
              <label className="text-sm font-medium text-gray-700">Password</label>
              <div className="relative mt-1">
                <input 
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full border rounded px-3 py-2.5 text-sm pr-10 focus:outline-none focus:ring-2 ${
                    password && !allValid ? "border-red-500 focus:ring-red-500" : "border-gray-200 focus:ring-[#5b5b3d]"
                  }`} 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPass(!showPass)} 
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showPass ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
              </div>

              {/* Error message */}
              {password && !validations.hasCapital && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                  <AlertCircle size={14}/> Your password is not using 1 capital letter
                </p>
              )}

              {/* Validation Box */}
              {password && (
                <div className="mt-3 p-4 bg-gray-50 rounded">
                  <p className="text-sm font-medium mb-3">Make sure your password is :</p>
                  <div className="grid grid-cols-2 gap-2">
                    <ValidationItem valid={validations.hasSymbol} text="At least contain 1 symbol" />
                    <ValidationItem valid={validations.minLength} text="Minimum 8 characters" />
                    <ValidationItem valid={validations.hasNumber} text="At least contain 1 number" />
                    <ValidationItem valid={validations.hasCapital} text="Using 1 capital letter" />
                  </div>
                </div>
              )}
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="text-sm font-medium text-gray-700">Confirm password</label>
              <div className="relative mt-1">
                <input 
                  type={showConfirmPass ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full border rounded px-3 py-2.5 text-sm pr-10 focus:outline-none focus:ring-2 ${
                    showMatchError ? "border-red-500 focus:ring-red-500" : "border-gray-200 focus:ring-[#5b5b3d]"
                  }`} 
                />
                <button 
                  type="button" 
                  onClick={() => setShowConfirmPass(!showConfirmPass)} 
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showConfirmPass ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
              </div>
              {showMatchError && (
                <p className="text-red-500 text-xs mt-2">Passwords do not match</p>
              )}
            </div>
          </div>

          {/* BUTTON FOOTER */}
          <div className="p-6 bg-gray-50">
            <button 
              type="submit" 
              disabled={loading || !allValid || !passwordsMatch}
              className="w-full bg-[#4a4a2f] text-white py-2.5 rounded font-medium hover:bg-[#3a3a24] disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? "Updating..." : "Update password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ResetPassword