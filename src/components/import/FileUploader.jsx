'use client';

import React, { useCallback, useState } from 'react';
import { UploadCloud, File, X, CheckCircle } from 'lucide-react';

export default function FileUploader({ onFileSelected, accept = ".pdf,.xlsx,.xls,.csv", maxSize = 10 * 1024 * 1024 }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const processFile = (file) => {
    if (!file) return;
    setError('');
    
    // Check size
    if (file.size > maxSize) {
      setError(`Ukuran file terlalu besar. Maksimal ${maxSize / (1024 * 1024)}MB`);
      return;
    }
    
    // Check type roughly based on extension
    const name = file.name.toLowerCase();
    const allowed = accept.split(',').map(a => a.trim());
    const isValid = allowed.some(ext => name.endsWith(ext));
    
    if (!isValid) {
      setError(`Format file tidak didukung. Gunakan: ${accept}`);
      return;
    }

    setSelectedFile(file);
    if (onFileSelected) {
      onFileSelected(file);
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, [accept, maxSize, onFileSelected]);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (onFileSelected) onFileSelected(null);
    // Reset file input
    const el = document.getElementById("file-upload");
    if(el) el.value = "";
  };

  return (
    <div className="w-full">
      {!selectedFile ? (
        <label 
          className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 ease-in-out ${
            dragActive ? 'border-blue-500 bg-blue-500/10 scale-[1.02]' : 'border-slate-600 bg-slate-800/50 hover:bg-slate-700/50 hover:border-slate-500'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
            <div className={`p-4 rounded-full mb-4 ${dragActive ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-700/50 text-slate-400'}`}>
              <UploadCloud size={32} />
            </div>
            <p className="mb-2 text-sm text-slate-300">
              <span className="font-semibold text-blue-400">Klik untuk upload</span> atau drag and drop
            </p>
            <p className="text-xs text-slate-500">
              Mendukung {accept} (Max: {maxSize / (1024 * 1024)}MB)
            </p>
          </div>
          <input 
            id="file-upload" 
            type="file" 
            className="hidden" 
            accept={accept} 
            onChange={handleChange} 
          />
        </label>
      ) : (
        <div className="flex items-center justify-between p-4 bg-slate-800 border border-blue-500/30 rounded-xl">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-blue-500/20 text-blue-400 rounded-lg shrink-0">
              <File size={24} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-200 truncate pr-4">{selectedFile.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-slate-500">
                  {(selectedFile.size / 1024).toFixed(1)} KB
                </span>
                <span className="flex items-center gap-1 text-xs text-green-400">
                  <CheckCircle size={12} /> Siap diproses
                </span>
              </div>
            </div>
          </div>
          <button 
            onClick={removeFile}
            className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors shrink-0"
            title="Hapus file"
          >
            <X size={20} />
          </button>
        </div>
      )}

      {error && (
        <div className="mt-3 text-sm text-red-400 p-3 bg-red-400/10 rounded-lg border border-red-500/20">
          {error}
        </div>
      )}
    </div>
  );
}
