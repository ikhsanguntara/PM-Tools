'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { LayoutDashboard, LogIn } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (login) {
        await login(username, password);
      }
      router.push('/dashboard');
    } catch (err) {
      setError(err.message || 'Gagal masuk. Periksa kembali username dan password Anda.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col items-center mb-8">
        <div className="w-16 h-16 bg-sidebar rounded-2xl flex items-center justify-center mb-4 shadow-lg border border-border">
          <LayoutDashboard className="w-8 h-8 text-accent-orange" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">Selamat Datang</h1>
        <p className="text-text-muted mt-2">Masuk ke sistem manajemen proyek</p>
      </div>

      <Card className="p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {error && (
            <div className="p-3 bg-danger/10 border border-danger/20 rounded-lg text-sm text-danger text-center">
              {error}
            </div>
          )}

          <div className="p-3 bg-accent-blue/10 border border-accent-blue/20 rounded-lg text-xs text-blue-300 flex items-center justify-between">
            <span>Akses Demo:</span>
            <span className="font-mono bg-sidebar px-2 py-0.5 rounded border border-border text-foreground">admin / 123456</span>
          </div>

          <Input
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
            required
          />

          <div className="flex flex-col gap-1">
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="123456"
              required
            />
            <div className="flex justify-end mt-1">
              <Link href="/forgot-password" className="text-xs text-accent-blue hover:underline">
                Lupa Password?
              </Link>
            </div>
          </div>

          <Button 
            type="submit" 
            fullWidth 
            loading={isLoading}
            icon={<LogIn className="w-4 h-4" />}
            className="mt-2"
          >
            Masuk
          </Button>
          
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-border"></div>
            <span className="flex-shrink-0 mx-4 text-text-muted text-xs">atau</span>
            <div className="flex-grow border-t border-border"></div>
          </div>

          <Button 
            type="button" 
            variant="secondary" 
            fullWidth 
            onClick={() => {/* Implement Google Auth */}}
          >
            <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Masuk dengan Google
          </Button>
        </form>
      </Card>
    </div>
  );
}
