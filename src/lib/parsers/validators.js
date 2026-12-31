export function validateImportData(data) {
  const errors = [];
  const warnings = [];
  
  if (!data || !data.workItems) {
    return { isValid: false, errors: [{ message: "Data kosong" }], warnings: [], summary: {} };
  }

  const { workItems } = data;
  let totalBobot = 0;
  const categories = new Set();
  
  workItems.forEach(item => {
    totalBobot += Number(item.bobot || 0);
    if (item.kategori_kode) categories.add(item.kategori_kode);
    
    // Check missing fields
    if (!item.nama_pekerjaan || item.bobot === undefined) {
      warnings.push({ type: 'MISSING_FIELDS', itemId: item.id, message: `Item pekerjaan '${item.nama_pekerjaan || 'Tanpa Nama'}' tidak memiliki bobot.` });
    }
  });

  // 1. Check total bobot = 100.00 (±0.05 tolerance)
  if (Math.abs(totalBobot - 100) > 0.05) {
    errors.push({ type: 'TOTAL_BOBOT', message: `Total bobot tidak sama dengan 100% (Saat ini: ${totalBobot.toFixed(2)}%)` });
  }

  // 2. Check all categories present
  const requiredCats = ['A', 'B', 'C']; // Simplified requirement for mock
  requiredCats.forEach(cat => {
    if (!categories.has(cat)) {
      warnings.push({ type: 'MISSING_CATEGORIES', message: `Kategori ${cat} tidak ditemukan di dokumen.` });
    }
  });

  return { 
    isValid: errors.length === 0, 
    errors, 
    warnings, 
    summary: {
      totalItems: workItems.length,
      totalCategories: categories.size,
      totalBobot
    }
  };
}
