import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'

const Item = ({to, label})=>{
  const loc = useLocation()
  const active = loc.pathname === to
  return (
    <Link to={to} className={`flex items-center gap-3 p-3 rounded-lg ${active ? 'bg-emerald-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`}>
      <FileText size={18} />
      <span className="font-medium">{label}</span>
    </Link>
  )
}

export default function Sidebar(){
  return (
    <div className="sidebar">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Instalasi Radiologi</h2>
        <p className="text-sm text-slate-500">Laporan Bulanan</p>
      </div>
      <nav className="space-y-2">
        <Item to="/" label="Dashboard" />
        <Item to="/form" label="Form Laporan" />
        <Item to="/tabel" label="Tabel Pemeriksaan" />
        <Item to="/profile" label="Profil" />
      </nav>
      <div className="mt-8 text-sm text-slate-500">
        <p>Versi: 1.0.0</p>
        <p className="mt-2">Hak Akses: Petugas Radiologi</p>
      </div>
    </div>
  )
}
