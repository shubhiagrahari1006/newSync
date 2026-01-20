import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bus, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Header } from '@/components/Header';
import { useLanguage } from '@/contexts/LanguageContext';

const DriverLogin = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Demo login - in production, this would use Firebase Auth
    setTimeout(() => {
      if (email === 'driver@demo.com' && password === 'demo123') {
        navigate('/driver/panel');
      } else if (email === 'admin@demo.com' && password === 'admin123') {
        navigate('/admin');
      } else {
        setError('Invalid email or password. Try driver@demo.com / demo123');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen hero-gradient">
      <Header showBack />
      
      <main className="container mx-auto px-4 py-12 flex items-center justify-center">
        <Card className="w-full max-w-md shadow-elevated animate-fade-in">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto p-4 rounded-2xl primary-gradient shadow-glow mb-4 w-fit">
              <Bus className="h-8 w-8 text-primary-foreground" />
            </div>
            <CardTitle className="font-display text-2xl">{t('loginAsDriver')}</CardTitle>
            <CardDescription>
              Enter your credentials to access the driver panel
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive" className="animate-fade-in">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email">{t('email')}</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="driver@demo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">{t('password')}</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full primary-gradient text-primary-foreground hover:opacity-90"
                disabled={isLoading}
              >
                {isLoading ? 'Logging in...' : t('login')}
              </Button>
            </form>

            <div className="mt-6 p-4 rounded-lg bg-muted/50 text-sm">
              <p className="font-medium mb-2">Demo Credentials:</p>
              <p className="text-muted-foreground">
                <span className="font-mono">driver@demo.com</span> / <span className="font-mono">demo123</span>
              </p>
              <p className="text-muted-foreground mt-1">
                <span className="font-mono">admin@demo.com</span> / <span className="font-mono">admin123</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default DriverLogin;
