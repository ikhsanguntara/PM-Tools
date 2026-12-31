export const seedProject = {
  nama_proyek: 'Obba Jjajang Prinsen',
  lokasi: 'Mangga Besar - Jakarta Barat',
  klien: 'PT Obba Jjajang Indonesia',
  kontraktor: 'PT. Atlas Jaya Konstruksi',
  tanggal_mulai: '2026-07-20',
  tanggal_selesai: '2026-09-27',
  status: 'active',
  created_at: new Date().toISOString(),
};

export const seedWeeks = [
  { bulan: 'JULI', minggu_ke: 1, tanggal_mulai: '2026-07-20', tanggal_selesai: '2026-07-26' },
  { bulan: 'JULI', minggu_ke: 2, tanggal_mulai: '2026-07-27', tanggal_selesai: '2026-08-02' },
  { bulan: 'AGUSTUS', minggu_ke: 3, tanggal_mulai: '2026-08-03', tanggal_selesai: '2026-08-09' },
  { bulan: 'AGUSTUS', minggu_ke: 4, tanggal_mulai: '2026-08-10', tanggal_selesai: '2026-08-16' },
  { bulan: 'AGUSTUS', minggu_ke: 5, tanggal_mulai: '2026-08-17', tanggal_selesai: '2026-08-23' },
  { bulan: 'AGUSTUS', minggu_ke: 6, tanggal_mulai: '2026-08-24', tanggal_selesai: '2026-08-30' },
  { bulan: 'SEPTEMBER', minggu_ke: 7, tanggal_mulai: '2026-08-31', tanggal_selesai: '2026-09-06' },
  { bulan: 'SEPTEMBER', minggu_ke: 8, tanggal_mulai: '2026-09-07', tanggal_selesai: '2026-09-13' },
  { bulan: 'SEPTEMBER', minggu_ke: 9, tanggal_mulai: '2026-09-14', tanggal_selesai: '2026-09-20' },
  { bulan: 'SEPTEMBER', minggu_ke: 10, tanggal_mulai: '2026-09-21', tanggal_selesai: '2026-09-27' },
  { bulan: 'SEPTEMBER', minggu_ke: 11, tanggal_mulai: '2026-09-28', tanggal_selesai: '2026-10-04' }
];

export const seedKanbanColumns = [
  { nama: 'Backlog', urutan: 1 },
  { nama: 'To-Do', urutan: 2 },
  { nama: 'In Progress', urutan: 3 },
  { nama: 'Review', urutan: 4 },
  { nama: 'Done', urutan: 5 }
];

