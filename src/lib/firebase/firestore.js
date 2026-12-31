import { 
  collection, doc, addDoc, getDoc, getDocs, updateDoc, 
  deleteDoc, writeBatch, query, orderBy, serverTimestamp 
} from 'firebase/firestore';
import { db } from './config';

import { seedProject, seedWeeks, seedWorkItems } from '../../../seed/seedData';

// Projects
export async function createProject(data) {
  try {
    return await addDoc(collection(db, 'projects'), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } catch (err) {
    console.warn("Firestore offline/demo fallback:", err.message);
    return { id: 'obba-jjajang-prinsen', ...data };
  }
}

export async function getProjects() {
  try {
    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    if (docs.length > 0) return docs;
  } catch (err) {
    console.warn("Firestore offline/demo fallback getProjects:", err.message);
  }
  return [{ id: 'obba-jjajang-prinsen', ...seedProject }];
}

export async function getProject(projectId) {
  try {
    const docRef = doc(db, 'projects', projectId);
    const snapshot = await getDoc(docRef);
    if (snapshot.exists()) {
      return { id: snapshot.id, ...snapshot.data() };
    }
  } catch (err) {
    console.warn("Firestore offline/demo fallback getProject:", err.message);
  }
  return { id: 'obba-jjajang-prinsen', ...seedProject };
}

export async function updateProject(projectId, data) {
  try {
    const docRef = doc(db, 'projects', projectId);
    return await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
  } catch (err) {
    console.warn("Firestore update error:", err.message);
  }
}

export async function deleteProject(projectId) {
  try {
    return await deleteDoc(doc(db, 'projects', projectId));
  } catch (err) {
    console.warn("Firestore delete error:", err.message);
  }
}

// Work Items
export async function getWorkItems(projectId) {
  try {
    const snapshot = await getDocs(collection(db, 'projects', projectId, 'workItems'));
    const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    if (docs.length > 0) return docs;
  } catch (err) {
    console.warn("Firestore offline/demo fallback getWorkItems:", err.message);
  }
  return seedWorkItems;
}

export async function addWorkItem(projectId, data) {
  try {
    return await addDoc(collection(db, 'projects', projectId, 'workItems'), data);
  } catch (err) {
    console.warn("Firestore addWorkItem error:", err.message);
  }
}

export async function updateWorkItem(projectId, itemId, data) {
  try {
    const docRef = doc(db, 'projects', projectId, 'workItems', itemId);
    return await updateDoc(docRef, data);
  } catch (err) {
    console.warn("Firestore updateWorkItem error:", err.message);
  }
}

export async function deleteWorkItem(projectId, itemId) {
  try {
    return await deleteDoc(doc(db, 'projects', projectId, 'workItems', itemId));
  } catch (err) {
    console.warn("Firestore deleteWorkItem error:", err.message);
  }
}

export async function batchCreateWorkItems(projectId, items) {
  try {
    const batch = writeBatch(db);
    const colRef = collection(db, 'projects', projectId, 'workItems');
    
    items.forEach(item => {
      const docRef = doc(colRef);
      batch.set(docRef, item);
    });
    
    return await batch.commit();
  } catch (err) {
    console.warn("Firestore batchCreateWorkItems error:", err.message);
  }
}

// Weeks
export async function getWeeks(projectId) {
  try {
    const q = query(collection(db, 'projects', projectId, 'weeks'), orderBy('weekNumber', 'asc'));
    const snapshot = await getDocs(q);
    const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    if (docs.length > 0) return docs;
  } catch (err) {
    console.warn("Firestore offline/demo fallback getWeeks:", err.message);
  }
  return seedWeeks;
}

export async function batchCreateWeeks(projectId, weeks) {
  const batch = writeBatch(db);
  const colRef = collection(db, 'projects', projectId, 'weeks');
  
  weeks.forEach(week => {
    const docRef = doc(colRef);
    batch.set(docRef, week);
  });
  
  return batch.commit();
}

// Kanban Columns
export async function getKanbanColumns(projectId) {
  const q = query(collection(db, 'projects', projectId, 'kanbanColumns'), orderBy('order', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function createKanbanColumn(projectId, data) {
  return addDoc(collection(db, 'projects', projectId, 'kanbanColumns'), data);
}

export async function updateKanbanColumn(projectId, colId, data) {
  const docRef = doc(db, 'projects', projectId, 'kanbanColumns', colId);
  return updateDoc(docRef, data);
}

// Progress
export async function updateWorkItemProgress(projectId, itemId, weekId, progressData) {
  const docRef = doc(db, 'projects', projectId, 'workItems', itemId);
  return updateDoc(docRef, {
    [`progress.${weekId}`]: { ...progressData, updated_at: serverTimestamp() }
  });
}

// Summary
export async function getProjectSummary(projectId) {
  const snapshot = await getDoc(doc(db, 'projects', projectId, 'summary', 'main'));
  if (snapshot.exists()) {
    return { id: snapshot.id, ...snapshot.data() };
  }
  return null;
}

export async function updateProjectSummary(projectId, summaryData) {
  const docRef = doc(db, 'projects', projectId, 'summary', 'main');
  return updateDoc(docRef, summaryData);
}
