//import React from 'react'
import { useState } from "react";

const tabs = ["Pending", "Approved", "Rejected"];

function RequestList() {
    const [activeTab, setActiveTab] = useState("Pending");

  const fakeRequests = {
    Pending: [{id: 1, name: "John Doe", property: "Luxury Villa", date: "Oct 4"}],
    Approved: [{id: 2, name: "Jane Smith", property: "Beach House", date: "Oct 3"}],
    Rejected: []
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Request Lists</h2>

      <div className="flex border-b mb-4">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 -mb-px ${activeTab === tab? "border-b-2 border-[#4A5A3A] font-bold text-[#4A5A3A]" : "text-gray-500"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Customer Name</th>
              <th className="p-3 text-left">Property</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {fakeRequests[activeTab as keyof typeof fakeRequests].map(r => (
              <tr key={r.id} className="border-t">
                <td className="p-3">{r.name}</td>
                <td className="p-3">{r.property}</td>
                <td className="p-3">{r.date}</td>
                <td className="p-3">{activeTab}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {fakeRequests[activeTab as keyof typeof fakeRequests].length === 0 && <p className="p-4 text-center text-gray-400">No {activeTab} requests</p>}
      </div>
    </div>
  )
}

export default RequestList