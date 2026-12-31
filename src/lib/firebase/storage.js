import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './config';

/**
 * Upload a file to Firebase Storage
 * @param {string} projectId 
 * @param {File} file 
 * @param {string} path 
 * @returns {Promise<string>} Download URL
 */
export async function uploadFile(projectId, file, path) {
  const storageRef = ref(storage, `projects/${projectId}/${path}/${file.name}`);
  const snapshot = await uploadBytes(storageRef, file);
  return getDownloadURL(snapshot.ref);
}

/**
 * Get download URL for a file
 * @param {string} path 
 * @returns {Promise<string>}
 */
export async function getFileUrl(path) {
  const storageRef = ref(storage, path);
  return getDownloadURL(storageRef);
}

/**
 * Delete a file from Firebase Storage
 * @param {string} path 
 * @returns {Promise<void>}
 */
export async function deleteFile(path) {
  const storageRef = ref(storage, path);
  return deleteObject(storageRef);
}

/**
 * Upload a project source file (e.g. PDF/Excel)
 * @param {string} projectId 
 * @param {File} file 
 * @returns {Promise<string>}
 */
export async function uploadProjectFile(projectId, file) {
  return uploadFile(projectId, file, 'source_files');
}

/**
 * Upload a progress photo
 * @param {string} projectId 
 * @param {string} itemId 
 * @param {File} file 
 * @returns {Promise<string>}
 */
export async function uploadProgressPhoto(projectId, itemId, file) {
  return uploadFile(projectId, file, `progress_photos/${itemId}`);
}
