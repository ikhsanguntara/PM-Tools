import * as XLSX from 'xlsx';

export async function parseExcelFile(buffer) {
  // Simulate delay for realism
  await new Promise(r => setTimeout(r, 1000));
  
  try {
    const workbook = XLSX.read(buffer, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    
    // In a real app we would parse the worksheet row by row.
    // For now, let's return a mocked structured response mimicking a successful parse.
    return {
      project: {
        nama_proyek: "Pembangunan Gedung RS",
        lokasi: "Jakarta",
        klien: "Dinas Kesehatan",
        kontraktor: "PT Bangun Jaya"
      },
      workItems: [
        { id: '1', kategori_kode: 'A', kategori_nama: 'Pekerjaan Persiapan', subkategori_nama: '', nama_pekerjaan: 'Pembersihan Lokasi', volume: 1, unit: 'ls', bobot: 0.50, status: 'Belum Mulai' },
        { id: '2', kategori_kode: 'A', kategori_nama: 'Pekerjaan Persiapan', subkategori_nama: '', nama_pekerjaan: 'Pemasangan Bowplank', volume: 200, unit: 'm', bobot: 0.75, status: 'Belum Mulai' },
        { id: '3', kategori_kode: 'B', kategori_nama: 'Pekerjaan Sipil', subkategori_nama: 'Pekerjaan Tanah', nama_pekerjaan: 'Galian Tanah Pondasi', volume: 150, unit: 'm3', bobot: 3.20, status: 'Belum Mulai' },
        { id: '4', kategori_kode: 'B', kategori_nama: 'Pekerjaan Sipil', subkategori_nama: 'Pekerjaan Tanah', nama_pekerjaan: 'Urugan Pasir', volume: 25, unit: 'm3', bobot: 1.10, status: 'Belum Mulai' },
        { id: '5', kategori_kode: 'B', kategori_nama: 'Pekerjaan Sipil', subkategori_nama: 'Pekerjaan Beton', nama_pekerjaan: 'Beton Bertulang Kolom', volume: 45, unit: 'm3', bobot: 45.00, status: 'Belum Mulai' },
        { id: '6', kategori_kode: 'C', kategori_nama: 'Pekerjaan Arsitektur', subkategori_nama: 'Pasangan Dinding', nama_pekerjaan: 'Pasangan Bata Ringan', volume: 300, unit: 'm2', bobot: 49.45, status: 'Belum Mulai' },
      ],
      weeks: Array.from({length: 10}, (_, i) => ({ id: `w${i+1}`, label: `W${i+1}` }))
    };
  } catch (error) {
    console.error("Excel parse error:", error);
    throw error;
  }
}

export function parseCSVFile(text) {
  // Mock CSV parsing
  return null;
}
