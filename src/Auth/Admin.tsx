//import React from 'react'
import { useState } from "react";
import { Plus, Search, ChevronLeft, ChevronRight, X } from "lucide-react";

const steps = ["Basic Info", "Images", "Amenities", "Pricing", "Review"];

function Admin() {
    const [step, setStep] = useState(0);
  const [showWizard, setShowWizard] = useState(false);

  const properties = [
    { id: 1, name: "Luxury Villa Port Harcourt", location: "PHC", status: "Published" },
    { id: 2, name: "Beach House", location: "Lagos", status: "Draft" },
  ];

  return (
     <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Properties</h2>
        <button onClick={() => setShowWizard(true)} className="bg-[#4A5A3A] text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={16}/> Add Property
        </button>
      </div>

      {showWizard && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-3xl rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Add New Property</h3>
              <button onClick={() => setShowWizard(false)}><X size={20}/></button>
            </div>

            <div className="flex justify-between mb-6">
              {steps.map((s, i) => (
                <div key={s} className={`text-center text-xs ${i <= step? "text-[#4A5A3A] font-bold" : "text-gray-400"}`}>
                  <div className={`w-8 h-8 rounded-full mx-auto mb-1 flex items-center justify-center ${i <= step? "bg-[#4A5A3A] text-white" : "bg-gray-200"}`}>{i+1}</div>
                  {s}
                </div>
              ))}
            </div>

            <div className="min-h-[250px] border rounded p-4">
              <h3 className="font-bold text-lg mb-2">{steps}</h3>
              <input placeholder={`${steps} field goes here`} className="w-full border p-2 rounded"/>
            </div>

            <div className="flex justify-between mt-4">
              <button onClick={() => setShowWizard(false)} className="border px-4 py-2 rounded">Cancel</button>
              <div className="flex gap-2">
                {step > 0 && <button onClick={() => setStep(step-1)} className="border px-4 py-2 rounded flex items-center gap-1"><ChevronLeft size={16}/> Back</button>}
                <button onClick={() => step < 4? setStep(step+1) : setShowWizard(false)} className="bg-[#4A5A3A] text-white px-4 py-2 rounded flex items-center gap-1">
                  {step < 4? "Next" : "Finish"} <ChevronRight size={16}/>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="border rounded-lg overflow-hidden">
        <div className="p-3 border-b">
          <input placeholder="Search properties..." className="border px-3 py-1.5 rounded w-64"/>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Property Name</th>
              <th className="p-3 text-left">Location</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {properties.map(p => (
              <tr key={p.id} className="border-t">
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.location}</td>
                <td className="p-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Admin