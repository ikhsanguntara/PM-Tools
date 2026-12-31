import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { onDocumentWritten } from 'firebase-functions/v2/firestore';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { getStorage } from 'firebase-admin/storage';
import pdfParse from 'pdf-parse';
import * as XLSX from 'xlsx';

const app = initializeApp();
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

// ============================================================
// 1. SET USER ROLE (Callable) - Admin only
// ============================================================
export const setUserRole = onCall({ region: 'asia-southeast2' }, async (request) => {
  // Verify caller is Admin
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'User harus login terlebih dahulu.');
  }

  const callerToken = request.auth.token;
  if (callerToken.role !== 'Admin') {
    throw new HttpsError('permission-denied', 'Hanya Admin yang bisa mengubah role user.');
  }

  const { uid, role } = request.data;
  const validRoles = ['Admin', 'PM', 'SiteManager', 'Viewer'];

  if (!uid || !role) {
    throw new HttpsError('invalid-argument', 'uid dan role wajib diisi.');
  }
  if (!validRoles.includes(role)) {
    throw new HttpsError('invalid-argument', `Role tidak valid. Pilih dari: ${validRoles.join(', ')}`);
  }

  await auth.setCustomUserClaims(uid, { role });

  // Also update Firestore users collection
  await db.collection('users').doc(uid).set(
    { role, updated_at: FieldValue.serverTimestamp() },
    { merge: true }
  );

  return { success: true, message: `Role ${role} berhasil diset untuk user ${uid}` };
});

// ============================================================
// 2. CALCULATE AGGREGATES (Firestore Trigger)
//    Triggered when a workItem is written (create/update/delete)
// ============================================================
export const calculateAggregates = onDocumentWritten(
  {
    document: 'projects/{projectId}/workItems/{itemId}',
    region: 'asia-southeast2',
  },
  async (event) => {
    const projectId = event.params.projectId;

    try {
      // Fetch all work items for this project
      const itemsSnapshot = await db
        .collection('projects')
        .doc(projectId)
        .collection('workItems')
        .get();

      const items = itemsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Fetch all weeks
      const weeksSnapshot = await db
        .collection('projects')
        .doc(projectId)
        .collection('weeks')
        .orderBy('minggu_ke')
        .get();

      const weeks = weeksSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Calculate category progress
      const categoryProgress = {};
      items.forEach((item) => {
        const kode = item.kategori_kode;
        if (!categoryProgress[kode]) {
          categoryProgress[kode] = {
            nama: item.kategori_nama,
            totalBobot: 0,
            totalAktual: 0,
            itemCount: 0,
          };
        }
        categoryProgress[kode].totalBobot += item.bobot_pekerjaan || 0;
        categoryProgress[kode].itemCount += 1;

        // Calculate actual progress for this item
        const progress = item.progress || {};
        let itemActual = 0;
        Object.values(progress).forEach((weekProgress) => {
          itemActual += weekProgress.persen || 0;
        });
        // Weighted actual = progress% * bobot / 100
        const weightedActual = Math.min(itemActual, 100) * (item.bobot_pekerjaan || 0) / 100;
        categoryProgress[kode].totalAktual += weightedActual;
      });

      // Calculate weekly planned and actual cumulative
      const weeklyPlanned = [];
      const weeklyActual = [];
      let plannedCumulative = 0;
      let actualCumulative = 0;

      weeks.forEach((week) => {
        const weekId = `W${week.minggu_ke}`;
        let weekPlanned = 0;
        let weekActual = 0;

        items.forEach((item) => {
          const schedule = item.schedule || {};
          const progress = item.progress || {};
          weekPlanned += schedule[weekId] || 0;
          const weekProgress = progress[weekId];
          if (weekProgress) {
            weekActual += (weekProgress.persen || 0) * (item.bobot_pekerjaan || 0) / 100;
          }
        });

        plannedCumulative += weekPlanned;
        actualCumulative += weekActual;

        weeklyPlanned.push({
          weekId,
          minggu_ke: week.minggu_ke,
          planned: parseFloat(weekPlanned.toFixed(2)),
          plannedCumulative: parseFloat(plannedCumulative.toFixed(2)),
        });

        weeklyActual.push({
          weekId,
          minggu_ke: week.minggu_ke,
          actual: parseFloat(weekActual.toFixed(2)),
          actualCumulative: parseFloat(actualCumulative.toFixed(2)),
        });
      });

      // Calculate overall progress
      const totalBobot = items.reduce((sum, item) => sum + (item.bobot_pekerjaan || 0), 0);
      const totalActual = Object.values(categoryProgress).reduce(
        (sum, cat) => sum + cat.totalAktual,
        0
      );

      // Save summary
      const summaryData = {
        totalItems: items.length,
        totalBobot: parseFloat(totalBobot.toFixed(2)),
        totalProgress: parseFloat(totalActual.toFixed(2)),
        categoryProgress,
        weeklyPlanned,
        weeklyActual,
        lastCalculated: FieldValue.serverTimestamp(),
      };

      await db
        .collection('projects')
        .doc(projectId)
        .collection('summary')
        .doc('overview')
        .set(summaryData, { merge: true });

      console.log(`Aggregates calculated for project ${projectId}: ${items.length} items, ${totalActual.toFixed(2)}% progress`);
    } catch (error) {
      console.error('Error calculating aggregates:', error);
    }
  }
);

