import { useState } from 'react';
import { LayoutDashboard, Users, Database, FileText, Settings, LogOut } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('users');

  const menu = [
    { name: 'Overview', icon: <LayoutDashboard size={18} />, key: 'overview' },
    { name: 'Users', icon: <Users size={18} />, key: 'users' },
    { name: 'Database', icon: <Database size={18} />, key: 'database' },
    { name: 'Reports', icon: <FileText size={18} />, key: 'reports' },
    { name: 'Settings', icon: <Settings size={18} />, key: 'settings' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-gray-200 flex flex-col">
        <div className="px-6 py-4 text-lg font-bold border-b border-gray-700">My School</div>
        <nav className="flex-1 px-3 py-4 space-y-2">
          {menu.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`flex items-center w-full px-3 py-2 text-sm rounded-md hover:bg-gray-800 transition-all ${
                activeTab === item.key ? 'bg-blue-600 text-white' : ''
              }`}
            >
              <span className="mr-2">{item.icon}</span> {item.name}
            </button>
          ))}
        </nav>
        <button className="flex items-center gap-2 px-6 py-3 border-t border-gray-700 hover:bg-gray-800">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="flex justify-between items-center bg-blue-600 text-white px-6 py-4">
          <h1 className="text-lg font-semibold capitalize">{activeTab}</h1>
          <button className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-semibold">
            + Add New
          </button>
        </header>

        <section className="flex-1 p-6 overflow-y-auto bg-gray-50">
          {activeTab === 'users' && (
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">User Management</h2>
              <div className="flex justify-between items-center mb-4">
                <input
                  type="text"
                  placeholder="Search user by name, email or ID"
                  className="border border-gray-300 rounded px-3 py-2 w-1/2"
                />
                <button className="bg-blue-600 text-white px-4 py-2 rounded">Add User</button>
              </div>
              <div className="text-gray-500 text-center py-10 border rounded-md border-dashed">
                No users for this project yet
              </div>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-gray-700 font-semibold">Total Students</h3>
                <p className="text-3xl font-bold text-blue-600 mt-2">1,230</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-gray-700 font-semibold">Teachers</h3>
                <p className="text-3xl font-bold text-green-600 mt-2">58</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-gray-700 font-semibold">Pending Fees</h3>
                <p className="text-3xl font-bold text-red-600 mt-2">₹45,000</p>
              </div>
            </div>
          )}

          {activeTab === 'database' && (
            <div className="bg-white shadow rounded-lg p-6 text-gray-700">
              <h2 className="text-xl font-semibold mb-4">Database Overview</h2>
              <p>Connected to MongoDB database: <b>school_db</b></p>
              <p className="mt-2">Collections: students, teachers, payments, users</p>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="bg-white p-6 rounded-lg shadow text-gray-700">
              <h2 className="text-xl font-semibold mb-4">Reports</h2>
              <p>Generate and export school performance reports here.</p>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-white p-6 rounded-lg shadow text-gray-700">
              <h2 className="text-xl font-semibold mb-4">System Settings</h2>
              <p>Manage authentication, payment integrations, and notifications.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
