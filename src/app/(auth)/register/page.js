'use client';
import { useState } from 'react';
import Link from 'next/link';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { UserPlus } from 'lucide-react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Viewer'
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Add registration logic here
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col items-center mb-6">
        <h1 className="text-2xl font-bold text-foreground">Registrasi Pengguna Baru</h1>
        <p className="text-text-muted mt-2 text-sm text-center">
          Catatan: Hanya Admin yang dapat mendaftarkan dan memvalidasi pengguna baru.
        </p>
      </div>

      <Card className="p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Nama Lengkap"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="John Doe"
            required
          />

          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="nama@perusahaan.com"
            required
          />

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-sm font-medium text-text-muted">Role Pengguna</label>
            <select 
              className="w-full bg-sidebar border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-smooth appearance-none"
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
            >
              <option value="PM">Project Manager</option>
              <option value="Site Manager">Site Manager</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>

          <Input
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            placeholder="••••••••"
            required
          />

          <Input
            label="Konfirmasi Password"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            placeholder="••••••••"
            required
          />

          <Button 
            type="submit" 
            fullWidth 
            loading={isLoading}
            icon={<UserPlus className="w-4 h-4" />}
            className="mt-4"
          >
            Daftarkan Pengguna
          </Button>

          <div className="text-center mt-4">
            <Link href="/login" className="text-sm text-text-muted hover:text-foreground transition-smooth">
              Kembali ke Halaman Login
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