// ============================================================
// 3. PARSE PDF (Callable)
// ============================================================
export const parsePdfFile = onCall(
  { region: 'asia-southeast2', timeoutSeconds: 300, memory: '1GiB' },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'User harus login.');
    }

    const { storagePath } = request.data;
    if (!storagePath) {
      throw new HttpsError('invalid-argument', 'storagePath wajib diisi.');
    }

    try {
      // Download file from Storage
      const bucket = storage.bucket();
      const file = bucket.file(storagePath);
      const [buffer] = await file.download();

      // Parse PDF
      const pdfData = await pdfParse(buffer);
      const text = pdfData.text;
      const pages = text.split(/\f/); // Form feed = page break

      // Parse the text into structured data
      const result = parsePdfText(pages);

      return {
        success: true,
        data: result,
        pageCount: pdfData.numpages,
        textLength: text.length,
      };
    } catch (error) {
      console.error('PDF parsing error:', error);
      throw new HttpsError('internal', `Gagal parsing PDF: ${error.message}`);
    }
  }
);

/**
 * Parse PDF text pages into structured project data
 * @param {string[]} pages - Array of text content per page
 * @returns {{ project: object, categories: Array, workItems: Array, weeks: Array }}
 */
function parsePdfText(pages) {
  const project = {};
  const categories = [];
  const workItems = [];
  const weeks = [];
  const errors = [];

  let currentCategory = null;
  let currentSubCategory = null;
  let itemNo = 0;

  // Header pattern matching
  const headerPatterns = {
    nama_proyek: /(?:PROJEK|PROYEK)\s*:\s*(.+)/i,
    lokasi: /LOKASI\s*:\s*(.+)/i,
    klien: /KLIEN\s*:\s*(.+)/i,
    kontraktor: /KONTRAKTOR\s*:\s*(.+)/i,
  };

  // Category pattern (A., B., C., ... or Roman numerals)
  const categoryPattern = /^([A-Z]|[IVX]+)\.\s+(.+)/;
  const romanNumeralPattern = /^(VIII|IX|X|[IVX]+)\.\s+(.+)/;

  // Week header pattern
  const weekPattern = /W(\d+)/gi;
  const monthPattern = /\b(JANUARI|FEBRUARI|MARET|APRIL|MEI|JUNI|JULI|AGUSTUS|SEPTEMBER|OKTOBER|NOVEMBER|DESEMBER)\b/gi;

  for (const page of pages) {
    const lines = page.split('\n').map((l) => l.trim()).filter(Boolean);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Try to extract project header info
      for (const [key, pattern] of Object.entries(headerPatterns)) {
        const match = line.match(pattern);
        if (match) {
          project[key] = match[1].trim();
        }
      }

      // Detect month headers for weeks
      const monthMatch = line.match(monthPattern);
      if (monthMatch) {
        // Look for week markers in nearby lines
        const weekMatches = line.matchAll(weekPattern);
        for (const wm of weekMatches) {
          const weekNum = parseInt(wm[1]);
          if (!weeks.find((w) => w.minggu_ke === weekNum)) {
            weeks.push({
              minggu_ke: weekNum,
              bulan: monthMatch[0],
            });
          }
        }
      }

      // Detect category (Level 1)
      const catMatch = line.match(categoryPattern) || line.match(romanNumeralPattern);
      if (catMatch && line === line.toUpperCase() && !line.match(/^\d+\./)) {
        currentCategory = {
          kode: catMatch[1],
          nama: catMatch[2].trim(),
        };
        currentSubCategory = null;
        categories.push(currentCategory);
        continue;
      }

      // Detect sub-category (Level 2) - lines without volume/unit/bobot
      if (currentCategory && !hasNumericData(line) && isSubCategoryLine(line)) {
        currentSubCategory = line.trim();
        continue;
      }

      // Detect work item (Level 3) - lines with volume + unit + bobot
      if (currentCategory) {
        const itemData = parseWorkItemLine(line, lines, i);
        if (itemData) {
          itemNo++;
          workItems.push({
            no_item: itemNo,
            kategori_kode: currentCategory.kode,
            kategori_nama: currentCategory.nama,
            subkategori_nama: currentSubCategory || '',
            ...itemData,
          });
        }
      }
    }
  }

  return { project, categories, workItems, weeks, errors };
}

