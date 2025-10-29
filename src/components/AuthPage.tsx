import { useState } from 'react';
import { supabase } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface AuthPageProps {
  onBack: () => void;
}

export function AuthPage({ onBack }: AuthPageProps) {
  const [activeTab, setActiveTab] = useState<'signup' | 'signin'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;

      // Clear form
      setEmail('');
      setPassword('');
    } catch (err: any) {
      console.error('Sign in error:', err);
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate password match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d5e79357/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email, password, name }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to sign up');
      }

      // Auto sign in after signup
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;

      // Clear form
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setName('');
    } catch (err: any) {
      console.error('Sign up error:', err);
      setError(err.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (tab: 'signup' | 'signin') => {
    setActiveTab(tab);
    setError('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setName('');
  };

  return (
    <div className="w-full max-w-7xl grid lg:grid-cols-2 min-h-screen">
      {/* Left Side - Form */}
      <div className="bg-white dark:bg-gray-900 px-8 lg:px-16 py-12 flex flex-col">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-8 text-gray-600 dark:text-gray-400 self-start -ml-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <div className="flex-1 flex flex-col justify-center max-w-md">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-900 dark:text-white">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className="text-xl text-gray-900 dark:text-white">Sheria Wise</span>
          </div>

          {/* Sign Up Form */}
          {activeTab === 'signup' && (
            <div>
              <div className="mb-6">
                <h1 className="text-3xl text-gray-900 dark:text-white mb-2">Create an Account</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchTab('signin')}
                    className="text-gray-900 dark:text-white underline hover:no-underline"
                  >
                    Sign in
                  </button>
                </p>
              </div>

              <form onSubmit={handleSignUp} className="space-y-5">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <label htmlFor="signup-name" className="text-sm text-gray-900 dark:text-white">
                    Full Name
                  </label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="h-11 border-gray-300 dark:border-gray-600"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="signup-email" className="text-sm text-gray-900 dark:text-white">
                    Email Address
                  </label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 border-gray-300 dark:border-gray-600"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="signup-password" className="text-sm text-gray-900 dark:text-white">
                    Password
                  </label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="h-11 border-gray-300 dark:border-gray-600"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="confirm-password" className="text-sm text-gray-900 dark:text-white">
                    Confirm Password
                  </label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                    className="h-11 border-gray-300 dark:border-gray-600"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-11 bg-slate-600 hover:bg-slate-700 text-white mt-6" 
                  disabled={loading}
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                </Button>
              </form>
            </div>
          )}

          {/* Sign In Form */}
          {activeTab === 'signin' && (
            <div>
              <div className="mb-6">
                <h1 className="text-3xl text-gray-900 dark:text-white mb-2">Welcome Back</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchTab('signup')}
                    className="text-gray-900 dark:text-white underline hover:no-underline"
                  >
                    Sign up
                  </button>
                </p>
              </div>

              <form onSubmit={handleSignIn} className="space-y-5">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <label htmlFor="signin-email" className="text-sm text-gray-900 dark:text-white">
                    Email Address
                  </label>
                  <Input
                    id="signin-email"
                    type="email"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 border-gray-300 dark:border-gray-600"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="signin-password" className="text-sm text-gray-900 dark:text-white">
                    Password
                  </label>
                  <Input
                    id="signin-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 border-gray-300 dark:border-gray-600"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-11 bg-slate-600 hover:bg-slate-700 text-white mt-6" 
                  disabled={loading}
                >
                  {loading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>
            </div>
          )}

          <div className="mt-8 text-xs text-gray-500 dark:text-gray-400">
            <p>
              This is an educational tool for understanding Kenyan law.
              <br />
              Not a substitute for professional legal advice.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Welcome Message */}
      <div className="hidden lg:flex bg-[#d4f5ed] dark:bg-teal-900/20 items-center justify-center px-16">
        <div className="max-w-md">
          <h2 className="text-5xl text-gray-900 dark:text-white mb-4">
            {activeTab === 'signup' ? 'Welcome.' : 'Welcome Back.'}
          </h2>
          <p className="text-gray-800 dark:text-gray-300 leading-relaxed">
            {activeTab === 'signup' 
              ? 'Sign up and get instant access to understand Kenyan laws in a way that is clear to you.'
              : 'Sign in to continue your journey in understanding Kenyan law and the Constitution.'
            }
          </p>
        </div>
      </div>
    </div>
  );
}
