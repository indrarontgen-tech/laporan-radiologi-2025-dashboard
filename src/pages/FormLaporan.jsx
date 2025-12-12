import React, { useState } from 'react'

export default function FormLaporan(){
  const [form, setForm] = useState({
    nama: '', umur: '', pelayanan: 'Rontgen', keterangan: ''
  })

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value})
  const handleSubmit = (e) => { e.preventDefault(); alert('Data tersimpan (demo)\n' + JSON.stringify(form)) }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Form Laporan Pemeriksaan</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
        <div>
          <label className="block text-sm font-medium">Nama Pasien</label>
          <input name="nama" value={form.nama} onChange={handleChange} className="w-full mt-1 px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium">Umur</label>
          <input name="umur" value={form.umur} onChange={handleChange} type="number" className="w-32 mt-1 px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium">Pelayanan</label>
          <select name="pelayanan" value={form.pelayanan} onChange={handleChange} className="w-48 mt-1 px-3 py-2 border rounded-lg">
            <option>Rontgen</option>
            <option>USG</option>
            <option>CT Scan</option>
            <option>MRI</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Keterangan</label>
          <textarea name="keterangan" value={form.keterangan} onChange={handleChange} className="w-full mt-1 px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg">Simpan</button>
        </div>
      </form>
    </div>
  )
}