/**
 * Check if a line contains numeric data (volume, unit, bobot)
 */
function hasNumericData(line) {
  const numberPattern = /\d+[,.]?\d*/;
  const unitPattern = /\b(ls|m2|m'|unit|set|titik|bh|point|kg|m1)\b/i;
  return numberPattern.test(line) && unitPattern.test(line);
}

/**
 * Check if a line is likely a sub-category header
 */
function isSubCategoryLine(line) {
  // Sub-categories often contain "Area", "Pekerjaan", numbered sections like "B.1"
  const subCatPatterns = [
    /^\d+\.\s+Pekerjaan/i,
    /Area\b/i,
    /^[A-Z]\.\d+/,
    /^[A-Z]\.[IVX]+/,
  ];
  return subCatPatterns.some((p) => p.test(line));
}

/**
 * Try to parse a line as a work item
 */
function parseWorkItemLine(line, allLines, index) {
  const unitPattern = /\b(ls|m2|m'|m1|unit|set|titik|bh|point|kg)\b/i;
  const unitMatch = line.match(unitPattern);

  if (!unitMatch) return null;

  // Try to extract volume and bobot
  const numbers = line.match(/[\d]+[,.]?[\d]*/g);
  if (!numbers || numbers.length < 2) return null;

  const unit = unitMatch[1];
  const unitIndex = line.indexOf(unit);

  // Text before unit is likely the work name
  let namaPekerjaan = line.substring(0, unitIndex).trim();
  // Remove leading number/no
  namaPekerjaan = namaPekerjaan.replace(/^\d+\s*/, '').trim();

  // Parse numbers - convert Indonesian format
  const parseNum = (str) => parseFloat(str.replace(',', '.'));

  const volume = parseNum(numbers[numbers.length - 2] || '0');
  const bobot = parseNum(numbers[numbers.length - 1] || '0');

  // Collect keterangan from subsequent lines that don't have data
  let keterangan = '';
  for (let j = index + 1; j < allLines.length && j < index + 4; j++) {
    const nextLine = allLines[j];
    if (!hasNumericData(nextLine) && !isSubCategoryLine(nextLine) && nextLine.length > 5) {
      keterangan += (keterangan ? '\n' : '') + nextLine.trim();
    } else {
      break;
    }
  }

  return {
    nama_pekerjaan: namaPekerjaan || 'Unknown',
    keterangan,
    volume,
    unit,
    bobot_pekerjaan: bobot,
    status: 'Belum Mulai',
    schedule: {},
    progress: {},
  };
}

// ============================================================
// 4. PARSE EXCEL (Callable)
// ============================================================
export const parseExcelFile = onCall(
  { region: 'asia-southeast2', timeoutSeconds: 120, memory: '512MiB' },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'User harus login.');
    }

    const { storagePath } = request.data;
    if (!storagePath) {
      throw new HttpsError('invalid-argument', 'storagePath wajib diisi.');
    }

    try {
      const bucket = storage.bucket();
      const file = bucket.file(storagePath);
      const [buffer] = await file.download();

      const workbook = XLSX.read(buffer, { type: 'buffer' });
      const result = parseExcelWorkbook(workbook);

      return { success: true, data: result };
    } catch (error) {
      console.error('Excel parsing error:', error);
      throw new HttpsError('internal', `Gagal parsing Excel: ${error.message}`);
    }
  }
);

/**
 * Parse Excel workbook into structured project data
 */
