import React from 'react'

function StatCard({title, value, subtitle}) {
  return (
    <div className="card">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
      {subtitle && <div className="text-xs text-slate-400 mt-1">{subtitle}</div>}
    </div>
  )
}

export default function Dashboard(){
  return (
    <div>
      <header className="mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-slate-600">Ringkasan aktivitas radiologi bulan ini</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Total Pasien" value="120" subtitle="Baru + Lama" />
        <StatCard title="Total Rontgen" value="320" subtitle="Termasuk Kontras" />
        <StatCard title="Total USG" value="210" subtitle="USG Abdomen & Obstetri" />
      </div>

      <div className="card">
        <h3 className="font-semibold mb-2">Aktivitas Terbaru</h3>
        <ul className="text-sm text-slate-600 space-y-2">
          <li>10 Des - Pasien rontgen thorax</li>
          <li>12 Des - USG abdomen</li>
          <li>13 Des - CT Scan kepala (kontras)</li>
        </ul>
      </div>
    </div>
  )
}
