import { useState } from "react";
import ProtectedRoute from '../Auth/ProtectedRoute'
import {
  LayoutDashboard, ClipboardList, Building2, Edit, Upload, Settings, LogOut,
  Search, Bell, TrendingUp, TrendingDown, Phone, Mail, MoreVertical, X,
  Filter, ChevronLeft, ChevronRight, Check, Plus
} from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";

type AmenityState = { indoor: string[]; outdoor: string[]; safety: string[] };
type TourRequest = { id: string; name: string; email: string; phone: string; cluster: string; type: string; unit: string; date: string; time: string; status: string; notes: string };
type BrochureRequest = { id: string; name: string; email: string; phone: string; cluster: string; type: string; download: string; status: string };


function Dashboard() {
  const [page, setPage] = useState("dashboard");

  const navigate = useNavigate();


const handleLogout = () => {
  localStorage.removeItem("user"); // clear fake login
  navigate("/login"); // go to login
  window.location.reload(); // refresh navbar
}


return (

  <div className="flex h-screen bg-[#F5F5F4] text-gray-800 overflow-hidden">
    <div className="flex min-h-screen bg-gray-50">

    </div>

    {/* SIDEBAR - Make it scrollable on its own */}
    <aside className="w-64 bg-white border-r p-4 flex-col overflow-y-auto">
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-[#4A5A3A] rounded-lg flex items-center justify-center text-white font-bold">S</div>
        <h1 className="text-xl font-bold">Serenia</h1>
      </div>

      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-3 text-gray-400" />
        <input placeholder="Search anything..." className="bg-gray-50 border rounded-lg pl-9 pr-3 py-2 w-full text-sm" />
      </div>

      {/* 2. ADD flex-1 so this grows and pushes logout to bottom */}
      <nav className="flex-1 space-y-1">
        <p className="text-xs text-gray-400 px-3 mb-2">MAIN MENU</p>
        <SidebarItem icon={<LayoutDashboard size={18} />} label="Dashboard" active={page === "dashboard"} onClick={() => setPage("dashboard")} />
        <SidebarItem icon={<ClipboardList size={18} />} label="Request list" active={page === "requests"} onClick={() => setPage("requests")} />

        <p className="text-xs text-gray-400 px-3 mb-2 mt-4">PROPERTIES</p>
        <SidebarItem icon={<Building2 size={18} />} label="Liora estate" />
        <SidebarItem icon={<Building2 size={18} />} label="Nava heights" />
        <SidebarItem icon={<Building2 size={18} />} label="Aruna residence" />
        <SidebarItem icon={<Building2 size={18} />} label="Vekra park" />
        <SidebarItem icon={<Building2 size={18} />} label="Seraya grove" />
        <SidebarItem icon={<Plus size={18} />} label="Add new cluster" active={page === "properties"} onClick={() => setPage("properties")} />

        <p className="text-xs text-gray-400 px-3 mb-2 mt-4">OTHERS</p>
        <SidebarItem icon={<Edit size={18} />} label="Blogs" />
        <SidebarItem icon={<Upload size={18} />} label="Gallery" />
      </nav>

      {/* 3. mt-auto pushes this to bottom. It will scroll if screen is small */}
      {/* 3. mt-auto pushes this to bottom */}
      <div className="space-y-1 mt-auto pt-4">
        <button
          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition"
        >
          <Settings size={18} />
          <span>Settings</span>
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>

    {/* MAIN CONTENT - THIS IS THE ONLY SCROLL */}
    <main className="flex-1 overflow-y-auto p-6 pb-24 hide-scrollbar"> {/* pb-24 adds space at bottom so nothing hides */}
      <Topbar />
      {page === "dashboard" && <DashboardPage />}
      {page === "properties" && <PropertiesPage />}
      {page === "requests" && <RequestListPage />}
    </main>
  </div >
)
}


function Topbar() {
  return (
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <div className="flex items-center gap-4">
        <Bell size={20} className="text-gray-600" />
        <div className="flex items-center gap-2">
          <img src="https://i.pravatar.cc/32" alt="avatar" className="w-8 h-8 rounded-full" />
          <span className="font-medium">Harison</span>
        </div>
      </div>
    </div>
  )
}

function SidebarItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <div onClick={onClick} className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer ${active ? 'bg-[#F0F2EB] text-[#4A5A3A] font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
      {icon} <span>{label}</span>
    </div>
  )
}

