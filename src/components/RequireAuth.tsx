import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

type RequireAuthProps = {
  children: ReactNode;
};

export function RequireAuth({ children }: RequireAuthProps) {
  const [, setLocation] = useLocation();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLocation('/');
      return;
    }

    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) setIsChecking(false);
      else setLocation('/');
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) setIsChecking(false);
      else setLocation('/');
    });

    return () => listener.subscription.unsubscribe();
  }, [setLocation]);

  if (isChecking) {
    return <main className="auth-shell"><p className="auth-message">Проверяем вход…</p></main>;
  }

  return children;
}
