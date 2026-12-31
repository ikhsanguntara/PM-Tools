'use client';

import React from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info } from 'lucide-react';

export default function ValidationReport({ validationResults, onConfirm, onForceConfirm }) {
  if (!validationResults) return null;

  const { isValid, errors = [], warnings = [], summary = {} } = validationResults;

  const isTotalBobotValid = Math.abs((summary.totalBobot || 0) - 100) < 0.05;
  const isCategoriesValid = !errors.some(e => e.type === 'MISSING_CATEGORIES');
  const isItemsValid = !errors.some(e => e.type === 'MISSING_FIELDS');
  const isDistributionValid = !warnings.some(w => w.type === 'WEEKLY_MISMATCH');

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-1">Total Kategori</div>
          <div className="text-2xl font-bold text-white">{summary.totalCategories || 0}</div>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-1">Total Item</div>
          <div className="text-2xl font-bold text-white">{summary.totalItems || 0}</div>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <div className="text-slate-400 text-sm mb-1">Total Bobot</div>
          <div className={`text-2xl font-bold ${isTotalBobotValid ? 'text-green-400' : 'text-red-400'}`}>
            {(summary.totalBobot || 0).toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-700 bg-slate-800">
          <h3 className="font-semibold text-white">Hasil Validasi</h3>
        </div>
        <div className="p-4 space-y-4">
          <div className="flex items-center gap-3">
            {isTotalBobotValid ? <CheckCircle2 className="text-green-500" size={20} /> : <XCircle className="text-red-500" size={20} />}
            <span className="text-slate-300">Total bobot = 100.00%</span>
          </div>
          <div className="flex items-center gap-3">
            {isCategoriesValid ? <CheckCircle2 className="text-green-500" size={20} /> : <XCircle className="text-red-500" size={20} />}
            <span className="text-slate-300">Struktur kategori lengkap</span>
          </div>
          <div className="flex items-center gap-3">
            {isItemsValid ? <CheckCircle2 className="text-green-500" size={20} /> : <AlertTriangle className="text-amber-500" size={20} />}
            <span className="text-slate-300">Kelengkapan field item (Volume, Unit, Bobot)</span>
          </div>
          <div className="flex items-center gap-3">
            {isDistributionValid ? <CheckCircle2 className="text-green-500" size={20} /> : <AlertTriangle className="text-amber-500" size={20} />}
            <span className="text-slate-300">Distribusi nilai mingguan sesuai dengan bobot</span>
          </div>
        </div>
      </div>

      {(errors.length > 0 || warnings.length > 0) && (
        <div className="flex flex-col gap-2">
          {errors.map((err, i) => (
            <div key={`err-${i}`} className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-3">
              <XCircle className="text-red-400 mt-0.5 shrink-0" size={16} />
              <div className="text-sm text-red-200">{err.message}</div>
            </div>
          ))}
          
          {warnings.map((warn, i) => (
            <div key={`warn-${i}`} className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg flex items-start gap-3">
              <AlertTriangle className="text-amber-400 mt-0.5 shrink-0" size={16} />
              <div className="text-sm text-amber-200">{warn.message}</div>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-4 mt-4">
        <button 
          onClick={onConfirm}
          disabled={!isValid && errors.length > 0}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors flex-1 sm:flex-none"
        >
          Konfirmasi & Simpan
        </button>
        
        {(!isValid && errors.length === 0 && warnings.length > 0) && (
          <button 
            onClick={onForceConfirm}
            className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg transition-colors flex-1 sm:flex-none"
          >
            Simpan Meski Ada Peringatan
          </button>
        )}
      </div>
    </div>
  );
}
