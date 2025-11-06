import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Admissions from './pages/Admissions'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Payments from './pages/Payments'
import AdminDashboard from './pages/AdminDashboard'
import React from 'react'

export default function App(){
  return (
    <div>
      {/* <Navbar/> */}
      <div className="container py-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
            {/* <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/" element={<Home/>} />
            <Route path="/admissions" element={<Admissions/>} />
             <Route path="/dashboard" element={<Dashboard/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/payments" element={<Payments/>} /> */}
        </Routes>
      </div>
    </div>
  )
}
