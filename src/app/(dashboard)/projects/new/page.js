'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Alert from '@/components/ui/Alert';

export default function NewProject() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    client: '',
    contractor: '',
    startDate: '',
    endDate: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock save
    setTimeout(() => {
      setIsSubmitting(false);
      // Redirect to the new project ID (mocked as 'new-123')
      router.push('/projects/new-123');
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/projects" className="p-2 rounded-lg hover:bg-sidebar text-text-muted hover:text-foreground transition-smooth">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Buat Proyek Baru</h1>
          <p className="text-text-muted text-sm mt-1">Masukkan informasi dasar proyek konstruksi.</p>
        </div>
      </div>

      <Alert type="info" title="Tips">
        Anda juga dapat mengimpor data proyek beserta rincian item pekerjaan langsung dari file Excel (RAB). 
        <Link href="/import" className="ml-1 font-semibold underline hover:text-accent-blue">Impor sekarang</Link>
      </Alert>

      <Card className="p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input 
                label="Nama Proyek *"
                placeholder="Contoh: Pembangunan Gedung Perkantoran Sudirman"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            
            <div className="md:col-span-2">
              <Input 
                label="Lokasi Proyek"
                placeholder="Alamat lengkap atau nama kota"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <Input 
              label="Klien (Pemilik Proyek)"
              placeholder="Nama klien atau instansi"
              value={formData.client}
              onChange={(e) => setFormData({...formData, client: e.target.value})}
            />

            <Input 
              label="Kontraktor Utama"
              placeholder="Nama perusahaan kontraktor"
              value={formData.contractor}
              onChange={(e) => setFormData({...formData, contractor: e.target.value})}
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Kategori Proyek</label>
              <select 
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:ring-1 focus:ring-accent-blue focus:border-accent-blue outline-none"
                value={formData.category || 'Retail'}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                {['Retail', 'Residential', 'Clinic', 'Sport', 'Restaurant'].map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Tipe / Ukuran Proyek</label>
              <select 
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:ring-1 focus:ring-accent-blue focus:border-accent-blue outline-none"
                value={formData.projectType || '<100 sqm'}
                onChange={(e) => setFormData({...formData, projectType: e.target.value})}
              >
                {['<100 sqm', '100-200 sqm', '>200 sqm'].map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <Input 
              label="Tanggal Mulai *"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              required
            />

            <Input 
              label="Tanggal Selesai Target *"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              required
            />
          </div>

          <div className="pt-6 border-t border-border flex items-center justify-end gap-3">
            <Link href="/projects">
              <Button type="button" variant="ghost">Batal</Button>
            </Link>
            <Link href="/import">
              <Button type="button" variant="secondary" icon={<Upload className="w-4 h-4" />}>
                Impor dari File
              </Button>
            </Link>
            <Button type="submit" loading={isSubmitting} icon={<Save className="w-4 h-4" />}>
              Simpan & Lanjutkan
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
