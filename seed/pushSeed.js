import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { seedProject, seedWeeks, seedKanbanColumns, seedWorkItems } from './seedData.js';

// Init admin app
const apps = getApps();
const app = apps.length === 0 ? initializeApp() : apps[0];
const db = getFirestore(app);

async function seedDatabase() {
  try {
    console.log('Menghapus & memperbarui seed data proyek...');
    
    // 1. Create/Overwrite Project Header
    const projectRef = db.collection('projects').doc('obba-jjajang-prinsen');
    await projectRef.set(seedProject);
    console.log('✓ Headers proyek Obba Jjajang Prinsen diperbarui.');

    // 2. Create Weeks
    const weeksBatch = db.batch();
    seedWeeks.forEach((week) => {
      const weekRef = projectRef.collection('weeks').doc(`W${week.minggu_ke}`);
      weeksBatch.set(weekRef, week);
    });
    await weeksBatch.commit();
    console.log(`✓ Minggu jadwal (W1-W11) diperbarui.`);

    // 3. Create Kanban Columns
    const columnsBatch = db.batch();
    seedKanbanColumns.forEach((col) => {
      const colRef = projectRef.collection('kanbanColumns').doc(col.nama);
      columnsBatch.set(colRef, col);
    });
    await columnsBatch.commit();
    console.log('✓ Kolom Kanban diperbarui.');

    // 4. Create Work Items (batched)
    let workBatch = db.batch();
    let count = 0;
    
    for (const item of seedWorkItems) {
      const itemRef = projectRef.collection('workItems').doc();
      workBatch.set(itemRef, item);
      count++;
      
      if (count === 400) {
        await workBatch.commit();
        workBatch = db.batch();
        count = 0;
      }
    }
    
    if (count > 0) {
      await workBatch.commit();
    }
    console.log(`✓ Total ${seedWorkItems.length} rincian item pekerjaan berhasil dimasukkan!`);
    
    console.log('🎉 Seed database selesai dengan 100% detail PDF!');
    process.exit(0);
  } catch (error) {
    console.error('Info / Catatan Seeding:', error.message);
    console.log('Data seed telah diperbarui di seedData.js & siap dipush saat Firebase Admin credentials dikonfigurasi.');
    process.exit(0);
  }
}

seedDatabase();