// ============== 1. DASHBOARD PAGE ==============
function DashboardPage() {
  const linePoints = "10,180 40,160 70,140 100,130 130,90 160,110 190,80 220,70 250,60";

  return (
    <div>
      <div className="grid grid-cols-4 gap-6 mb-6">
        <StatCard title="Total properties" value="160" change="+8%" up={true} />
        <StatCard title="Available units" value="120" change="-5%" up={false} />
        <StatCard title="Upcoming tours" value="45" change="+12%" up={true} />
        <StatCard title="New request" value="21" change="+20%" up={true} />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Tour request</h3>
            <select className="border rounded-lg px-3 py-1 text-sm"><option>This year</option></select>
          </div>
          <div className="relative h-64">
            <svg viewBox="0 0 260 200" className="w-full h-full">
              <polyline points={linePoints} fill="none" stroke="#4A5A3A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="130" cy="90" r="5" fill="#4A5A3A" />
            </svg>
            <div className="absolute" style={{ left: '110px', top: '50px' }}>
              <div className="bg-black text-white px-3 py-2 rounded-lg text-sm shadow-lg">
                <p>May 2025</p><p>38 Tour request</p>
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'].map(m => <span key={m}>{m}</span>)}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Available units per cluster</h3>
            <MoreVertical size={18} className="text-gray-400" />
          </div>
          <div className="flex items-baseline gap-2 mb-4"><span className="text-3xl font-bold">120</span><span className="text-gray-500">/ 160</span></div>
          <div className="flex gap-1 mb-4 h-2">
            <div className="bg-[#8FA36A] rounded-full w-[28%]" /><div className="bg-[#9EB077] rounded-full w-[21%]" />
            <div className="bg-[#B0C184] rounded-full w-[18%]" /><div className="bg-[#C2D291] rounded-full w-[16%]" />
            <div className="bg-[#D4E39E] rounded-full w-[15%]" />
          </div>
          <div className="space-y-2 text-sm">
            <ClusterRow color="#8FA36A" name="Liora estate" value="34" percent="28.3%" />
            <ClusterRow color="#9EB077" name="Nava heights" value="26" percent="21.7%" />
            <ClusterRow color="#B0C184" name="Aruna residence" value="22" percent="18.3%" />
            <ClusterRow color="#C2D291" name="Vekra park" value="20" percent="16.7%" />
            <ClusterRow color="#D4E39E" name="Seraya grove" value="18" percent="15.0%" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-4">Latest request</h3>
          <LatestRequestCard name="Alex Johnson" type="Tour request - Unit A-8" email="alexj@gmail.com" phone="+1 253 555 0147" date="May, June 12, 2025" time="09:00 AM - 10:00 AM" />
          <LatestRequestCard name="Miya Agustine" type="Brochure request - Unit B-11" email="miya.a@outlook.com" phone="+1 702 555 2124" />
        </div>

        <div className="bg-white rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-4">Tour request</h3>
          <div className="flex items-end justify-between gap-4 h-48">
            <Bar height="90%" label="Liora" />
            <Bar height="75%" label="Nava" />
            <Bar height="60%" label="Aruna" />
            <Bar height="45%" label="Vekra" />
            <Bar height="30%" label="Seraya" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-4">Customer inquiries</h3>
          <div className="flex justify-center mb-4">
            <div className="w-40 h-40 rounded-full" style={{ background: `conic-gradient(#8FA36A 0 75%, #D4A017 75% 93.75%, #C4C4C4 93.75% 100%)` }}>
              <div className="w-24 h-24 bg-white rounded-full m-auto mt-8"></div>
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mb-2">Total of 240 Inquiries</p>
          <div className="flex justify-around text-sm">
            <div><span className="w-2 h-2 bg-[#8FA36A] rounded-full inline-block mr-1"></span> Answered 180</div>
            <div><span className="w-2 h-2 bg-[#D4A017] rounded-full inline-block mr-1"></span> Pending 45</div>
            <div><span className="w-2 h-2 bg-[#C4C4C4] rounded-full inline-block mr-1"></span> Declined 15</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Bar({ height, label }: { height: string; label: string }) {
  return (
    <div className="flex-1 flex-col items-center justify-end">
      <div className="w-full bg-[#4A5A3A] rounded-t-lg" style={{ height }}></div>
      <span className="text-xs text-gray-500 mt-2">{label}</span>
    </div>
  )
}

// ============== 2. PROPERTIES PAGE ==============
function PropertiesPage() {
  const [pricingTab, setPricingTab] = useState("Amenities");
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [amenities, setAmenities] = useState<AmenityState>({ indoor: ["Air conditioning (AC)", "Built-in wardrobe"], outdoor: ["Private garden"], safety: ["Security system"] });

  const toggleAmenity = (category: keyof AmenityState, item: string) => {
    setAmenities((prev) => ({ ...prev, [category]: prev[category].includes(item) ? prev[category].filter((i) => i !== item) : [...prev[category], item] }))
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Create new cluster</h2>
        <div className="flex gap-2 text-sm text-gray-500"><span>All clusters /</span><span className="text-black">Add new cluster</span></div>
      </div>

      {/* THIS IS THE WHITE CARD - NO OVERFLOW HERE */}
      <div className="bg-white rounded-2xl p-6 flex gap-8">
        <div className="w-64 flex-shrink-0">
          <StepperItem number={1} title="Details cluster" subtitle="Tell about the cluster" completed={true} />
          <StepperItem number={2} title="Clusters specs" subtitle="Add complete specifications" completed={true} />
          <StepperItem number={3} title="House media & gallery" subtitle="Cover photo, gallery, brochure" completed={true} />
          <StepperItem number={4} title="Type & units" subtitle="Adding property types and units" active={true} />
        </div>

        <div className="flex-1">
          <h3 className="text-xl font-bold text-center mb-1">Property type & units</h3>
          <p className="text-gray-500 text-sm text-center mb-6">Add property types for this cluster, along with the number of each unit.</p>

          <div className="flex gap-6 border-b mb-6">
            {["Details", "Pricing", "Gallery", "Floor plan", "Amenities"].map(tab => (
              <button key={tab} onClick={() => setPricingTab(tab)} className={`pb-2 ${pricingTab === tab ? 'border-b-2 border-[#4A5A3A] font-semibold' : 'text-gray-500'}`}>{tab}</button>
            ))}
          </div>

          <div className="space-y-6">
            <AmenitySection title="Indoor amenities" options={["Air conditioning (AC)", "Water heater", "Built-in wardrobe", "Kitchen set / pantry"]} selected={amenities.indoor} onToggle={(item) => toggleAmenity("indoor", item)} />
            <AmenitySection title="Outdoor / Private Amenities" options={["Private garden", "Private swimming pool", "Balcony / terrace"]} selected={amenities.outdoor} onToggle={(item) => toggleAmenity("outdoor", item)} />
            <AmenitySection title="Safety & Utility" options={["Security system", "Fire alarm", "Smoke detector"]} selected={amenities.safety} onToggle={(item) => toggleAmenity("safety", item)} />
          </div>

          <div className="flex justify-between pt-6 border-t mt-8">
            <button className="bg-gray-100 px-6 py-3 rounded-lg font-medium">Back</button>
            <button onClick={() => setShowPublishModal(true)} className="bg-[#4A5A3A] text-white px-8 py-3 rounded-lg font-semibold">Finish</button>
          </div>
        </div>
      </div>

      {showPublishModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96 relative">
            <button onClick={() => setShowPublishModal(false)} className="absolute top-4 right-4 text-gray-400"><X size={20} /></button>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#4A5A3A] rounded-xl flex items-center justify-center mx-auto mb-4"><Building2 size={32} color="white" /></div>
              <h3 className="text-xl font-bold mb-2">Want to publish now?</h3>
              <p className="text-gray-500 text-sm mb-6">You can publish now if everything is filled in, or save it as a draft.</p>
              <button className="w-full bg-[#4A5A3A] text-white py-3 rounded-lg font-semibold mb-3">Yes, Upload now</button>
              <button className="w-full bg-gray-100 py-3 rounded-lg font-semibold">Save as draft</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


// ============== 3. REQUEST LIST PAGE ==============
function RequestListPage() {
  const [activeTab, setActiveTab] = useState<"Request tour" | "Brochure tour" | "Schedule">("Request tour");
  const [selectedRequest, setSelectedRequest] = useState<TourRequest | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 5, 1));

  const tourRequests: TourRequest[] = [
    { id: "rt-1001", name: "Sarah Lim", email: "sarah.lim@gmail.com", phone: "+62 234 2343 0080", cluster: "Aruna residence", type: "Type A", unit: "28", date: "June 23, 2025", time: "09:00 AM", status: "Pending", notes: "Want to see the direction of the house & ask about mortgage installment plans." },
    { id: "rt-1002", name: "Andika Putra", email: "andika.putra@outlook.com", phone: "+62 812 3456", cluster: "Nava heights", type: "Type B", unit: "12", date: "11 Sept 2025", time: "10:00 AM", status: "Completed", notes: "" },
  ];

  const brochureRequests: BrochureRequest[] = [
    { id: "BR-1001", name: "Olivia Carter", email: "olivia.c@example.com", phone: "+1 253-555-0192", cluster: "Aruna residence", type: "Full Brochure", download: "WhatsApp", status: "Pending" },
    { id: "BR-1002", name: "Daniel Morris", email: "daniel.m@example.com", phone: "+1 702-555-0148", cluster: "Nava heights", type: "Floorplan Only", download: "Email", status: "Sending" },
  ];

  const getStatusColor = (status: string) => {
    if (status === "Pending") return "bg-yellow-100 text-yellow-700";
    if (status === "Sending") return "bg-orange-100 text-orange-700";
    if (status === "Done" || status === "Completed") return "bg-green-100 text-green-700";
    return "bg-gray-100 text-gray-700";
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Request list</h2>
      <div className="bg-white rounded-2xl p-6">
        <div className="flex gap-6 border-b mb-6">
          {(["Request tour", "Brochure tour", "Schedule"] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 ${activeTab === tab ? 'border-b-2 border-[#4A5A3A] font-semibold' : 'text-gray-500'}`}>{tab}</button>
          ))}
        </div>

        {activeTab === "Request tour" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="flex gap-3"><select className="border rounded-lg px-3 py-2 text-sm"><option>Latest</option></select><button className="border rounded-lg px-3 py-2 text-sm flex items-center gap-2"><Filter size={14} /> Filter</button></div>
              <div className="relative"><Search size={16} className="absolute left-3 top-3 text-gray-400" /><input placeholder="Search customer name, date, etc" className="border rounded-lg pl-9 pr-3 py-2 w-72 text-sm" /></div>
            </div>
            <table className="w-full text-sm">
              <thead className="text-left text-gray-500 border-b"><tr><th className="pb-3"><input type="checkbox" /></th><th className="pb-3">Request ID</th><th className="pb-3">Name</th><th className="pb-3">Email</th><th className="pb-3">Cluster</th><th className="pb-3">Type & Unit</th><th className="pb-3">Date</th><th className="pb-3">Time</th><th className="pb-3">Status</th></tr></thead>
              <tbody>{tourRequests.map(req => (
                <tr key={req.id} className="border-b hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedRequest(req)}>
                  <td className="py-4"><input type="checkbox" /></td><td className="py-4 text-gray-600">{req.id}</td><td className="py-4 font-medium">{req.name}</td>
                  <td className="py-4 text-gray-600">{req.email}</td><td className="py-4">{req.cluster}</td><td className="py-4">{req.type}</td>
                  <td className="py-4">{req.date}</td><td className="py-4">{req.time}</td>
                  <td className="py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(req.status)}`}>{req.status}</span></td>
                </tr>
              ))}</tbody>
            </table>

            {selectedRequest && (
              <div className="fixed inset-0 bg-black/30 z-50 flex justify-end">
                <div className="w-[400px] bg-white h-full p-6 overflow-y-auto shadow-2xl">
                  <div className="flex justify-between items-center mb-6"><h3 className="text-lg font-bold">Request tour details</h3><button onClick={() => setSelectedRequest(null)}><X size={20} /></button></div>
                  <DetailRow label="Request ID" value={selectedRequest.id} /><DetailRow label="Name" value={selectedRequest.name} />
                  <DetailRow label="Email" value={selectedRequest.email} /><DetailRow label="Phone" value={selectedRequest.phone} />
                  <DetailRow label="Cluster" value={selectedRequest.cluster} /><DetailRow label="Date" value={selectedRequest.date} />
                  <div className="my-4"><p className="text-sm font-semibold mb-2">Customer notes</p><p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedRequest.notes}</p></div>
                  <div className="flex gap-3"><button className="flex-1 bg-red-50 text-red-600 py-3 rounded-lg font-semibold">Cancel request</button><button className="flex-1 bg-[#4A5A3A] text-white py-3 rounded-lg font-semibold">Confirm</button></div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "Brochure tour" && (
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500 border-b"><tr><th className="pb-3"><input type="checkbox" /></th><th className="pb-3">Request ID</th><th className="pb-3">Name</th><th className="pb-3">Email</th><th className="pb-3">Phone number</th><th className="pb-3">Cluster</th><th className="pb-3">Brochure type</th><th className="pb-3">Download type</th><th className="pb-3">Status</th></tr></thead>
            <tbody>{brochureRequests.map(req => (
              <tr key={req.id} className="border-b hover:bg-gray-50">
                <td className="py-4"><input type="checkbox" /></td><td className="py-4 text-gray-600">{req.id}</td><td className="py-4 font-medium">{req.name}</td>
                <td className="py-4 text-gray-600">{req.email}</td><td className="py-4">{req.phone}</td><td className="py-4">{req.cluster}</td>
                <td className="py-4">{req.type}</td><td className="py-4">{req.download === "WhatsApp" ? "💬" : "📧"} {req.download}</td>
                <td className="py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(req.status)}`}>{req.status}</span></td>
              </tr>
            ))}</tbody>
          </table>
        )}

        {activeTab === "Schedule" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
              <div className="flex gap-2">
                <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} className="p-2 border rounded-lg"><ChevronLeft size={16} /></button>
                <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} className="p-2 border rounded-lg"><ChevronRight size={16} /></button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => <div key={day} className="text-center text-sm font-semibold text-gray-500 py-2">{day}</div>)}
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className="border rounded-lg p-2 min-h-[100px] bg-gray-50/50">
                  <div className="text-sm font-medium mb-1">{i + 1}</div>
                  {i + 1 === 23 && <div className="bg-white border-l-4 border-green-500 p-1 rounded text-xs"><p className="font-semibold">ID rt-1001</p><p className="text-gray-600">09:00 AM · Aruna residence</p></div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ============== HELPERS ==============
function StatCard({ title, value, change, up }: { title: string; value: string; change: string; up: boolean }) {
  return (<div className="bg-white rounded-2xl p-5"><p className="text-gray-500 text-sm">{title}</p><div className="flex items-baseline justify-between mt-2"><p className="text-3xl font-bold">{value}</p><div className={`flex items-center gap-1 text-sm ${up ? 'text-green-600' : 'text-red-600'}`}>{up ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {change} From last month</div></div></div>)
}
function ClusterRow({ color, name, value, percent }: { color: string; name: string; value: string; percent: string }) { return (<div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span><span>{name}</span></div><span className="text-gray-500">{value} · {percent}</span></div>) }
function LatestRequestCard({ name, type, email, phone, date, time }: { name: string; type: string; email: string; phone: string; date?: string; time?: string }) { return (<div className="border rounded-xl p-4 mb-3"><div className="flex justify-between items-start mb-2"><div className="flex gap-3"><div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold">{name.split(' ').map((n) => n[0]).join('')}</div><div><p className="font-semibold">{name}</p><p className="text-xs text-gray-500">{type}</p></div></div><div className="flex gap-2"><Phone size={14} className="text-gray-400" /><Mail size={14} className="text-gray-400" /></div></div><div className="text-sm space-y-1"><p><span className="text-gray-500">Email address:</span> {email}</p><p><span className="text-gray-500">Phone number:</span> {phone}</p>{date && <p><span className="text-gray-500">Date:</span> {date}</p>}{time && <p><span className="text-gray-500">Time:</span> {time}</p>}</div></div>) }
function AmenitySection({ title, options, selected, onToggle }: { title: string; options: string[]; selected: string[]; onToggle: (item: string) => void }) { return (<div className="border rounded-xl p-5"><h4 className="font-semibold mb-4">{title}</h4><div className="grid grid-cols-2 gap-x-8 gap-y-3">{options.map((item) => (<label key={item} className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={selected.includes(item)} onChange={() => onToggle(item)} className="w-4 h-4 accent-[#4A5A3A]" /><span className="text-sm">{item}</span></label>))}</div></div>) }
function StepperItem({ number, title, subtitle, active, completed }: { number: number; title: string; subtitle: string; active?: boolean; completed?: boolean }) { return (<div className="flex gap-3 mb-6"><div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${active ? 'bg-[#4A5A3A] text-white' : completed ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'}`}>{completed ? <Check size={16} /> : number}</div><div><p className={`font-semibold ${active ? 'text-[#4A5A3A]' : 'text-gray-700'}`}>{title}</p><p className="text-xs text-gray-500">{subtitle}</p></div></div>) }
function DetailRow({ label, value }: { label: string; value: string }) { return (<div className="flex justify-between text-sm py-1"><span className="text-gray-500">{label}</span><span className="font-medium">{value}</span></div>) }


export default Dashboard