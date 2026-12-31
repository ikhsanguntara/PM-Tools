'use client';
import { useState } from 'react';
import Link from 'next/link';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Alert from '@/components/ui/Alert';
import { Send } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Add forgot password logic
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
    }, 1000);
  };

  return (
    <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col items-center mb-6">
        <h1 className="text-2xl font-bold text-foreground">Lupa Password</h1>
        <p className="text-text-muted mt-2 text-sm text-center">
          Masukkan email Anda dan kami akan mengirimkan link untuk mereset password.
        </p>
      </div>

      <Card className="p-8">
        {success ? (
          <div className="flex flex-col gap-4">
            <Alert type="success" title="Email Terkirim!">
              Silakan periksa kotak masuk (atau folder spam) email Anda untuk instruksi selanjutnya.
            </Alert>
            <Link href="/login" className="w-full">
              <Button fullWidth variant="secondary">Kembali ke Halaman Login</Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <Input
              label="Email Terdaftar"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@perusahaan.com"
              required
            />

            <Button 
              type="submit" 
              fullWidth 
              loading={isLoading}
              icon={<Send className="w-4 h-4" />}
            >
              Kirim Link Reset
            </Button>

            <div className="text-center">
              <Link href="/login" className="text-sm text-text-muted hover:text-foreground transition-smooth">
                Ingat password Anda? Masuk di sini
              </Link>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}
