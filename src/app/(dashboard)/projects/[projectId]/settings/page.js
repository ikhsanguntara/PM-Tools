'use client';

import React, { useState } from 'react';
import { Save, Plus, Trash2, AlertTriangle } from 'lucide-react';

export default function SettingsPage({ params }) {
  const [columns, setColumns] = useState([
    { id: '1', title: 'To Do', color: 'bg-slate-500' },
    { id: '2', title: 'On Progress', color: 'bg-blue-500' },
    { id: '3', title: 'Review', color: 'bg-amber-500' },
    { id: '4', title: 'Done', color: 'bg-green-500' }
  ]);

  const addColumn = () => {
    setColumns([...columns, { id: Date.now().toString(), title: 'New Column', color: 'bg-purple-500' }]);
  };

  const removeColumn = (id) => {
    setColumns(columns.filter(c => c.id !== id));
  };

  const updateColumn = (id, field, value) => {
    setColumns(columns.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl pb-10">
      <div>
        <h1 className="text-2xl font-bold text-white">Pengaturan Proyek</h1>
        <p className="text-slate-400 text-sm mt-1">Konfigurasi detail proyek dan preferensi tampilan.</p>
      </div>

      {/* Basic Info */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-700 bg-slate-800">
          <h3 className="font-semibold text-white">Informasi Dasar</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm text-slate-400 font-medium">Nama Proyek</label>
            <input type="text" defaultValue="Pembangunan RS Sehat Selalu" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-blue-500 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400 font-medium">Lokasi</label>
            <input type="text" defaultValue="Jakarta Selatan" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-blue-500 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400 font-medium">Klien</label>
            <input type="text" defaultValue="PT Medika Nusantara" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-blue-500 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400 font-medium">Kontraktor Utama</label>
            <input type="text" defaultValue="PT Bangun Persada" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-1 focus:ring-blue-500 outline-none" />
          </div>
          
          <div className="md:col-span-2 flex justify-end mt-2">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
              <Save size={18} />
              Simpan Informasi
            </button>
          </div>
        </div>
      </div>

      {/* Kanban Board Settings */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center">
          <h3 className="font-semibold text-white">Kolom Kanban Board</h3>
          <button onClick={addColumn} className="flex items-center gap-1.5 text-sm px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
            <Plus size={16} /> Tambah Kolom
          </button>
        </div>
        <div className="p-6 space-y-4">
          {columns.map((col, idx) => (
            <div key={col.id} className="flex items-center gap-4 bg-slate-900 p-3 rounded-lg border border-slate-800">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-8 h-8 flex items-center justify-center font-bold text-slate-500 bg-slate-800 rounded">
                  {idx + 1}
                </div>
                <input 
                  type="text" 
                  value={col.title} 
                  onChange={(e) => updateColumn(col.id, 'title', e.target.value)}
                  className="bg-transparent border-none focus:ring-0 text-white font-medium w-full outline-none"
                />
              </div>
              <div className="flex items-center gap-3">
                <select 
                  value={col.color}
                  onChange={(e) => updateColumn(col.id, 'color', e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-1.5 outline-none"
                >
                  <option value="bg-slate-500">Abu-abu</option>
                  <option value="bg-blue-500">Biru</option>
                  <option value="bg-amber-500">Kuning</option>
                  <option value="bg-green-500">Hijau</option>
                  <option value="bg-purple-500">Ungu</option>
                  <option value="bg-rose-500">Merah</option>
                </select>
                <button 
                  onClick={() => removeColumn(col.id)}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          
          <div className="flex justify-end mt-4 pt-4 border-t border-slate-700/50">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
              <Save size={18} />
              Simpan Konfigurasi Kanban
            </button>
          </div>
        </div>
      </div>

      {/* System JSON Settings */}
      <div className="bg-[#1e293b] border border-slate-700 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-white">Konfigurasi Pengaturan Sistem (JSON Settings)</h3>
            <p className="text-xs text-slate-400 mt-0.5">Pengaturan global tim, status, kategori, tipe proyek, & feedback.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-accent-orange hover:bg-orange-600 text-white font-medium text-sm rounded-lg transition-colors">
            <Save size={16} /> Simpan JSON
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Tim / Anggota (People)</label>
              <div className="flex flex-wrap gap-2 p-3 bg-slate-900 border border-slate-700 rounded-lg">
                {["Tazkia", "Leo", "Fidzri", "Fajri", "Zulfa", "Panca", "Dea", "Trisno", "Hasan"].map((person, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-blue-300 text-xs rounded-full font-medium">
                    {person}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Kategori Proyek (Project Categories)</label>
              <div className="flex flex-wrap gap-2 p-3 bg-slate-900 border border-slate-700 rounded-lg">
                {["Retail", "Residential", "Clinic", "Sport", "Restaurant"].map((cat, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-emerald-300 text-xs rounded-full font-medium">
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Task Statuses</label>
              <div className="flex flex-wrap gap-2 p-3 bg-slate-900 border border-slate-700 rounded-lg">
                {["To Do", "In Progress", "Hold", "To Review", "Started", "Overdue", "Canceled", "Completed"].map((st, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-purple-300 text-xs rounded-full font-medium">
                    {st}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Kanban Categories</label>
              <div className="flex flex-wrap gap-2 p-3 bg-slate-900 border border-slate-700 rounded-lg">
                {["Backlog", "To-Do", "In Progress", "Review", "Done"].map((kc, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-amber-300 text-xs rounded-full font-medium">
                    {kc}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Prioritas (Priorities)</label>
              <div className="flex flex-wrap gap-2 p-3 bg-slate-900 border border-slate-700 rounded-lg">
                {["Very High", "High", "Medium", "Low", "Very Low"].map((p, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-red-300 text-xs rounded-full font-medium">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Ukuran / Tipe Proyek (Project Types)</label>
              <div className="flex flex-wrap gap-2 p-3 bg-slate-900 border border-slate-700 rounded-lg">
                {["<100 sqm", "100-200 sqm", ">200 sqm"].map((pt, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-cyan-300 text-xs rounded-full font-medium">
                    {pt}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-950/20 border border-red-900/50 rounded-xl overflow-hidden mt-4">
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-red-500/10 text-red-500 rounded-lg shrink-0">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-red-400 text-lg">Danger Zone</h3>
              <p className="text-slate-400 text-sm mt-1 max-w-md">
                Menghapus proyek akan menghilangkan semua data jadwal, kanban, dan riwayat progress secara permanen. Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
          </div>
          <button className="px-5 py-2.5 bg-red-500/10 hover:bg-red-500 hover:text-white border border-red-500 text-red-500 font-medium rounded-lg transition-colors whitespace-nowrap">
            Hapus Proyek
          </button>
        </div>
      </div>
    </div>
  );
}