function parseExcelWorkbook(workbook) {
  const project = {};
  const categories = [];
  const workItems = [];
  const weeks = [];
  const errors = [];

  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

  let currentCategory = null;
  let currentSubCategory = null;
  let itemNo = 0;
  let weekColumns = [];

  // First pass: find header row and week columns
  for (let r = 0; r < Math.min(data.length, 20); r++) {
    const row = data[r];
    if (!row) continue;

    const rowStr = row.join(' ').toUpperCase();

    // Look for project header
    if (rowStr.includes('PROJEK') || rowStr.includes('PROYEK')) {
      const cell = row.find((c) => String(c).match(/(?:PROJEK|PROYEK)\s*:/i));
      if (cell) {
        const match = String(cell).match(/(?:PROJEK|PROYEK)\s*:\s*(.+)/i);
        if (match) project.nama_proyek = match[1].trim();
      }
    }
    if (rowStr.includes('LOKASI')) {
      const cell = row.find((c) => String(c).match(/LOKASI\s*:/i));
      if (cell) {
        const match = String(cell).match(/LOKASI\s*:\s*(.+)/i);
        if (match) project.lokasi = match[1].trim();
      }
    }

    // Detect week columns
    row.forEach((cell, colIdx) => {
      const cellStr = String(cell).trim();
      const weekMatch = cellStr.match(/^W(\d+)$/i);
      if (weekMatch) {
        weekColumns.push({ colIdx, minggu_ke: parseInt(weekMatch[1]) });
        if (!weeks.find((w) => w.minggu_ke === parseInt(weekMatch[1]))) {
          weeks.push({ minggu_ke: parseInt(weekMatch[1]) });
        }
      }
    });
  }

  // Second pass: extract work items
  const categoryPattern = /^([A-Z]|[IVX]+)\.\s+(.+)/;

  for (let r = 0; r < data.length; r++) {
    const row = data[r];
    if (!row || row.length === 0) continue;

    const firstCell = String(row[0] || '').trim();
    const secondCell = String(row[1] || '').trim();

    // Check for category
    const catMatch = (firstCell + ' ' + secondCell).match(categoryPattern);
    if (catMatch && (firstCell + ' ' + secondCell).toUpperCase() === (firstCell + ' ' + secondCell)) {
      currentCategory = { kode: catMatch[1], nama: catMatch[2].trim() };
      currentSubCategory = null;
      categories.push(currentCategory);
      continue;
    }

    // Check for work item (has volume + unit + bobot columns)
    const hasVolume = row.some((cell, idx) => idx >= 2 && idx <= 5 && !isNaN(parseFloat(String(cell).replace(',', '.'))));
    const unitPattern = /^(ls|m2|m'|m1|unit|set|titik|bh|point|kg)$/i;
    const hasUnit = row.some((cell) => unitPattern.test(String(cell).trim()));

    if (currentCategory && hasVolume && hasUnit) {
      itemNo++;
      const namaPekerjaan = secondCell || firstCell;
      const keterangan = String(row[2] || '').trim();

      // Find volume, unit, bobot from typical column positions
      let volume = 0, unit = '', bobot = 0;
      for (let c = 2; c < Math.min(row.length, 8); c++) {
        const cellVal = String(row[c]).trim();
        if (unitPattern.test(cellVal)) {
          unit = cellVal;
        } else {
          const num = parseFloat(cellVal.replace(',', '.'));
          if (!isNaN(num)) {
            if (!volume) volume = num;
            else bobot = num;
          }
        }
      }

      // Extract schedule from week columns
      const schedule = {};
      weekColumns.forEach(({ colIdx, minggu_ke }) => {
        const val = parseFloat(String(row[colIdx] || '0').replace(',', '.'));
        if (val > 0) {
          schedule[`W${minggu_ke}`] = val;
        }
      });

      workItems.push({
        no_item: itemNo,
        kategori_kode: currentCategory.kode,
        kategori_nama: currentCategory.nama,
        subkategori_nama: currentSubCategory || '',
        nama_pekerjaan: namaPekerjaan,
        keterangan,
        volume,
        unit,
        bobot_pekerjaan: bobot,
        status: 'Belum Mulai',
        schedule,
        progress: {},
      });
    } else if (currentCategory && !hasVolume && secondCell && !hasUnit) {
      // Possibly a sub-category
      currentSubCategory = secondCell || firstCell;
    }
  }

  return { project, categories, workItems, weeks, errors };
}
