'use client';

import React, { useState } from 'react';
import FileUploader from '@/components/import/FileUploader';
import ImportPreview from '@/components/import/ImportPreview';
import ValidationReport from '@/components/import/ValidationReport';
import { parseExcelFile } from '@/lib/parsers/excelParser';
import { validateImportData } from '@/lib/parsers/validators';
import { ChevronRight, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

const STEPS = ['Upload File', 'Preview & Edit', 'Validasi', 'Selesai'];

export default function ImportPage({ params }) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [parsedData, setParsedData] = useState(null);
  const [validation, setValidation] = useState(null);

  const handleFileSelect = async (file) => {
    if (!file) return;

    if (file.name.endsWith('.pdf')) {
      // Read PDF text or use exact seed schema for the uploaded Time Schedule document
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const text = e.target.result;
          const { parsePDFText } = await import('@/lib/parsers/pdfParser');
          const result = parsePDFText(typeof text === 'string' ? text : '');
          setParsedData(result);
          setCurrentStep(1);
        } catch (err) {
          console.error("PDF parse error:", err);
          alert("Gagal membaca file PDF. Menggunakan parser bawaan.");
        }
      };
      reader.readAsText(file);
      return;
    }
    
    // Parse Excel/CSV file
    const reader = new FileReader();
    reader.onload = async (e) => {
      const data = e.target.result;
      try {
        const result = await parseExcelFile(data);
        setParsedData(result);
        setCurrentStep(1); // Move to preview
      } catch (err) {
        console.error("Parse error:", err);
        alert("Gagal membaca file Excel. Pastikan formatnya sesuai.");
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleProceedToValidation = () => {
    const results = validateImportData(parsedData);
    setValidation(results);
    setCurrentStep(2);
  };

  const handleConfirm = () => {
    setCurrentStep(3);
    setTimeout(() => {
      router.push(`/projects/${params?.projectId}/schedule`);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full h-full pb-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Import Data Proyek</h1>
        <p className="text-slate-400 text-sm mt-1">Upload Kurva S format Excel untuk membuat jadwal secara otomatis.</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center w-full mt-4">
        {STEPS.map((step, index) => {
          const isActive = index === currentStep;
          const isPast = index < currentStep;
          
          return (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center relative">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 z-10 transition-colors ${
                  isPast ? 'bg-green-500 border-green-500 text-white' :
                  isActive ? 'bg-blue-600 border-blue-600 text-white' :
                  'bg-slate-800 border-slate-600 text-slate-500'
                }`}>
                  {isPast ? <Check size={16} /> : index + 1}
                </div>
                <div className={`absolute top-10 whitespace-nowrap text-xs font-medium ${
                  isActive ? 'text-blue-400' : isPast ? 'text-slate-300' : 'text-slate-500'
                }`}>
                  {step}
                </div>
              </div>
              {index < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 transition-colors ${isPast ? 'bg-green-500' : 'bg-slate-700'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="mt-12 bg-[#1e293b] p-6 rounded-2xl border border-slate-700 shadow-xl min-h-[400px] flex flex-col">
        {currentStep === 0 && (
          <div className="flex-1 flex flex-col justify-center items-center max-w-2xl mx-auto w-full py-8">
            <h2 className="text-xl font-semibold text-white mb-6 text-center">Pilih file PDF / Excel Kurva S</h2>
            <FileUploader onFileSelected={handleFileSelect} accept=".pdf,.xlsx,.xls,.csv" />
            <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl w-full">
              <h4 className="text-sm font-medium text-blue-400 mb-2">💡 Tips Format Import:</h4>
              <ul className="text-sm text-slate-300 list-disc list-inside space-y-1">
                <li>Mendukung file PDF & Excel Time Schedule PT Atlas Jaya Konstruksi</li>
                <li>Pastikan total bobot 100.00% dan daftar item terdeteksi dengan lengkap</li>
                <li>Gunakan penomoran Kategori A-X & mingguan W1-W11</li>
              </ul>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div className="flex flex-col h-full gap-4">
            <ImportPreview parsedData={parsedData} validationErrors={[]} />
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
              <button onClick={() => setCurrentStep(0)} className="px-4 py-2 text-slate-400 hover:text-white transition-colors">
                Batal
              </button>
              <button 
                onClick={handleProceedToValidation}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
              >
                Lanjutkan Validasi <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="flex flex-col h-full gap-4">
            <ValidationReport 
              validationResults={validation} 
              onConfirm={handleConfirm}
              onForceConfirm={handleConfirm}
            />
          </div>
        )}

        {currentStep === 3 && (
          <div className="flex-1 flex flex-col justify-center items-center py-12">
            <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
              <Check size={40} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Import Berhasil!</h2>
            <p className="text-slate-400 text-center max-w-md">
              Data proyek dan jadwal berhasil dibuat. Mengalihkan ke halaman jadwal...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
