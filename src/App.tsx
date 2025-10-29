import { useState, useEffect } from 'react';
import { supabase } from './utils/supabase/client';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { ChatInterface } from './components/ChatInterface';
import { ThemeProvider } from './utils/theme-provider';

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setShowAuth(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <ThemeProvider defaultTheme="light" storageKey="kenyan-law-theme">
      <div className="min-h-screen">
        {session ? (
          <ChatInterface session={session} onSignOut={handleSignOut} />
        ) : showAuth ? (
          <AuthPage onBack={() => setShowAuth(false)} />
        ) : (
          <LandingPage onGetStarted={() => setShowAuth(true)} />
        )}
      </div>
    </ThemeProvider>
  );
}