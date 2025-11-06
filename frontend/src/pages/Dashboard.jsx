import React, { useState } from "react";
import {
  Users,
  BookOpen,
  Wallet,
  Calendar,
  GraduationCap,
  ClipboardList,
  User,
  Bus,
  AlertTriangle,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from "recharts";

const pieData = [
  { name: "Male", value: 65 },
  { name: "Female", value: 35 },
];
const barData = [
  { month: "Jan", income: 3000, expense: 2000 },
  { month: "Feb", income: 2800, expense: 1500 },
  { month: "Mar", income: 3500, expense: 2100 },
  { month: "Apr", income: 4000, expense: 2400 },
  { month: "May", income: 3200, expense: 1800 },
  { month: "Jun", income: 3700, expense: 2300 },
];
const COLORS = ["#2B2E4A", "#F5B89E"];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* SIDEBAR */}
      <aside
        className={`fixed md:sticky z-50 top-0 left-0 h-screen w-64 bg-white border-r shadow-sm flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo Section */}
        <div className="flex-shrink-0 flex items-center justify-between p-5 border-b">
          <h2 className="text-2xl font-bold text-orange-500 flex items-center gap-2">
            <img
              src="https://res.cloudinary.com/dt9jubdky/image/upload/v1753970860/abhinav_wmgv1d.jpg"
              alt="logo"
              className="w-8 h-8 rounded-full"
            />
            Abhinav
          </h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        {/* NAVIGATION - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <nav className="space-y-1 px-4 py-3">
            <SidebarButton active icon={<Users size={18} />} label="Dashboard" />
            <SidebarButton icon={<GraduationCap size={18} />} label="Students" />
            <SidebarButton icon={<User size={18} />} label="Teachers" />
            <SidebarButton icon={<Users size={18} />} label="Parents" />
            <SidebarButton icon={<Wallet size={18} />} label="Account" />
            <SidebarButton icon={<BookOpen size={18} />} label="Class" />
            <SidebarButton icon={<ClipboardList size={18} />} label="Exam" />
            <SidebarButton icon={<Bus size={18} />} label="Transport" />
            <SidebarButton icon={<AlertTriangle size={18} />} label="Notice" />
            <SidebarButton icon={<Calendar size={18} />} label="Calendar" />
          </nav>
        </div>

        {/* FIXED BOTTOM SETTINGS + LOGOUT */}
        <div className="flex-shrink-0 border-t border-gray-200 bg-white px-4 py-3 space-y-1">
          <SidebarButton icon={<Settings size={18} />} label="Settings" />
          <SidebarButton icon={<LogOut size={18} />} label="Logout" />
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* HEADER */}
        <header className="flex-shrink-0 flex justify-between items-center bg-white shadow-sm px-4 md:px-8 py-4 border-b sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-gray-600"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
            <h1 className="text-xl md:text-2xl p-1 font-semibold text-gray-700">
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search..."
              className="hidden md:block border rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <div className="flex items-center gap-2">
              <img
                src="https://res.cloudinary.com/dt9jubdky/image/upload/v1753970860/abhinav_wmgv1d.jpg"
                alt="profile"
                className="w-10 h-10 rounded-full border-2 border-orange-400"
              />
              <div className="hidden md:block">
                <p className="text-sm font-semibold text-gray-700">Steven Jhon</p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* SCROLLABLE CONTENT AREA */}
        <div className="flex-1 overflow-y-auto">
          <section className="p-4 md:p-8 space-y-8">
            {/* STATS CARDS */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard title="Students" value="1260" />
              <StatCard title="Teachers" value="224" />
              <StatCard title="Parents" value="840" />
              <StatCard title="Earnings" value="$54,000" />
            </div>

            {/* MAIN GRID: CHART + RIGHT PANEL */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* LEFT CONTENT */}
              <div className="col-span-2 space-y-6">
                {/* Bar Chart */}
                <div className="bg-white shadow rounded-xl p-6">
                  <h2 className="text-lg font-semibold mb-3">Earnings (2023)</h2>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={barData}>
                      <XAxis dataKey="month" />
                      <Tooltip />
                      <Bar dataKey="income" fill="#F5B89E" />
                      <Bar dataKey="expense" fill="#2B2E4A" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Notice Board */}
                <div className="bg-white rounded-xl p-6 shadow">
                  <h3 className="text-lg font-semibold mb-3">Notice Board</h3>
                  <ul className="space-y-3 text-gray-700 text-sm">
                    <li>📢 Inter-school competition — 9 Feb 2025</li>
                    <li>🎯 Science Fair — 20 Feb 2025</li>
                    <li>📚 Parent Meeting — 28 Feb 2025</li>
                    <li>🎓 Annual Day Celebration — 15 Mar 2025</li>
                  </ul>
                </div>
              </div>

              {/* RIGHT PANEL */}
              <div className="space-y-6">
                {/* Pie Chart */}
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="text-lg font-semibold mb-3">Students Ratio</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={pieData} dataKey="value" outerRadius={80} label>
                        {pieData.map((entry, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-4 text-sm mt-2 text-gray-600">
                    <span>👦 Male 65%</span>
                    <span>👧 Female 35%</span>
                  </div>
                </div>

                {/* Event Calendar */}
                <div className="bg-[#2B2E4A] text-white rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4">Event Calendar</h3>
                  <div className="grid grid-cols-7 gap-2 text-center text-sm">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-md ${
                          i === 15 ? "bg-orange-400 text-white" : "bg-white/10"
                        }`}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Community Card */}
                <div className="bg-orange-100 rounded-xl p-6 text-center">
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">
                    Join the community
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Stay updated with school news and announcements.
                  </p>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
                    Explore now
                  </button>
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <footer className="text-center py-4 border-t text-sm text-gray-500 bg-white">
              © 2024 Abhinav H.S. School — All rights reserved.
            </footer>
          </section>
        </div>
      </div>
    </div>
  );
}

/* COMPONENTS */
function SidebarButton({ icon, label, active }) {
  return (
    <button
      className={`flex items-center gap-3 w-full p-2 rounded-md text-sm transition 
        ${active ? "bg-orange-100 text-orange-700 font-medium" : "text-gray-600 hover:bg-gray-100"}`}
    >
      <span className="text-gray-500">{icon}</span>
      {label}
    </button>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition text-center">
      <h3 className="text-gray-500 text-sm mb-1">{title}</h3>
      <p className="text-xl md:text-2xl font-bold text-gray-800">{value}</p>
    </div>
  );
}