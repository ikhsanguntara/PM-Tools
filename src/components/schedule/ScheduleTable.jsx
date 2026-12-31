'use client';

import React, { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown, CheckCircle2, Circle, Clock } from 'lucide-react';

const formatIdNum = (num) => {
  return Number(num || 0).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export default function ScheduleTable({ workItems = [], onUpdateItem }) {
  const [expandedCats, setExpandedCats] = useState({});
  const [expandedSubs, setExpandedSubs] = useState({});
  const [editingCell, setEditingCell] = useState(null);
  
  // Group logic
  const groupedData = useMemo(() => {
    const grouped = {};
    let totalBobot = 0;
    
    workItems.forEach(item => {
      const itemBobot = Number(item.bobot !== undefined ? item.bobot : (item.bobot_pekerjaan || 0));
      totalBobot += itemBobot;
      
      if (!grouped[item.kategori_kode]) {
        grouped[item.kategori_kode] = { 
          kode: item.kategori_kode,
          nama: item.kategori_nama, 
          bobot: 0,
          subs: {} 
        };
      }
      
      grouped[item.kategori_kode].bobot += itemBobot;
      
      const subKey = item.subkategori_nama || '_default';
      if (!grouped[item.kategori_kode].subs[subKey]) {
        grouped[item.kategori_kode].subs[subKey] = {
          nama: item.subkategori_nama,
          bobot: 0,
          items: []
        };
      }
      
      grouped[item.kategori_kode].subs[subKey].bobot += itemBobot;
      grouped[item.kategori_kode].subs[subKey].items.push({
        ...item,
        bobot: itemBobot
      });
    });
    
    // Convert to sorted array
    const result = Object.values(grouped).sort((a, b) => {
      // Sort by roman numeral or letter... simplistic sort
      return a.kode.localeCompare(b.kode);
    });
    
    return { data: result, totalBobot };
  }, [workItems]);

  const toggleCat = (kode) => {
    setExpandedCats(prev => ({ ...prev, [kode]: !prev[kode] }));
  };

  const toggleSub = (catKode, subName) => {
    const key = `${catKode}-${subName}`;
    setExpandedSubs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderStatus = (status) => {
    switch(status) {
      case 'Selesai':
      case 'Done':
        return <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20"><CheckCircle2 size={12} /> Selesai</span>;
      case 'On Progress':
        return <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20"><Clock size={12} /> On Progress</span>;
      case 'Review':
        return <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20"><Clock size={12} /> Review</span>;
      default:
        return <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium bg-slate-500/10 text-slate-400 border border-slate-500/20"><Circle size={12} /> Belum Mulai</span>;
    }
  };

  return (
    <div className="w-full bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden flex flex-col">
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="text-xs uppercase bg-slate-800 text-slate-400 border-b border-slate-700 sticky top-0 z-10">
            <tr>
              <th scope="col" className="px-4 py-3 w-16">No</th>
              <th scope="col" className="px-4 py-3 min-w-[250px]">Jenis Pekerjaan</th>
              <th scope="col" className="px-4 py-3 min-w-[150px]">Keterangan</th>
              <th scope="col" className="px-4 py-3 text-right">Volume</th>
              <th scope="col" className="px-4 py-3">Unit</th>
              <th scope="col" className="px-4 py-3 text-right">Bobot (%)</th>
              <th scope="col" className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {groupedData.data.map((cat, catIdx) => (
              <React.Fragment key={`cat-${cat.kode}`}>
                {/* Category Row Level 1 */}
                <tr 
                  className="bg-slate-800/80 hover:bg-slate-700/80 border-b border-slate-700 cursor-pointer transition-colors"
                  onClick={() => toggleCat(cat.kode)}
                >
                  <td className="px-4 py-2.5 font-bold text-white">
                    {cat.kode}
                  </td>
                  <td className="px-4 py-2.5 font-bold text-white flex items-center gap-2">
                    {expandedCats[cat.kode] ? <ChevronDown size={16} className="text-blue-400" /> : <ChevronRight size={16} className="text-slate-500" />}
                    {cat.nama}
                  </td>
                  <td className="px-4 py-2.5"></td>
                  <td className="px-4 py-2.5"></td>
                  <td className="px-4 py-2.5"></td>
                  <td className="px-4 py-2.5 text-right font-bold text-white">{formatIdNum(cat.bobot)}</td>
                  <td className="px-4 py-2.5"></td>
                </tr>

                {/* Subcategory & Items */}
                {expandedCats[cat.kode] && Object.entries(cat.subs).map(([subKey, sub], subIdx) => {
                  const isDefaultSub = subKey === '_default';
                  const showSubRow = !isDefaultSub;
                  const isSubExpanded = expandedSubs[`${cat.kode}-${subKey}`] !== false; // Default expanded if not set
                  
                  return (
                    <React.Fragment key={`sub-${cat.kode}-${subKey}`}>
                      {/* Sub-category Row Level 2 (only if real subcategory) */}
                      {showSubRow && (
                        <tr 
                          className="bg-slate-800/40 hover:bg-slate-700/60 border-b border-slate-700/50 cursor-pointer"
                          onClick={() => toggleSub(cat.kode, subKey)}
                        >
                          <td className="px-4 py-2 text-slate-400 text-right">{romanize(subIdx + 1)}.</td>
                          <td className="px-4 py-2 pl-10 font-semibold text-blue-100 flex items-center gap-2">
                            {isSubExpanded ? <ChevronDown size={14} className="text-blue-400" /> : <ChevronRight size={14} className="text-slate-500" />}
                            {sub.nama}
                          </td>
                          <td className="px-4 py-2"></td>
                          <td className="px-4 py-2"></td>
                          <td className="px-4 py-2"></td>
                          <td className="px-4 py-2 text-right font-semibold text-blue-100">{formatIdNum(sub.bobot)}</td>
                          <td className="px-4 py-2"></td>
                        </tr>
                      )}

                      {/* Items Row Level 3 */}
                      {(isSubExpanded || isDefaultSub) && sub.items.map((item, itemIdx) => (
                        <tr key={`item-${item.id || itemIdx}`} className="bg-transparent hover:bg-slate-700/30 border-b border-slate-800/50 group">
                          <td className="px-4 py-2 text-slate-500 text-right">{itemIdx + 1}.</td>
                          <td className={`px-4 py-2 ${showSubRow ? 'pl-16' : 'pl-10'} text-slate-300`}>
                            {item.nama_pekerjaan}
                          </td>
                          <td className="px-4 py-2 text-slate-400 text-xs">
                            {item.keterangan || '-'}
                          </td>
                          <td className="px-4 py-2 text-right text-slate-300">
                            {formatIdNum(item.volume)}
                          </td>
                          <td className="px-4 py-2 text-slate-400">
                            {item.unit || '-'}
                          </td>
                          <td className="px-4 py-2 text-right text-white">
                            {formatIdNum(item.bobot)}
                          </td>
                          <td className="px-4 py-2 text-center">
                            {renderStatus(item.status)}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  );
                })}
              </React.Fragment>
            ))}
          </tbody>
          <tfoot className="bg-slate-900 border-t-2 border-slate-700 font-bold text-white sticky bottom-0">
            <tr>
              <td colSpan={5} className="px-4 py-3 text-right">TOTAL BOBOT PEKERJAAN</td>
              <td className="px-4 py-3 text-right text-blue-400">{formatIdNum(groupedData.totalBobot)}%</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

// Helper for roman numerals
function romanize(num) {
  if (isNaN(num)) return NaN;
  var digits = String(+num).split(""),
      key = ["","C","CC","CCC","CD","D","DC","DCC","DCCC","CM",
             "","X","XX","XXX","XL","L","LX","LXX","LXXX","XC",
             "","I","II","III","IV","V","VI","VII","VIII","IX"],
      roman = "",
      i = 3;
  while (i--)
      roman = (key[+digits.pop() + (i * 10)] || "") + roman;
  return Array(+digits.join("") + 1).join("M") + roman;
}
