import React from 'react'

const sample = [
  {id:1, nama:'Siti', umur:34, layanan:'Rontgen', tgl:'2025-12-10'},
  {id:2, nama:'Budi', umur:45, layanan:'USG', tgl:'2025-12-11'},
  {id:3, nama:'Ani', umur:29, layanan:'CT Scan', tgl:'2025-12-12'}
]

export default function TabelPemeriksaan(){
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Tabel Pemeriksaan</h1>
      <div className="card overflow-auto">
        <table className="w-full text-sm">
          <thead className="text-slate-500 text-left">
            <tr>
              <th className="py-2">ID</th>
              <th className="py-2">Nama</th>
              <th className="py-2">Umur</th>
              <th className="py-2">Layanan</th>
              <th className="py-2">Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {sample.map(r => (
              <tr key={r.id} className="border-t">
                <td className="py-2">{r.id}</td>
                <td className="py-2">{r.nama}</td>
                <td className="py-2">{r.umur}</td>
                <td className="py-2">{r.layanan}</td>
                <td className="py-2">{r.tgl}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