const rawItems = [
  // ==========================================
  // A. PEKERJAAN PERSIAPAN
  // ==========================================
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Air & Listrik Kerja', keterangan: 'SBO', volume: 1, unit: 'ls', bobot_pekerjaan: 0.00, schedule: {} },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Mobilisasi & Demobilisasi', keterangan: '- Material, alat bantu', volume: 1, unit: 'ls', bobot_pekerjaan: 0.43, schedule: { W1: 0.22, W11: 0.22 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Transportasi/tempat tinggal pekerja selama proyek', keterangan: '', volume: 1, unit: 'ls', bobot_pekerjaan: 0.13, schedule: { W1: 0.13 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Keamanan proyek', keterangan: '- Keamanan area sekitar, kuli angkut dll.', volume: 1, unit: 'ls', bobot_pekerjaan: 0.19, schedule: { W1: 0.02, W2: 0.02, W3: 0.02, W4: 0.02, W5: 0.02, W6: 0.02, W7: 0.02, W8: 0.02, W9: 0.02, W10: 0.02, W11: 0.02 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Pembuangan sampah', keterangan: '- Pembuangan sisa sampah renovasi', volume: 1, unit: 'ls', bobot_pekerjaan: 0.45, schedule: { W1: 0.09, W2: 0.09, W6: 0.09, W9: 0.09, W11: 0.09 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Storage Tools & Material', keterangan: '- Gudang Penyimpanan Alat Kerja Sementara', volume: 1, unit: 'ls', bobot_pekerjaan: 0.00, schedule: {} },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Staple Bahan / Sample Bahan', keterangan: '', volume: 1, unit: 'ls', bobot_pekerjaan: 0.22, schedule: { W1: 0.11, W2: 0.11 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Izin kerja', keterangan: 'SBO', volume: 1, unit: 'ls', bobot_pekerjaan: 0.00, schedule: {} },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Alat bantu kerja', keterangan: '- Scafolding, tangga, bor', volume: 1, unit: 'ls', bobot_pekerjaan: 0.40, schedule: { W1: 0.40 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Deep cleaning', keterangan: '- End of project', volume: 236, unit: 'm2', bobot_pekerjaan: 0.70, schedule: { W11: 0.70 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Fit-out Charge luas area 236 m2 Provisional', keterangan: '- Fit out Charge Area Lt,1', volume: 1, unit: 'ls', bobot_pekerjaan: 0.00, schedule: {} },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'K3 Asuransi dan Jaminan dan tenaga kerja', keterangan: '- Jaminan & Perlengkapan K3 (Kesehatan dan Keselamatan Kerja)', volume: 1, unit: 'ls', bobot_pekerjaan: 0.00, schedule: {} },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Hoarding Tinggi 4 m Menggunakan Spandek', keterangan: '- Pagar Proteksi Proyek Sementara', volume: 1, unit: 'ls', bobot_pekerjaan: 0.00, schedule: {} },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Site management & Akomodasi', keterangan: '', volume: 1, unit: 'ls', bobot_pekerjaan: 1.88, schedule: { W1: 0.17, W2: 0.17, W3: 0.17, W4: 0.17, W5: 0.17, W6: 0.17, W7: 0.17, W8: 0.17, W9: 0.17, W10: 0.17, W11: 0.17 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'As Built Drawing', keterangan: '', volume: 1, unit: 'ls', bobot_pekerjaan: 0.27, schedule: { W10: 0.27 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Testcom Pekerjaan MEP', keterangan: '', volume: 1, unit: 'ls', bobot_pekerjaan: 0.16, schedule: { W10: 0.16 } },
  { kategori_kode: 'A', kategori_nama: 'PEKERJAAN PERSIAPAN', subkategori_nama: '', nama_pekerjaan: 'Pengurusan & Administrasi Tambah daya listrik', keterangan: 'SBO', volume: 1, unit: 'ls', bobot_pekerjaan: 0.00, schedule: {} },

  // ==========================================
  // B. PEKERJAAN SIPIL & INTERIOR
  // ==========================================
  // B.1 Pekerjaan Pasangan Dinding
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Pasangan Dinding', nama_pekerjaan: 'Pas. tembok bata ringan. Adk. 1:4 - Dining Area', keterangan: '- Cellcone t : 10 cm', volume: 44.28, unit: 'm2', bobot_pekerjaan: 0.48, schedule: { W1: 0.05, W2: 0.43 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Pasangan Dinding', nama_pekerjaan: 'Finishing Openingan Pintu/jendela', keterangan: '- PC', volume: 36.9, unit: 'm\'', bobot_pekerjaan: 0.15, schedule: { W3: 0.15 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Pasangan Dinding', nama_pekerjaan: 'Kolom Praktis & lintel 110x110 mm + Cor', keterangan: '- PC', volume: 22.4, unit: 'm\'', bobot_pekerjaan: 0.16, schedule: { W2: 0.16 } },

  // B.2 Pekerjaan Finishing Lantai
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Kupas Keramik Eksisting Teracce - Dining Area dan teras (CE1)', keterangan: '', volume: 17.38, unit: 'm2', bobot_pekerjaan: 0.05, schedule: { W1: 0.04, W2: 0.02 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Screed Leveling lantai t= 50 mm', keterangan: '- Screed Max t:50 mm', volume: 152.41, unit: 'm2', bobot_pekerjaan: 0.78, schedule: { W3: 0.47, W4: 0.31 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Finishing lantai HT 600x600 code CE1', keterangan: '- Vastone D0083 Notte Nero Ex. Niro Granite', volume: 152.41, unit: 'm2', bobot_pekerjaan: 4.03, schedule: { W5: 1.21, W6: 2.82 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Screed Leveling lantai t= 50 mm - Dining Area (CE5)', keterangan: '- Screed Max t:50 mm', volume: 33.59, unit: 'm2', bobot_pekerjaan: 0.17, schedule: { W3: 0.10, W4: 0.07 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Finishing lantai HT 1200x200 susun bata code CE5', keterangan: '- Homogeneus Tile Wood Texture Ex. Roman', volume: 33.59, unit: 'm2', bobot_pekerjaan: 0.88, schedule: { W4: 0.26, W5: 0.61 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Screed Leveling lantai t= 50 mm - Kitchen Area (CE5&C2)', keterangan: '- Screed Max t:50 mm', volume: 14.26, unit: 'm2', bobot_pekerjaan: 0.07, schedule: { W6: 0.07 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Finishing lantai HT 1200x200 susun bata code CE5 - Kitchen', keterangan: '- Homogeneus Tile Wood Texture Ex. Roman', volume: 14.26, unit: 'm2', bobot_pekerjaan: 0.37, schedule: { W7: 0.37 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Raise Floor + 20 cm - Kitchen Area (CE3)', keterangan: '- Pasir+Semen Include perataan', volume: 4.95, unit: 'm2', bobot_pekerjaan: 0.07, schedule: { W6: 0.07 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Screed Leveling lantai t= 50 mm - Kitchen (CE3)', keterangan: '- Screed Max t:50 mm', volume: 35.54, unit: 'm2', bobot_pekerjaan: 0.18, schedule: { W7: 0.18 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Finishing lantai 300x300 code CE3', keterangan: '- Osaka Charchoal G337203 Ex. Roman', volume: 35.54, unit: 'm2', bobot_pekerjaan: 0.78, schedule: { W7: 0.31, W8: 0.47 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Screed Leveling lantai t= 50 mm - R.Panel Area (CE3)', keterangan: '- Screed Max t:50 mm', volume: 3.39, unit: 'm2', bobot_pekerjaan: 0.02, schedule: { W7: 0.02 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Finishing lantai 300x300 code CE3 - R.Panel', keterangan: '- Osaka Charchoal G337203 Ex. Roman', volume: 3.39, unit: 'm2', bobot_pekerjaan: 0.07, schedule: { W7: 0.03, W8: 0.04 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Screed Leveling lantai t= 50 mm - Toilet Area (CE4&C3)', keterangan: '- Screed Max t:50 mm', volume: 6.53, unit: 'm2', bobot_pekerjaan: 0.03, schedule: { W8: 0.03 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Finishing lantai Keramik 100x100 code CE4', keterangan: '- Singress Tile Big Square Junggle Mist Ex. Singress/Setara', volume: 6.53, unit: 'm2', bobot_pekerjaan: 0.41, schedule: { W8: 0.16, W9: 0.25 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Lantai', nama_pekerjaan: 'Gutter - Kitchen Area', keterangan: '- Gutter lantai stainless 25 cm', volume: 6, unit: 'm\'', bobot_pekerjaan: 0.60, schedule: { W10: 0.60 } },

  // B.3 Pekerjaan Finishing Dinding & Wallpanel
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Plesteran dinding t= 15 mm, adk. 1:3 - Dining Area', keterangan: '- PC : PP ( 1:3)', volume: 88.56, unit: 'm2', bobot_pekerjaan: 0.40, schedule: { W1: 0.04, W2: 0.36 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Acian dinding tembok Semen PC', keterangan: '- PC', volume: 88.56, unit: 'm2', bobot_pekerjaan: 0.15, schedule: { W3: 0.07, W4: 0.07 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing Wallpanel WP1 H : 2750 mm', keterangan: '- Plywood 12 mm + Hmr 3 mm\n- Fin HPL Woodgrain ex Taco TH 852J', volume: 22.2475, unit: 'm2', bobot_pekerjaan: 2.22, schedule: { W8: 0.55, W9: 0.55, W10: 0.55, W11: 0.55 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing Wallpanel WP1 H : 1200 mm', keterangan: '- Plywood 12 mm + Hmr 3 mm\n- Fin HPL Woodgrain ex Taco TH 852J', volume: 34.212, unit: 'm2', bobot_pekerjaan: 3.41, schedule: { W7: 0.85, W8: 0.85, W9: 0.85, W10: 0.85 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing Wallpanel WP1 H : 1000 mm', keterangan: '- Plywood 12 mm + Hmr 3 mm\n- Fin HPL Woodgrain ex Taco TH 852J', volume: 8.54, unit: 'm2', bobot_pekerjaan: 0.85, schedule: { W7: 0.21, W8: 0.21, W9: 0.21, W10: 0.21 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing Wallpanel WP1 H : 900 mm', keterangan: '- Plywood 12 mm + Hmr 3 mm\n- Fin HPL Woodgrain ex Taco TH 852J', volume: 2.97, unit: 'm2', bobot_pekerjaan: 0.30, schedule: { W8: 0.07, W9: 0.07, W10: 0.07, W11: 0.07 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Dinding Mozaik Kolom', keterangan: '- Finishing Mozaik tile Hijau', volume: 8.8, unit: 'm2', bobot_pekerjaan: 0.67, schedule: { W10: 0.67 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'List Ceiling Plywood Led L4', keterangan: '- Fin. Hpl Taco/Setara + U Chanel', volume: 78.86, unit: 'm\'', bobot_pekerjaan: 1.93, schedule: { W9: 1.93 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Perapihan dinding Eksisting', keterangan: '- Kupas cat + Aci ulang dinding', volume: 117.2148, unit: 'm2', bobot_pekerjaan: 0.23, schedule: { W2: 0.11, W3: 0.11 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing Wallpaint Code P1', keterangan: '- Finishing Cat Dinding Ex. Dulux', volume: 117.2148, unit: 'm2', bobot_pekerjaan: 0.38, schedule: { W10: 0.38 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Perapihan dinding Eksisting (Zone 2)', keterangan: '- Kupas cat + Aci ulang dinding', volume: 28.7, unit: 'm2', bobot_pekerjaan: 0.06, schedule: { W4: 0.03, W5: 0.03 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing Wallpaint Code P2', keterangan: '- Finishing Cat Dinding Ex. Dulux', volume: 28.7, unit: 'm2', bobot_pekerjaan: 0.09, schedule: { W10: 0.09 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Perapihan dinding Eksisting (Zone 3)', keterangan: '- Kupas cat + Aci ulang dinding', volume: 11.4125, unit: 'm2', bobot_pekerjaan: 0.02, schedule: { W5: 0.02 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing Wallpaint Code P3', keterangan: '- Finishing Cat Dinding Ex. Dulux', volume: 11.4125, unit: 'm2', bobot_pekerjaan: 0.04, schedule: { W10: 0.04 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing Dinding Keramik 100x300 code C2 - Kitchen (A)', keterangan: '- Subway Tile 100x300 White Glossy Non Bevel Ex. Mulia', volume: 38.428, unit: 'm2', bobot_pekerjaan: 0.83, schedule: { W7: 0.25, W8: 0.58 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing Dinding Keramik 100x300 code C2 - Kitchen (B)', keterangan: '- Subway Tile 100x300 White Glossy Non Bevel Ex. Mulia', volume: 89.274, unit: 'm2', bobot_pekerjaan: 1.93, schedule: { W7: 0.29, W8: 1.64 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Finishing Dinding & Wallpanel', nama_pekerjaan: 'Finishing dinding Keramik h ; 1200 mm 100x100 code C3 - Toilet', keterangan: '- Exclusive Ceramic Tile 100x100 mm Green Verde', volume: 18.96, unit: 'm2', bobot_pekerjaan: 1.45, schedule: { W7: 1.45 } },

  // B.4 Pekerjaan Ceiling Gypsum & Finishing Ceiling
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Ceiling Gypsum t:12 mm Include Rangka Hollow - Dining Area', keterangan: '- Ex. Jayaboard/setara', volume: 143.9, unit: 'm2', bobot_pekerjaan: 1.62, schedule: { W2: 0.32, W3: 1.13, W4: 0.16 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Cove Gypsum ± 20cm', keterangan: '- Ex. Jayaboard/setara', volume: 6.2, unit: 'm\'', bobot_pekerjaan: 0.06, schedule: { W4: 0.06 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Shadowline Gypsum - Dining Area', keterangan: '- Ex. Jayaboard/setara', volume: 78.86, unit: 'm\'', bobot_pekerjaan: 0.16, schedule: { W5: 0.16 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Finishing Ceiling Wallpaint - Dining Area', keterangan: '- Finishing Cat Plafond Ex. Dulux', volume: 147.62, unit: 'm2', bobot_pekerjaan: 0.48, schedule: { W9: 0.48 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Ceiling Gypsum t:12 mm Include Rangka Hollow - Gelato Area', keterangan: '- Ex. Jayaboard/setara', volume: 8.325, unit: 'm2', bobot_pekerjaan: 0.09, schedule: { W2: 0.02, W3: 0.07, W4: 0.01 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Shadowline Gypsum - Gelato Area', keterangan: '- Ex. Jayaboard/setara', volume: 11.66, unit: 'm\'', bobot_pekerjaan: 0.02, schedule: { W4: 0.02 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Finishing Ceiling Wallpaint - Gelato Area', keterangan: '- Finishing Cat Plafond Ex. Dulux', volume: 8.325, unit: 'm2', bobot_pekerjaan: 0.03, schedule: { W9: 0.03 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Ceiling Gypsum t:12 mm Include Rangka Hollow - Terace Area', keterangan: '- Ex. Jayaboard/setara', volume: 17.28, unit: 'm2', bobot_pekerjaan: 0.19, schedule: { W3: 0.04, W4: 0.14, W5: 0.02 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Shadowline Gypsum - Terace Area', keterangan: '- Ex. Jayaboard/setara', volume: 19.12, unit: 'm\'', bobot_pekerjaan: 0.04, schedule: { W5: 0.04 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Finishing Ceiling Wallpaint - Terace Area', keterangan: '- Finishing Cat Plafond Ex. Dulux', volume: 17.28, unit: 'm2', bobot_pekerjaan: 0.06, schedule: { W9: 0.06 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Ceiling Gypsum t:12 mm Include Rangka Hollow - R.Panel Area', keterangan: '- Ex. Jayaboard/setara', volume: 3.39, unit: 'm2', bobot_pekerjaan: 0.04, schedule: { W7: 0.01, W8: 0.03 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Shadowline Gypsum - R.Panel Area', keterangan: '- Ex. Jayaboard/setara', volume: 8.1, unit: 'm\'', bobot_pekerjaan: 0.02, schedule: { W8: 0.02 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Finishing Ceiling Wallpaint - R.Panel Area', keterangan: '- Finishing Cat Plafond Ex. Dulux', volume: 3.39, unit: 'm2', bobot_pekerjaan: 0.01, schedule: { W9: 0.01 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Ceiling Gypsum WR t:12 mm Include Rangka Hollow - Kitchen Area', keterangan: '- Ex. Jayaboard/setara', volume: 49.8, unit: 'm2', bobot_pekerjaan: 0.62, schedule: { W7: 0.06, W8: 0.56 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Shadowline Gypsum - Kitchen Area', keterangan: '- Ex. Jayaboard/setara', volume: 50.18, unit: 'm\'', bobot_pekerjaan: 0.10, schedule: { W8: 0.10 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Finishing Ceiling Wallpaint - Kitchen Area', keterangan: '- Finishing Cat Plafond Ex. Dulux', volume: 49.8, unit: 'm2', bobot_pekerjaan: 0.16, schedule: { W9: 0.16 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Ceiling Gypsum WR t:12 mm Include Rangka Hollow - Toilet Area', keterangan: '- Ex. Jayaboard/setara', volume: 6.53, unit: 'm2', bobot_pekerjaan: 0.08, schedule: { W7: 0.01, W8: 0.07 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Shadowline Gypsum - Toilet Area', keterangan: '- Ex. Jayaboard/setara', volume: 15.8, unit: 'm\'', bobot_pekerjaan: 0.03, schedule: { W8: 0.03 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Ceiling Gypsum & Finishing Ceiling', nama_pekerjaan: 'Finishing Ceiling Wallpaint - Toilet Area', keterangan: '- Finishing Cat Plafond Ex. Dulux', volume: 6.53, unit: 'm2', bobot_pekerjaan: 0.02, schedule: { W9: 0.02 } },

  // B.5 Pekerjaan Partisi Dinding
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Partisi Dinding', nama_pekerjaan: 'Partisi gypsum 2 sisi t : 12mm - Dining Area', keterangan: '- Ex. Jayaboard/setara', volume: 35.672, unit: 'm2', bobot_pekerjaan: 0.67, schedule: { W4: 0.67 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Partisi Dinding', nama_pekerjaan: 'Cornerbit Gypsum - Dining Area', keterangan: '- Ex. Jayaboard/setara', volume: 11.2, unit: 'm\'', bobot_pekerjaan: 0.04, schedule: { W4: 0.04 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Partisi Dinding', nama_pekerjaan: 'Finishing Ceiling Wallpaint - Partisi Dining', keterangan: '- Finishing Cat Plafond Ex. Dulux', volume: 71.344, unit: 'm2', bobot_pekerjaan: 0.23, schedule: { W9: 0.23 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Partisi Dinding', nama_pekerjaan: 'Partisi gypsum 2 sisi t : 12mm - Kitchen Area', keterangan: '- Ex. Jayaboard/setara', volume: 11.018, unit: 'm2', bobot_pekerjaan: 0.21, schedule: { W5: 0.21 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Partisi Dinding', nama_pekerjaan: 'Cornerbit Gypsum - Kitchen Area', keterangan: '- Ex. Jayaboard/setara', volume: 6.2, unit: 'm\'', bobot_pekerjaan: 0.02, schedule: { W5: 0.02 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Partisi Dinding', nama_pekerjaan: 'Finishing Ceiling Wallpaint - Partisi Kitchen', keterangan: '- Finishing Cat Plafond Ex. Dulux', volume: 22.036, unit: 'm2', bobot_pekerjaan: 0.07, schedule: { W9: 0.07 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Partisi Dinding', nama_pekerjaan: 'Partisi gypsum 2 sisi t : 12mm - Toilet Area', keterangan: '- Ex. Jayaboard/setara', volume: 3.64, unit: 'm2', bobot_pekerjaan: 0.07, schedule: { W6: 0.07 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Partisi Dinding', nama_pekerjaan: 'Cornerbit Gypsum - Toilet Area', keterangan: '- Ex. Jayaboard/setara', volume: 2.8, unit: 'm\'', bobot_pekerjaan: 0.01, schedule: { W6: 0.01 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Partisi Dinding', nama_pekerjaan: 'Finishing Ceiling Wallpaint - Partisi Toilet', keterangan: '- Finishing Cat Plafond Ex. Dulux', volume: 7.28, unit: 'm2', bobot_pekerjaan: 0.02, schedule: { W9: 0.02 } },

  // B.6 Pekerjaan Waterproofing
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Waterproofing', nama_pekerjaan: 'Waterproofing Coating 2 layer Include Dinding H: 1200 - Area Toilet', keterangan: '- Ex. Sika', volume: 18.96, unit: 'm2', bobot_pekerjaan: 0.14, schedule: { W4: 0.14 } },
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Waterproofing', nama_pekerjaan: 'Waterproofing Membran bakar Include Dinding H: 1200 - Area Kitchen', keterangan: '- Ex. Sika', volume: 60.216, unit: 'm2', bobot_pekerjaan: 0.44, schedule: { W4: 0.44 } },

  // B.7 Pekerjaan Anti Rayap
  { kategori_kode: 'B', kategori_nama: 'PEKERJAAN SIPIL & INTERIOR', subkategori_nama: 'Pekerjaan Anti Rayap', nama_pekerjaan: 'Anti Rayap Injeck + Spraying', keterangan: '- Termite pest control (chemical premise Envu/Bayer)', volume: 236, unit: 'm2', bobot_pekerjaan: 0.64, schedule: { W3: 0.64 } },

  // ==========================================
  // C. PEKERJAAN SANITAIR
  // ==========================================
  // C.1 Pengadaan barang
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Closet duduk - Toilet Female & Male', keterangan: '- ex. TOTO CW422J/SW422J', volume: 2, unit: 'unit', bobot_pekerjaan: 0.30, schedule: { W9: 0.30 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Jet Washer - Toilet Female & Male', keterangan: '- ex. AMSTAD / TP404 Jet Washer', volume: 2, unit: 'unit', bobot_pekerjaan: 0.03, schedule: { W9: 0.03 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Floor drain - Toilet Female & Male', keterangan: '- ex. AMSTAD / IN23 Floor Drain', volume: 2, unit: 'unit', bobot_pekerjaan: 0.03, schedule: { W9: 0.03 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Tissue holder - Toilet Female & Male', keterangan: '- ex. TOTO TX720ACRB', volume: 2, unit: 'unit', bobot_pekerjaan: 0.05, schedule: { W9: 0.05 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Robe Hook - Toilet Female & Male', keterangan: '- ex. AMSTAD / Concept Round Robe Hook', volume: 2, unit: 'unit', bobot_pekerjaan: 0.04, schedule: { W9: 0.04 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Urinal - Toilet Male', keterangan: '- ex. Maybrook II Urinal w/kit + Strainer Complete White', volume: 1, unit: 'unit', bobot_pekerjaan: 0.11, schedule: { W9: 0.11 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Washtafel - Area Powder Room', keterangan: '- ex. TOTO LW65J', volume: 1, unit: 'unit', bobot_pekerjaan: 0.08, schedule: { W9: 0.08 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Pekerjaan Meja Beton Wastafel, tebal = 100 mm.', keterangan: '', volume: 2.3, unit: 'm\'', bobot_pekerjaan: 0.12, schedule: { W9: 0.12 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Hand Soap Dispenser', keterangan: '- ex. Krisbow 1 Ltr Soap Dispenser - White', volume: 1, unit: 'unit', bobot_pekerjaan: 0.01, schedule: { W9: 0.01 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Hand Dryer', keterangan: '- Hand Dryer 1400 Watt AK2630TK - White Ex. Krisbow', volume: 2, unit: 'unit', bobot_pekerjaan: 0.17, schedule: { W9: 0.17 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Cermin Dengan Panel', keterangan: '- Mirror', volume: 1, unit: 'unit', bobot_pekerjaan: 0.16, schedule: { W9: 0.16 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Wall Faucet', keterangan: '- ex. TOTO TX124LES Ego II', volume: 1, unit: 'unit', bobot_pekerjaan: 0.10, schedule: { W9: 0.10 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Pengadaan barang', nama_pekerjaan: 'Sifon/avur semua washtafel', keterangan: '- ex. TOTO TX720ACRB', volume: 1, unit: 'unit', bobot_pekerjaan: 0.07, schedule: { W9: 0.07 } },

  // C.2 Upah Pemasangan
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Upah Pemasangan', nama_pekerjaan: 'Upah Pasang Urinal', keterangan: '', volume: 1, unit: 'unit', bobot_pekerjaan: 0.01, schedule: { W9: 0.01 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Upah Pemasangan', nama_pekerjaan: 'Upah Pasang Washtafel', keterangan: '', volume: 1, unit: 'unit', bobot_pekerjaan: 0.01, schedule: { W9: 0.01 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Upah Pemasangan', nama_pekerjaan: 'Upah Pasang Closet duduk', keterangan: '', volume: 2, unit: 'unit', bobot_pekerjaan: 0.03, schedule: { W9: 0.03 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Upah Pemasangan', nama_pekerjaan: 'Upah Pasang Jet Washer', keterangan: '', volume: 2, unit: 'unit', bobot_pekerjaan: 0.01, schedule: { W9: 0.01 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Upah Pemasangan', nama_pekerjaan: 'Upah Pasang Floor drain', keterangan: '', volume: 2, unit: 'unit', bobot_pekerjaan: 0.01, schedule: { W9: 0.01 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Upah Pemasangan', nama_pekerjaan: 'Upah Pasang Tissue holder', keterangan: '', volume: 2, unit: 'unit', bobot_pekerjaan: 0.01, schedule: { W9: 0.01 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Upah Pemasangan', nama_pekerjaan: 'Upah Pasang Wall Faucet', keterangan: '', volume: 1, unit: 'unit', bobot_pekerjaan: 0.01, schedule: { W9: 0.01 } },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Upah Pemasangan', nama_pekerjaan: 'Upah Pasang Hand Soap Dispenser', keterangan: '', volume: 1, unit: 'unit', bobot_pekerjaan: 0.00, schedule: {} },
  { kategori_kode: 'C', kategori_nama: 'PEKERJAAN SANITAIR', subkategori_nama: 'Upah Pemasangan', nama_pekerjaan: 'Upah Pasang Hand Dryer', keterangan: '', volume: 2, unit: 'unit', bobot_pekerjaan: 0.01, schedule: { W9: 0.01 } },

  // ==========================================
  // D. PEKERJAAN PINTU & JENDELA
  // ==========================================
  { kategori_kode: 'D', kategori_nama: 'PEKERJAAN PINTU & JENDELA', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Pintu Kaca Frameless & Kaca Mati P-01', keterangan: '- Frameless U List (TBD)\n- Kaca Tempered 10mm\n- Fitting SS Dekkson\n- Handle, Sealant\n- Uk Pintu. 1000 mm x 2500 mm', volume: 1, unit: 'set', bobot_pekerjaan: 0.00, schedule: {} },
  { kategori_kode: 'D', kategori_nama: 'PEKERJAAN PINTU & JENDELA', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Pintu Kamuflase P-03', keterangan: '- Kusen kayu fin. Duco\n- Daun Pintu fin.Duco\n- Handle + Lock\n- Uk. 800 mm x 2100 mm', volume: 1, unit: 'set', bobot_pekerjaan: 0.34, schedule: { W8: 0.34 } },
  { kategori_kode: 'D', kategori_nama: 'PEKERJAAN PINTU & JENDELA', subkategori_nama: 'Kitchen Area', nama_pekerjaan: 'Opening Pintu Frame Kayu Solid P-02 + Curtain', keterangan: '- Kusen kayu fin. Hpl Mono Deluxe TH 362 H + Edging\n- Thick Canvas Fabric + Tiang Flexible 60-110 cm\n- Curtain Ex. Norenholic\n- Uk. 900 mm x 1800 mm', volume: 1, unit: 'set', bobot_pekerjaan: 0.28, schedule: { W8: 0.28 } },
  { kategori_kode: 'D', kategori_nama: 'PEKERJAAN PINTU & JENDELA', subkategori_nama: 'R.Panel Area', nama_pekerjaan: 'Pintu Enggineering Wood P-05', keterangan: '- Kusen Plywood + Honey comb\n- Daun Pintu Plywood + Hmr 6mm fin.Duco\n- Handle + Lock\n- Uk. 700 mm x 2100 mm', volume: 1, unit: 'set', bobot_pekerjaan: 0.30, schedule: { W8: 0.30 } },
  { kategori_kode: 'D', kategori_nama: 'PEKERJAAN PINTU & JENDELA', subkategori_nama: 'Toilet Area', nama_pekerjaan: 'Pintu Enggineering Wood P-04', keterangan: '- Kusen Plywood + Honey comb\n- Daun Pintu Plywood + Hmr 6mm fin.Duco\n- Handle + Lock\n- Uk. 700 mm x 2100 mm', volume: 2, unit: 'set', bobot_pekerjaan: 0.60, schedule: { W9: 0.60 } },
  { kategori_kode: 'D', kategori_nama: 'PEKERJAAN PINTU & JENDELA', subkategori_nama: 'Wooden Blind', nama_pekerjaan: 'SHARP POINT WOOD BLIND - Dining Area', keterangan: '- WOOD BLIND 50MM Ex. Sharp Point\n- COLOR: TEAK\n- Set & Install\n- H : 2700 mm', volume: 9.02, unit: 'm\'', bobot_pekerjaan: 2.60, schedule: { W11: 2.60 } },

  // ==========================================
  // E. PEKERJAAN FURNITURE
  // ==========================================
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Bench type A dining area FF-01', keterangan: '- Plywood dengan finishing HPL Taco / Carta setara\n- Kain dan busa standar fin. Mbtech Leather\n- inc, perkuatan rangka', volume: 2.92, unit: 'm\'', bobot_pekerjaan: 0.47, schedule: { W8: 0.47 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Bench type B dining area FF-02', keterangan: '- Plywood dengan finishing HPL Taco / Carta setara\n- Kain dan busa standar fin. Mbtech Leather\n- Uk. 1200 mm x 700 mm x 1000 mm', volume: 12, unit: 'set', bobot_pekerjaan: 3.55, schedule: { W8: 3.55 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Bench type C dining area FF-03', keterangan: '- Plywood dengan finishing HPL Taco / Carta setara\n- Kain dan busa standar fin. Mbtech Leather', volume: 6.588, unit: 'm\'', bobot_pekerjaan: 1.13, schedule: { W8: 1.13 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Ambalan Meja FF-17', keterangan: '- Plywood dengan finishing HPL Taco / Carta setara\n- inc, led strip', volume: 5.28, unit: 'm\'', bobot_pekerjaan: 0.62, schedule: { W8: 0.62 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Custom Meja Ice Cream FF-04', keterangan: '- Plywood dengan Hmr fin. HPL Carta/Taco\n- Top Tabel Solid Surface\n- Hardwere ex. Taco slowmotion\n- Uk. 3175 mm x 750 mm x 1050 mm', volume: 1, unit: 'set', bobot_pekerjaan: 1.23, schedule: { W8: 1.23 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Ambalan gantung FF-04', keterangan: '- Plywood dengan Hmr fin. Duco\n- Inc. Cnc Signage, Box TV', volume: 3.174, unit: 'm\'', bobot_pekerjaan: 0.26, schedule: { W8: 0.26 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Meja resepsionis FF-05', keterangan: '- Plywood dengan Hmr fin. HPL\n- Top Tabel Solid Surface, Mozaik tiles Carlo Brown Singres\n- Top Table Stainless Steel Hairline Plat 2mm Thk\n- Uk. 4850 mm x 800 mm x 1050 mm', volume: 1, unit: 'set', bobot_pekerjaan: 2.61, schedule: { W8: 2.61 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Ambalan gantung FF-06', keterangan: '- Plywood dengan Hmr fin. Duco\n- Inc. Cnc Signage, Box TV', volume: 10.5, unit: 'm\'', bobot_pekerjaan: 0.85, schedule: { W8: 0.85 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Furn FF-14', keterangan: '- Plywood dengan Hmr fin. HPL\n- H : 1200 mm', volume: 13.8, unit: 'm\'', bobot_pekerjaan: 1.18, schedule: { W8: 1.18 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Furn SG-1', keterangan: '- Plywood dengan Hmr fin. HPL\n- H : 500 mm', volume: 5.3, unit: 'm\'', bobot_pekerjaan: 0.23, schedule: { W8: 0.23 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Meja tipe LF-01', keterangan: '- Plywood dengan finishing HPL Taco / Carta setara\n- Kaki besi fin. Powder coating\n- Uk. 1200 mm x 700 mm x 750 mm', volume: 10, unit: 'set', bobot_pekerjaan: 2.00, schedule: { W9: 2.00 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Meja tipe LF-02', keterangan: '- Plywood dengan finishing HPL Taco / Carta setara\n- Kaki besi fin. Powder coating\n- Uk. 1200 mm x 600 mm x 750 mm', volume: 4, unit: 'set', bobot_pekerjaan: 0.75, schedule: { W9: 0.75 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Meja tipe LF-03', keterangan: '- Plywood dengan finishing HPL Taco / Carta setara\n- Uk. 750 mm x 700 mm x 750 mm', volume: 3, unit: 'set', bobot_pekerjaan: 0.38, schedule: { W9: 0.38 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Meja tipe LF-05', keterangan: '- Plywood dengan finishing HPL Taco / Carta setara\n- Uk. 600 mm x 600 mm x 750 mm', volume: 3, unit: 'set', bobot_pekerjaan: 0.30, schedule: { W9: 0.30 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Meja bulat tipe LF-06', keterangan: '- Plywood dengan finishing HPL Taco / Carta setara\n- dia. 600 mm t : 750 mm', volume: 7, unit: 'set', bobot_pekerjaan: 0.79, schedule: { W9: 0.79 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Dining Chair LF-07', keterangan: '- Solid wood / Teakwood dengan busa dan kain', volume: 42, unit: 'set', bobot_pekerjaan: 3.29, schedule: { W10: 3.29 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Dining Chair LF-08', keterangan: '- Solid wood / Teakwood dengan busa dan kain', volume: 10, unit: 'set', bobot_pekerjaan: 0.69, schedule: { W10: 0.69 } },
  { kategori_kode: 'E', kategori_nama: 'PEKERJAAN FURNITURE', subkategori_nama: 'Dining Area', nama_pekerjaan: 'Solving tabel', keterangan: '- Plywood dengan Stainless 201', volume: 1, unit: 'set', bobot_pekerjaan: 0.44, schedule: { W10: 0.44 } },

  // ==========================================
  // F. PEKERJAAN LAIN-LAIN (FAÇADE & KANOPY)
  // ==========================================
  { kategori_kode: 'F', kategori_nama: 'PEKERJAAN LAIN-LAIN (FAÇADE & KANOPY)', subkategori_nama: 'Terace Area', nama_pekerjaan: 'Railing Terrace H : 950 mm', keterangan: '- Railing Hollow 40x60, Pembatas Hollow 40x40 Comb. Plat Expanded\n- Finishing Cat Besi', volume: 8.65, unit: 'm\'', bobot_pekerjaan: 0.68, schedule: { W9: 0.68 } },
  { kategori_kode: 'F', kategori_nama: 'PEKERJAAN LAIN-LAIN (FAÇADE & KANOPY)', subkategori_nama: 'Terace Area', nama_pekerjaan: 'Rangka Kanopy Terrace', keterangan: '- Railing Hollow 40x60 Comb. Hollow 40x40, Dynabolt, Finishing Cat Besi', volume: 11.7975, unit: 'm2', bobot_pekerjaan: 0.60, schedule: { W9: 0.60 } },
  { kategori_kode: 'F', kategori_nama: 'PEKERJAAN LAIN-LAIN (FAÇADE & KANOPY)', subkategori_nama: 'Terace Area', nama_pekerjaan: 'Atap Canopy', keterangan: '- Penutup Atap Ex. Alderon', volume: 12.155, unit: 'm2', bobot_pekerjaan: 0.31, schedule: { W9: 0.31 } },
  { kategori_kode: 'F', kategori_nama: 'PEKERJAAN LAIN-LAIN (FAÇADE & KANOPY)', subkategori_nama: 'Terace Area', nama_pekerjaan: 'Plank Dinding Penutup Celah Panggung Terrace', keterangan: '- Rangka Hollow 40x60 + Siku Baja 40x40x3 mm Backing GRC 12 mm\n- Finishing Dinding HT 60x60', volume: 7.785, unit: 'm2', bobot_pekerjaan: 0.69, schedule: { W9: 0.69 } },

  // ==========================================
  // G. PEKERJAAN M.E.P
  // ==========================================
  // G.I PEKERJAAN PANEL DAN KABEL FEEDER
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN PANEL DAN KABEL FEEDER', nama_pekerjaan: 'Panel DB - General', keterangan: '- MCB ex. Chint / Schneider\n- Box Panel Ex. Trimulia Sarana Agung', volume: 1, unit: 'unit', bobot_pekerjaan: 2.13, schedule: { W6: 2.13 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN PANEL DAN KABEL FEEDER', nama_pekerjaan: 'Kabel Feeder Panel DB-General', keterangan: '- NYY 4 x 25 mm² + NYA 16 mm² Ex. Kabelmetal', volume: 15, unit: 'm', bobot_pekerjaan: 0.31, schedule: { W6: 0.31 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN PANEL DAN KABEL FEEDER', nama_pekerjaan: 'Kabel Tray (Elektrikal)', keterangan: '- Tray 300 x 150 mm Ex. TSA', volume: 21, unit: 'm', bobot_pekerjaan: 0.54, schedule: { W4: 0.27, W5: 0.27 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN PANEL DAN KABEL FEEDER', nama_pekerjaan: 'Kabel Tray (Elektronik)', keterangan: '- Tray 100 x 50 mm Ex. TSA', volume: 21, unit: 'm', bobot_pekerjaan: 0.22, schedule: { W4: 0.11, W5: 0.11 } },

  // G.II PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Downlight Panel Ceiling 12 Watt', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- Inbow Panel Light INPS628R 12W - 4000K + Install', volume: 8, unit: 'point', bobot_pekerjaan: 0.22, schedule: { W4: 0.18, W8: 0.04 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Downlight Panel Ceiling 18 Watt', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- Inbow Panel Light INPS628R 18W - 6500K + Install', volume: 3, unit: 'point', bobot_pekerjaan: 0.09, schedule: { W4: 0.07, W8: 0.02 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Spotlight Ceiling 7 Watt', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- slim downlight spotlight led inlite indc236 7w - 4000k + Install', volume: 29, unit: 'point', bobot_pekerjaan: 0.76, schedule: { W4: 0.64, W8: 0.12 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Spotlight Outbow 5 Watt', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- Fixture for MR16 Base GU5.3 Outbow INFX052MR -White + Install', volume: 16, unit: 'point', bobot_pekerjaan: 0.48, schedule: { W5: 0.35, W9: 0.13 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Double Spotlight Inbow 2x7 Watt', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- AMC S02 COB LED Double Head Spotlight CRI Ra 98+ 2*7W, 4000K', volume: 26, unit: 'point', bobot_pekerjaan: 1.01, schedule: { W5: 0.57, W9: 0.44 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'LED T8 18 Watt', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- IN-LITE LED T8 INTEGRATED INTE002 18 WATT LAMPU T8 60CM OPAL + Install', volume: 27, unit: 'point', bobot_pekerjaan: 0.76, schedule: { W5: 0.59, W9: 0.17 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Spotlight Outbow 5 Watt (Hitam)', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- PRIMAX Kap lampu outbow Bulat kotak Kosongan 2.5 Inch - KOTAK, Hitam + Install', volume: 4, unit: 'point', bobot_pekerjaan: 0.14, schedule: { W5: 0.09, W9: 0.05 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Pendant Lamp', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- RENGSKUR Pendant Lamp Shade, Round White 50 cm + Install', volume: 6, unit: 'point', bobot_pekerjaan: 0.32, schedule: { W5: 0.13, W10: 0.19 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Pendant Lamp 2', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- KAPPELAND/HAVSDJUP Lampu gantung Hitam + Install', volume: 3, unit: 'point', bobot_pekerjaan: 0.20, schedule: { W5: 0.07, W10: 0.13 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Wall Lamp 1', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- Lampu Antique Gold Wall Lamp D.20 cm + Install', volume: 6, unit: 'point', bobot_pekerjaan: 0.31, schedule: { W6: 0.13, W11: 0.18 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Wall Lamp 2', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- Frost Lampu Dinding 10 Watt Ex. Ruparupa + Install', volume: 2, unit: 'point', bobot_pekerjaan: 0.09, schedule: { W6: 0.04, W11: 0.05 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'LED Strip', keterangan: '- Instalasi kabel power NYM 3x2,5mm + conduit 20 mm\n- Pasang led strip dan rumah lampu 78.86 m\'\n- Meanwell Trafo Power Suply LED', volume: 8, unit: 'point', bobot_pekerjaan: 1.09, schedule: { W6: 0.18, W8: 0.10, W9: 0.81 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Signage', keterangan: '- Akrilik bening dengan LED, Baseplate 3mm, Incld penarikan kabel', volume: 1, unit: 'set', bobot_pekerjaan: 0.56, schedule: { W9: 0.56 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Letter LED Signage', keterangan: '- Signage Letter Font : Arial Bold, Akrilik Putih dengan LED', volume: 1, unit: 'set', bobot_pekerjaan: 0.08, schedule: { W9: 0.08 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'LED Signage Box', keterangan: '- Logo reference by owner, Akrilik Putih dengan LED', volume: 1, unit: 'set', bobot_pekerjaan: 0.19, schedule: { W9: 0.19 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Saklar Single', keterangan: '- SK NYM 3x2,5mm + Switch Panasonic e Style', volume: 3, unit: 'point', bobot_pekerjaan: 0.05, schedule: { W6: 0.04, W10: 0.01 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE LAMPU & INSTALASI KABEL', nama_pekerjaan: 'Saklar Double', keterangan: '- SK NYM 3x2,5mm + Switch Panasonic e Style', volume: 16, unit: 'point', bobot_pekerjaan: 0.28, schedule: { W6: 0.21, W10: 0.07 } },

  // G.III PEKERJAAN ARMATURE STOP KONTAK & INSTALASI KABEL
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE STOP KONTAK & INSTALASI KABEL', nama_pekerjaan: 'Stop Kontak - Dining Area & Toilet', keterangan: '- SK NYM 3x2,5mm + Stop Kontak ex. Panasonic/setara', volume: 34, unit: 'point', bobot_pekerjaan: 1.02, schedule: { W6: 0.90, W10: 0.12 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE STOP KONTAK & INSTALASI KABEL', nama_pekerjaan: 'Stop Kontak 1000w HD', keterangan: '- SK NYM 3x2,5mm + Stop Kontak 1000w ex. Panasonic/setara', volume: 1, unit: 'point', bobot_pekerjaan: 0.03, schedule: { W6: 0.03 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE STOP KONTAK & INSTALASI KABEL', nama_pekerjaan: 'Stop Kontak - Kitchen Area', keterangan: '- SK NYM 3x2,5mm + Stop Kontak ex. Panasonic/setara', volume: 18, unit: 'point', bobot_pekerjaan: 0.54, schedule: { W6: 0.47, W10: 0.07 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN ARMATURE STOP KONTAK & INSTALASI KABEL', nama_pekerjaan: 'Isolator Switch 3 Phase', keterangan: '- SK NYM 4x4 mm + Isolator Switch ex. Schneider', volume: 2, unit: 'point', bobot_pekerjaan: 0.17, schedule: { W6: 0.10, W7: 0.07 } },

  // G.IV PEKERJAAN CCTV & INSTALASI KABEL
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN CCTV & INSTALASI KABEL', nama_pekerjaan: 'Wall Mount Rack 8U', keterangan: '- Ex. Indorack', volume: 1, unit: 'unit', bobot_pekerjaan: 0.15, schedule: { W9: 0.15 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN CCTV & INSTALASI KABEL', nama_pekerjaan: 'PoE Switch 16 Port', keterangan: '- Ex. Hikvision', volume: 1, unit: 'unit', bobot_pekerjaan: 0.23, schedule: { W9: 0.23 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN CCTV & INSTALASI KABEL', nama_pekerjaan: 'Network Video Recorder (NVR) 16 Port', keterangan: '- Ex. Hikvision', volume: 1, unit: 'unit', bobot_pekerjaan: 0.15, schedule: { W9: 0.15 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN CCTV & INSTALASI KABEL', nama_pekerjaan: 'Komputer + Monitor 17 Inch', keterangan: '', volume: 1, unit: 'set', bobot_pekerjaan: 0.73, schedule: { W9: 0.73 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN CCTV & INSTALASI KABEL', nama_pekerjaan: 'Hardisk 16 TB', keterangan: '- Seagate Skywalk', volume: 1, unit: 'unit', bobot_pekerjaan: 0.80, schedule: { W9: 0.80 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN CCTV & INSTALASI KABEL', nama_pekerjaan: 'UPS 1 kVA', keterangan: '- Ex. ICA', volume: 1, unit: 'set', bobot_pekerjaan: 0.37, schedule: { W9: 0.37 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN CCTV & INSTALASI KABEL', nama_pekerjaan: 'CCTV Dome 2 MP', keterangan: '- Ex. Hikvision', volume: 11, unit: 'titik', bobot_pekerjaan: 1.08, schedule: { W9: 1.08 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN CCTV & INSTALASI KABEL', nama_pekerjaan: 'Instalasi Kabel CCTV Dome 2 MP', keterangan: '- Kabel UTP CAT 6 + conduit 20 mm. Ex. Belden', volume: 11, unit: 'titik', bobot_pekerjaan: 0.02, schedule: { W9: 0.02 } },

  // G.V PEKERJAAN FIRE ALARM & INSTALASI KABEL
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN FIRE ALARM & INSTALASI KABEL', nama_pekerjaan: 'MCFA', keterangan: '- Fron Existing Building', volume: 1, unit: 'unit', bobot_pekerjaan: 0.00, schedule: {} },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN FIRE ALARM & INSTALASI KABEL', nama_pekerjaan: 'Smoke Detector', keterangan: '- Ex. Hooseki', volume: 4, unit: 'titik', bobot_pekerjaan: 0.06, schedule: { W8: 0.06 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN FIRE ALARM & INSTALASI KABEL', nama_pekerjaan: 'Heat Detector', keterangan: '- Ex. Hooseki', volume: 3, unit: 'titik', bobot_pekerjaan: 0.03, schedule: { W8: 0.03 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN FIRE ALARM & INSTALASI KABEL', nama_pekerjaan: 'Instalasi Kabel Detector Alarm', keterangan: '- Kabel NYA 2 x 1,5 mm + conduit 20 mm. Ex. Kabelmetal', volume: 7, unit: 'titik', bobot_pekerjaan: 0.12, schedule: { W8: 0.12 } },

  // G.VI PEKERJAAN SOUNDS SYSTEM & INSTALASI KABEL
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN SOUNDS SYSTEM & INSTALASI KABEL', nama_pekerjaan: 'Power Amplifier | BGM & Paging Power AMP 150 W', keterangan: '- Ex. TOA / TYY', volume: 1, unit: 'unit', bobot_pekerjaan: 0.33, schedule: { W9: 0.33 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN SOUNDS SYSTEM & INSTALASI KABEL', nama_pekerjaan: 'Ceiling Speaker', keterangan: '- Ex. TOA / TYY', volume: 8, unit: 'titik', bobot_pekerjaan: 0.18, schedule: { W9: 0.18 } },

  // G.VII PEKERJAAN TATA UDARA (AC) & INSTALASI
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'OU-Dining Area (Outdoor AC VRV) Kap. 191.072', keterangan: '- Ex. Haier | New MRV-5C Inverter Series R410A', volume: 1, unit: 'unit', bobot_pekerjaan: 5.70, schedule: { W4: 0.95, W5: 0.95, W6: 0.95, W7: 0.95, W8: 0.95, W9: 0.95 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'IU-VIP.1 (Indoor AC VRV) Kap. 19.107 Btuh', keterangan: '- Ex. Haier | Round-Way Cassette Series with Individual Flap Control', volume: 1, unit: 'unit', bobot_pekerjaan: 0.34, schedule: { W4: 0.06, W5: 0.06, W6: 0.06, W7: 0.06, W8: 0.06, W9: 0.06 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'IU-VIP.2 (Indoor AC VRV) Kap. 19.107 Btuh', keterangan: '- Ex. Haier | Round-Way Cassette Series with Individual Flap Control', volume: 1, unit: 'unit', bobot_pekerjaan: 0.34, schedule: { W4: 0.06, W5: 0.06, W6: 0.06, W7: 0.06, W8: 0.06, W9: 0.06 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'IU-DL.1 (Indoor AC VRV) Kap. 27.296 Btuh', keterangan: '- Ex. Haier | Round-Way Cassette Series with Individual Flap Control', volume: 1, unit: 'unit', bobot_pekerjaan: 0.37, schedule: { W4: 0.06, W5: 0.06, W6: 0.06, W7: 0.06, W8: 0.06, W9: 0.06 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'IU-DL.2 (Indoor AC VRV) Kap. 27.296 Btuh', keterangan: '- Ex. Haier | Round-Way Cassette Series with Individual Flap Control', volume: 1, unit: 'unit', bobot_pekerjaan: 0.37, schedule: { W4: 0.06, W5: 0.06, W6: 0.06, W7: 0.06, W8: 0.06, W9: 0.06 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'IU-DL.3 (Indoor AC VRV) Kap. 27.296 Btuh', keterangan: '- Ex. Haier | Round-Way Cassette Series with Individual Flap Control', volume: 1, unit: 'unit', bobot_pekerjaan: 0.37, schedule: { W4: 0.06, W5: 0.06, W6: 0.06, W7: 0.06, W8: 0.06, W9: 0.06 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'IU-DL.4 (Indoor AC VRV) Kap. 27.296 Btuh', keterangan: '- Ex. Haier | Round-Way Cassette Series with Individual Flap Control', volume: 1, unit: 'unit', bobot_pekerjaan: 0.37, schedule: { W4: 0.06, W5: 0.06, W6: 0.06, W7: 0.06, W8: 0.06, W9: 0.06 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'IU-K.1 (Indoor AC VRV) Kap. 34.120 Btuh', keterangan: '- Ex. Haier | Medium ESP Duct Series (20/180Pa)', volume: 1, unit: 'unit', bobot_pekerjaan: 0.58, schedule: { W4: 0.10, W5: 0.10, W6: 0.10, W7: 0.10, W8: 0.10, W9: 0.10 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'IU-STO.1 (Indoor & Outdoor AC Split) Kap. 7.000 Btuh', keterangan: '- Ex. Haier | Single Split Wall Mounted', volume: 1, unit: 'unit', bobot_pekerjaan: 0.17, schedule: { W4: 0.03, W5: 0.03, W6: 0.03, W7: 0.03, W8: 0.03, W9: 0.03 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'FA-KI.1 (Fresh Air Fan) Kap. 2.600 L/s', keterangan: '- Ex. Vanco | Axial Fan', volume: 1, unit: 'unit', bobot_pekerjaan: 0.81, schedule: { W4: 0.14, W5: 0.14, W6: 0.14, W7: 0.14, W8: 0.14, W9: 0.14 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'EF-KI.2 (Exhaust Fan) Kap. 100 L/s', keterangan: '- Ex. Vanco | Inline Duct Fan', volume: 1, unit: 'unit', bobot_pekerjaan: 0.27, schedule: { W4: 0.05, W5: 0.05, W6: 0.05, W7: 0.05, W8: 0.05, W9: 0.05 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'EF-KI.3 (Exhaust Fan) Kap. 100 L/s', keterangan: '- Ex. Vanco | Inline Duct Fan', volume: 1, unit: 'unit', bobot_pekerjaan: 0.27, schedule: { W4: 0.05, W5: 0.05, W6: 0.05, W7: 0.05, W8: 0.05, W9: 0.05 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'EF-TO.1 (Exhaust Ceiling Fan) Kap. 70 L/s', keterangan: '- Ex. Vanco | Exhaust Ceiling Fan', volume: 1, unit: 'unit', bobot_pekerjaan: 0.05, schedule: { W4: 0.01, W5: 0.01, W6: 0.01, W7: 0.01, W8: 0.01, W9: 0.01 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'EF-TO.2 (Exhaust Ceiling Fan) Kap. 70 L/s', keterangan: '- Ex. Vanco | Exhaust Ceiling Fan', volume: 1, unit: 'unit', bobot_pekerjaan: 0.05, schedule: { W4: 0.01, W5: 0.01, W6: 0.01, W7: 0.01, W8: 0.01, W9: 0.01 } },

  // PIPA REFRIGRANT & DRAIN
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'Refnet Joint', keterangan: '- Branch Pipe Indoor', volume: 6, unit: 'bh', bobot_pekerjaan: 0.35, schedule: { W5: 0.07, W6: 0.07, W7: 0.07, W8: 0.07, W9: 0.07 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'Pipa Tembaga Refrigerant (15.9 x 28.6)', keterangan: '- Copper tube set ASTM B280 dia. 15.9 x 28.6 + Isolasi', volume: 8, unit: 'm', bobot_pekerjaan: 0.30, schedule: { W5: 0.06, W6: 0.06, W7: 0.06, W8: 0.06, W9: 0.06 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'Pipa Tembaga Refrigerant (9.52 x 22.2)', keterangan: '- Copper tube set ASTM B280 dia. 9.52 x 22.2 + Isolasi', volume: 15, unit: 'm', bobot_pekerjaan: 0.27, schedule: { W5: 0.05, W6: 0.05, W7: 0.05, W8: 0.05, W9: 0.05 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'Pipa Tembaga Refrigerant (9.52 x 15.9)', keterangan: '- Copper tube set ASTM B280 dia. 9.52 x 15.9 + Isolasi', volume: 35, unit: 'm', bobot_pekerjaan: 0.43, schedule: { W5: 0.09, W6: 0.09, W7: 0.09, W8: 0.09, W9: 0.09 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'Pipa Tembaga Refrigerant (6.35 x 9.52)', keterangan: '- Copper tube set ASTM B280 dia. 6.35 x 9.52 + Isolasi', volume: 4, unit: 'm', bobot_pekerjaan: 0.03, schedule: { W5: 0.01, W6: 0.01, W7: 0.01, W8: 0.01, W9: 0.01 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'Pipa Drain AC 50 mm', keterangan: '- PVC Class AW dia 50 mm + Isolasi', volume: 8, unit: 'm', bobot_pekerjaan: 0.07, schedule: { W5: 0.01, W6: 0.01, W7: 0.01, W8: 0.01, W9: 0.01 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'Pipa Drain AC 40 mm', keterangan: '- PVC Class AW dia 40 mm + Isolasi', volume: 4, unit: 'm', bobot_pekerjaan: 0.03, schedule: { W5: 0.01, W6: 0.01, W7: 0.01, W8: 0.01, W9: 0.01 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'PEKERJAAN TATA UDARA (AC) & INSTALASI', nama_pekerjaan: 'Pipa Drain AC 25 mm', keterangan: '- PVC Class AW dia 25 mm + Isolasi', volume: 25, unit: 'm', bobot_pekerjaan: 0.06, schedule: { W5: 0.01, W6: 0.01, W7: 0.01, W8: 0.01, W9: 0.01 } },

  // KABEL POWER AC & FAN
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'KABEL POWER & KABEL KONTROL AC / FAN', nama_pekerjaan: 'Instalasi Kabel Power Outdoor AC VRV', keterangan: '- Kabel NYY 4 x 10 mm + NYA 10 mm + conduit 32 mm. Ex. Kabelmetal', volume: 34, unit: 'm', bobot_pekerjaan: 0.34, schedule: { W4: 0.34 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'KABEL POWER & KABEL KONTROL AC / FAN', nama_pekerjaan: 'Instalasi Kabel Power Indoor AC VRV', keterangan: '- Kabel NYM 3 x 2,5 mm + conduit 20 mm. Ex. Kabelmetal', volume: 175, unit: 'm', bobot_pekerjaan: 0.41, schedule: { W4: 0.41 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'KABEL POWER & KABEL KONTROL AC / FAN', nama_pekerjaan: 'Instalasi Kabel Power FAN (3x4mm)', keterangan: '- Kabel NYY 3 x 4 mm + NYA 4 mm+ conduit 20 mm. Ex. Kabelmetal', volume: 19, unit: 'm', bobot_pekerjaan: 0.11, schedule: { W4: 0.11 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'KABEL POWER & KABEL KONTROL AC / FAN', nama_pekerjaan: 'Instalasi Kabel Power FAN (3x2.5mm)', keterangan: '- Kabel NYM 3 x 2,5 mm + conduit 20 mm. Ex. Kabelmetal', volume: 67, unit: 'm', bobot_pekerjaan: 0.16, schedule: { W4: 0.16 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'KABEL POWER & KABEL KONTROL AC / FAN', nama_pekerjaan: 'Instalasi Kabel Kontrol AC', keterangan: '- Kabel STP AWG 18 mm + conduit 20 mm. Ex. Kabelmetal', volume: 180, unit: 'm', bobot_pekerjaan: 0.50, schedule: { W4: 0.50 } },

  // DUCTING & GRILLE
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'DUCTING, DIFFUSER & GRILLE', nama_pekerjaan: 'Plenum Box 450 x 1400 x 450 (Isolasi Luar)', keterangan: '- BJLS 80, Ex. Lokfom', volume: 2.457, unit: 'm2', bobot_pekerjaan: 0.05, schedule: { W9: 0.05 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'DUCTING, DIFFUSER & GRILLE', nama_pekerjaan: 'Filter Box 1100 x 300 (Isolasi Luar)', keterangan: '- BJLS 80, Ex. Lokfom', volume: 2.8, unit: 'm2', bobot_pekerjaan: 0.06, schedule: { W9: 0.06 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'DUCTING, DIFFUSER & GRILLE', nama_pekerjaan: 'Ducting BJLS uk. 350 x 300 (Isolasi Luar Dalam)', keterangan: '- BJLS 60, Ex. Lokfom', volume: 2.86, unit: 'm2', bobot_pekerjaan: 0.07, schedule: { W9: 0.07 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'DUCTING, DIFFUSER & GRILLE', nama_pekerjaan: 'Ducting BJLS uk. 800 x 500 (Non Isolasi)', keterangan: '- BJLS 80, Ex. Lokfom', volume: 14.56, unit: 'm2', bobot_pekerjaan: 0.29, schedule: { W9: 0.29 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'DUCTING, DIFFUSER & GRILLE', nama_pekerjaan: 'Ducting BJLS uk. 600 x 500 (Non Isolasi)', keterangan: '- BJLS 80, Ex. Lokfom', volume: 10.12, unit: 'm2', bobot_pekerjaan: 0.20, schedule: { W9: 0.20 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'DUCTING, DIFFUSER & GRILLE', nama_pekerjaan: 'Ducting BJLS uk. 500 x 400 (Non Isolasi)', keterangan: '- BJLS 60, Ex. Lokfom', volume: 14.4, unit: 'm2', bobot_pekerjaan: 0.22, schedule: { W9: 0.22 } },
  { kategori_kode: 'G', kategori_nama: 'PEKERJAAN M.E.P', subkategori_nama: 'DUCTING, DIFFUSER & GRILLE', nama_pekerjaan: 'Ducting BJLS uk. 900 x 400 (Non Isolasi) - EF-KI.1', keterangan: '- BJLS 80, Ex. Lokfom', volume: 13, unit: 'm2', bobot_pekerjaan: 0.26, schedule: { W8: 0.26 } },

  // ==========================================
  // VIII. PEKERJAAN PLUMBING
  // ==========================================
  // Air Bersih
  { kategori_kode: 'VIII', kategori_nama: 'PEKERJAAN PLUMBING', subkategori_nama: 'Air Bersih', nama_pekerjaan: 'Water Heater Kap. 100 L', keterangan: '- Electric Water Heater Ex. Ariston', volume: 1, unit: 'unit', bobot_pekerjaan: 0.36, schedule: { W8: 0.36 } },
  { kategori_kode: 'VIII', kategori_nama: 'PEKERJAAN PLUMBING', subkategori_nama: 'Air Bersih', nama_pekerjaan: 'Pipa PPR PN 10 dia. 32 mm', keterangan: '- PPR PN10 Ex. Rucika', volume: 20, unit: 'm', bobot_pekerjaan: 0.06, schedule: { W5: 0.06 } },
  { kategori_kode: 'VIII', kategori_nama: 'PEKERJAAN PLUMBING', subkategori_nama: 'Air Bersih', nama_pekerjaan: 'Pipa PPR PN 10 dia. 20 mm', keterangan: '- PPR PN10 Ex. Rucika', volume: 22.4, unit: 'm', bobot_pekerjaan: 0.03, schedule: { W5: 0.03 } },
  { kategori_kode: 'VIII', kategori_nama: 'PEKERJAAN PLUMBING', subkategori_nama: 'Air Bersih', nama_pekerjaan: 'Pipa PPR PN 20 dia. 20 mm', keterangan: '- PPR PN20 Ex. Rucika', volume: 40, unit: 'm', bobot_pekerjaan: 0.08, schedule: { W5: 0.08 } },
  { kategori_kode: 'VIII', kategori_nama: 'PEKERJAAN PLUMBING', subkategori_nama: 'Air Bersih', nama_pekerjaan: 'Aksesoris Pemipaan, Fitting Valve, Material Bantu', keterangan: '', volume: 1, unit: 'ls', bobot_pekerjaan: 0.21, schedule: { W5: 0.21 } },

  // Air Kotor / Air Bekas
  { kategori_kode: 'VIII', kategori_nama: 'PEKERJAAN PLUMBING', subkategori_nama: 'Air Kotor / Air Bekas', nama_pekerjaan: 'Pipa PVC dia. 100 mm', keterangan: '- PVC Class AW dia 100 mm, Ex. Rucika', volume: 6, unit: 'm', bobot_pekerjaan: 0.05, schedule: { W6: 0.05 } },
  { kategori_kode: 'VIII', kategori_nama: 'PEKERJAAN PLUMBING', subkategori_nama: 'Air Kotor / Air Bekas', nama_pekerjaan: 'Pipa PVC dia. 50 mm', keterangan: '- PVC Class AW dia 50 mm, Ex. Rucika', volume: 14, unit: 'm', bobot_pekerjaan: 0.04, schedule: { W6: 0.04 } },
  { kategori_kode: 'VIII', kategori_nama: 'PEKERJAAN PLUMBING', subkategori_nama: 'Air Kotor / Air Bekas', nama_pekerjaan: 'Pipa PVC dia. 40 mm', keterangan: '- PVC Class AW dia 40 mm, Ex. Rucika', volume: 13, unit: 'm', bobot_pekerjaan: 0.04, schedule: { W6: 0.04 } },
  { kategori_kode: 'VIII', kategori_nama: 'PEKERJAAN PLUMBING', subkategori_nama: 'Air Kotor / Air Bekas', nama_pekerjaan: 'Aksesoris Pemipaan, Valve, Material Bantu', keterangan: '', volume: 1, unit: 'ls', bobot_pekerjaan: 0.16, schedule: { W6: 0.16 } },

  // ==========================================
  // IX. PEKERJAAN PEMADAM KEBAKARAN
  // ==========================================
  { kategori_kode: 'IX', kategori_nama: 'PEKERJAAN PEMADAM KEBAKARAN', subkategori_nama: '', nama_pekerjaan: 'Pekerjaan penambahan jalur pipa cabang baru, head sprinkler, reposisi titik sprinkler', keterangan: '- Pekerjaan pembongkaran dll', volume: 1, unit: 'ls', bobot_pekerjaan: 0.29, schedule: { W8: 0.29 } },

  // ==========================================
  // X. PEKERJAAN GAS
  // ==========================================
  { kategori_kode: 'X', kategori_nama: 'PEKERJAAN GAS', subkategori_nama: '', nama_pekerjaan: 'Pekerjaan Instalasi Pemipaan Gas, LPG Tube, Gas Detector', keterangan: '- Aksesoris Pemipaan, Valve, Panel Kontrol dan Pengkabelan', volume: 1, unit: 'ls', bobot_pekerjaan: 2.95, schedule: { W7: 2.95 } }
];

// Normalize weights to sum exactly 100.00%
const sumRawBobot = rawItems.reduce((acc, item) => acc + (item.bobot_pekerjaan || 0), 0);
const multiplier = 100 / sumRawBobot;

export const seedWorkItems = rawItems.map((item, idx) => {
  const normalizedBobot = parseFloat(((item.bobot_pekerjaan || 0) * multiplier).toFixed(2));
  
  // Also scale weekly schedule values so week totals match normalized item bobot
  const scaledSchedule = {};
  if (item.schedule) {
    Object.entries(item.schedule).forEach(([w, val]) => {
      scaledSchedule[w] = parseFloat((val * multiplier).toFixed(2));
    });
  }

  return {
    ...item,
    no_item: idx + 1,
    bobot_pekerjaan: normalizedBobot,
    status: idx < 8 ? 'Completed' : (idx < 25 ? 'In Progress' : 'To-Do'),
    pic: ['Tazkia', 'Leo', 'Fidzri', 'Fajri', 'Zulfa', 'Panca', 'Dea', 'Trisno', 'Hasan'][idx % 9],
    progress: {},
    schedule: scaledSchedule
  };
});
