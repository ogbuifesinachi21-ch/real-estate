//import React from 'react'
import { useState, useEffect } from "react";
import { X, Calendar, Clock } from "lucide-react";

// FAKE API
const fakeSubmitTour = (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Tour Request Submitted:", data);
      resolve({ success: true })
    }, 1000)
  })
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

function RequestTour({ isOpen, onClose }: Props) { 
    const [selectedDate, setSelectedDate] = useState(20);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", cluster: "", propertyType: "", unit: "", time: "", note: ""
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const days = Array.from({length: 30}, (_, i) => i + 1);
  const times = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fakeSubmitTour({...form, date: selectedDate});
    alert("Tour request sent! We will contact you soon.");
    setLoading(false);
    onClose();
  };
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="font-semibold text-lg">Request tour</h2>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2">
          
          {/* LEFT SIDE */}
          <div className="p-6 border-r">
            {/* CALENDAR */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-sm font-medium mb-4">
                <Calendar size={16} /> Select date
              </div>
              <div className="grid grid-cols-7 gap-2 text-center text-sm">
                {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => <div key={d} className="text-gray-400">{d}</div>)}
                {days.map(day => (
                  <button
                    type="button"
                    key={day}
                    onClick={() => setSelectedDate(day)}
                    className={`py-2 rounded hover:bg-gray-100 ${
                      selectedDate === day ? "bg-[#5b5b3d] text-white" : ""
                    } ${day === 17 ? "border border-gray-300" : ""}`}
                  >
                    {day.toString().padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>

            {/* TIME */}
            <div>
              <div className="flex items-center gap-2 text-sm font-medium mb-4">
                <Clock size={16} /> Select time
              </div>
              <label className="text-sm font-medium">Preferred time</label>
              <select 
                required
                value={form.time}
                onChange={(e) => setForm({...form, time: e.target.value})}
                className="w-full border rounded px-3 py-2 mt-1 text-sm"
              >
                <option value="">Select time</option>
                {times.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="p-6 space-y-4">
            <div>
              <label className="text-sm font-medium">Full name</label>
              <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Enter your name" className="w-full border rounded px-3 py-2 mt-1 text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium">Email address</label>
              <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Enter your email" className="w-full border rounded px-3 py-2 mt-1 text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium">Phone number</label>
              <div className="flex">
                <span className="border rounded-l px-2 py-2 bg-white text-sm flex items-center gap-1">🇺🇸 +1</span>
                <input required type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Enter your number" className="w-full border-l-0 rounded-r px-3 py-2 text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Cluster</label>
              <select required value={form.cluster} onChange={e => setForm({...form, cluster: e.target.value})} className="w-full border rounded px-3 py-2 mt-1 text-sm">
                <option value="">Select cluster</option>
                <option>Serenia Hills</option>
                <option>Serenia Gardens</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Property type</label>
                <select required value={form.propertyType} onChange={e => setForm({...form, propertyType: e.target.value})} className="w-full border rounded px-3 py-2 mt-1 text-sm">
                  <option value="">Select type</option>
                  <option>Villa</option>
                  <option>Apartment</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Unit</label>
                <select required value={form.unit} onChange={e => setForm({...form, unit: e.target.value})} className="w-full border rounded px-3 py-2 mt-1 text-sm">
                  <option value="">Select unit</option>
                  <option>Unit A1</option>
                  <option>Unit B2</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Note</label>
              <textarea rows={3} value={form.note} onChange={e => setForm({...form, note: e.target.value})} placeholder="Enter message" className="w-full border rounded px-3 py-2 mt-1 text-sm"></textarea>
            </div>
          </div>

          {/* FOOTER */}
          <div className="md:col-span-2 p-4 border-t flex justify-end">
            <button 
              type="submit" 
              disabled={loading}
              className="bg-[#5b5b3d] text-white px-6 py-2 rounded font-medium hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RequestTour