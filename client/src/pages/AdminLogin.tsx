import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Admin Login Page - Modern Casual Food Design
 * Authenticates admin users via Firebase Auth
 */

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Store auth token in localStorage
      const token = await userCredential.user.getIdToken();
      localStorage.setItem('lanchao_admin_token', token);
      localStorage.setItem('lanchao_admin_email', userCredential.user.email || '');
      
      toast.success('Login realizado com sucesso!');
      window.location.href = '/admin/dashboard';
    } catch (err) {
      let errorMessage = 'Erro ao fazer login';
      
      if (err instanceof Error) {
        if (err.message.includes('auth/user-not-found')) {
          errorMessage = 'Usuário não encontrado';
        } else if (err.message.includes('auth/wrong-password')) {
          errorMessage = 'Senha incorreta';
        } else if (err.message.includes('auth/invalid-email')) {
          errorMessage = 'Email inválido';
        } else {
          errorMessage = err.message;
        }
      }
      
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">👨‍🍳</div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Lanchão Admin</h1>
          <p className="text-muted-foreground">Painel de Administração</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email */}
          <div>
            <Label htmlFor="email" className="text-foreground font-semibold">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2"
              required
            />
          </div>

          {/* Password */}
          <div>
            <Label htmlFor="password" className="text-foreground font-semibold">
              Senha
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2"
              required
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-6 text-lg font-semibold"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Entrando...
              </>
            ) : (
              'Entrar'
            )}
          </Button>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          © 2026 Lanchão - Painel Administrativo
        </p>
      </Card>
    </div>
  );
}
