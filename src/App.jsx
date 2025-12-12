import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import FormLaporan from './pages/FormLaporan'
import TabelPemeriksaan from './pages/TabelPemeriksaan'
import Profile from './pages/Profile'

export default function App(){
  return (
    <div className="min-h-screen flex">
      <aside className="w-72 p-6">
        <Sidebar />
      </aside>
      <main className="flex-1 p-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/form" element={<FormLaporan />} />
          <Route path="/tabel" element={<TabelPemeriksaan />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  )
}
