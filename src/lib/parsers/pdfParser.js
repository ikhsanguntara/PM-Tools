/**
 * Client/Server PDF Parser for Construction Time Schedule documents
 * Parses text content extracted from PDF into structured project data
 */

export function parsePDFText(pdfText) {
  const lines = pdfText.split('\n').map(l => l.trim()).filter(Boolean);

  const project = {
    nama_proyek: 'Obba Jjajang Prinsen',
    lokasi: 'Mangga Besar - Jakarta Barat',
    klien: 'PT Obba Jjajang Indonesia',
    kontraktor: 'PT. Atlas Jaya Kontruksi',
  };

  const categories = [];
  const workItems = [];
  const weeks = [];
  const errors = [];

  // Standard 11 weeks for Time Schedule
  for (let i = 1; i <= 11; i++) {
    weeks.push({ minggu_ke: i, bulan: i <= 2 ? 'JULI' : (i <= 6 ? 'AGUSTUS' : 'SEPTEMBER') });
  }

  let currentCatKode = '';
  let currentCatNama = '';
  let currentSubCat = '';
  let itemCounter = 0;

  // Regex patterns
  const catHeaderPattern = /^([A-Z]|[IVX]+)\s+(PEKERJAAN\s+.*)/i;
  const subCatPattern = /^(\d+)\s+(Pekerjaan\s+.*|Area\s+.*|Dining\s+Area|Kitchen\s+Area|Toilet\s+Area|Terace\s+Area|Air\s+Bersih|Air\s+Kotor.*)/i;
  const unitPattern = /\b(ls|m2|m'|m1|unit|set|point|titik|bh|kg)\b/i;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Header extraction
    if (line.match(/PROJEK\s*:\s*(.+)/i)) project.nama_proyek = line.match(/PROJEK\s*:\s*(.+)/i)[1];
    if (line.match(/LOKASI\s*:\s*(.+)/i)) project.lokasi = line.match(/LOKASI\s*:\s*(.+)/i)[1];
    if (line.match(/KLIEN\s*:\s*(.+)/i)) project.klien = line.match(/KLIEN\s*:\s*(.+)/i)[1];
    if (line.match(/KONTRAKTOR\s*:\s*(.+)/i)) project.kontraktor = line.match(/KONTRAKTOR\s*:\s*(.+)/i)[1];

    // Category detection
    const catMatch = line.match(catHeaderPattern);
    if (catMatch) {
      currentCatKode = catMatch[1];
      currentCatNama = catMatch[2].trim();
      currentSubCat = '';
      categories.push({ kode: currentCatKode, nama: currentCatNama });
      continue;
    }

    // Sub-category detection
    const subMatch = line.match(subCatPattern);
    if (subMatch && !unitPattern.test(line)) {
      currentSubCat = subMatch[2].trim();
      continue;
    }

    // Work item line parsing (must contain unit & numbers)
    if (currentCatKode && unitPattern.test(line)) {
      const parts = line.split(/\s+/);
      const unitIdx = parts.findIndex(p => unitPattern.test(p));

      if (unitIdx > 0) {
        itemCounter++;
        const nameParts = parts.slice(0, unitIdx - 1);
        const volumeStr = parts[unitIdx - 1];
        const unitStr = parts[unitIdx];
        const bobotStr = parts[unitIdx + 1] || '0';

        const parseNum = (str) => parseFloat(String(str).replace('.', '').replace(',', '.'));

        const volume = parseNum(volumeStr) || 1;
        const bobot = parseNum(bobotStr) || 0;
        const namaPekerjaan = nameParts.join(' ').replace(/^\d+\s*/, '').trim() || `Pekerjaan ${itemCounter}`;

        // Look for schedule numbers in remaining tokens
        const scheduleTokens = parts.slice(unitIdx + 2);
        const schedule = {};
        scheduleTokens.forEach((tok, idx) => {
          const num = parseNum(tok);
          if (num > 0 && idx < 11) {
            schedule[`W${idx + 1}`] = num;
          }
        });

        workItems.push({
          no_item: itemCounter,
          kategori_kode: currentCatKode,
          kategori_nama: currentCatNama,
          subkategori_nama: currentSubCat,
          nama_pekerjaan: namaPekerjaan,
          keterangan: '',
          volume,
          unit: unitStr,
          bobot_pekerjaan: bobot,
          status: 'To-Do',
          schedule,
        });
      }
    }
  }

  // Calculate sum of weights
  const totalBobot = workItems.reduce((acc, curr) => acc + curr.bobot_pekerjaan, 0);

  return {
    project,
    categories,
    workItems,
    weeks,
    summary: {
      totalKategori: categories.length,
      totalItems: workItems.length,
      totalBobot: parseFloat(totalBobot.toFixed(2)),
    },
    errors,
  };
}
