import * as XLSX from 'xlsx';

export function exportScheduleToExcel(workItems, weeks, projectInfo) {
  // Basic mock export implementation using XLSX
  const wsData = [
    ["TIME SCHEDULE PROYEK"],
    [""],
    ["Proyek", projectInfo?.nama || ""],
    ["Lokasi", projectInfo?.lokasi || ""],
    [""],
    ["No", "Jenis Pekerjaan", "Volume", "Satuan", "Bobot (%)", ...weeks.map(w => w.label)]
  ];

  workItems.forEach((item, idx) => {
    const row = [
      idx + 1,
      item.nama_pekerjaan,
      item.volume,
      item.unit,
      item.bobot,
      ...weeks.map(w => item.weeklySchedule?.[w.id]?.planned || 0)
    ];
    wsData.push(row);
  });

  const ws = XLSX.utils.aoa_to_sheet(wsData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Schedule");
  
  // Return the workbook or trigger download
  // Note: in a real client environment, you'd use XLSX.writeFile(wb, "Schedule.xlsx");
  return wb;
}
