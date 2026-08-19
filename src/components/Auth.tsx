import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'wouter';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { SupabaseSetupMessage } from './SupabaseSetupMessage';

type AuthProps = {
  mode: 'signin' | 'signup';
};

export function Auth({ mode }: AuthProps) {
  const [, setLocation] = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) setLocation('/game');
    });
  }, [setLocation]);

  if (!isSupabaseConfigured) return <SupabaseSetupMessage />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');

    try {
      const result = mode === 'signup'
        ? await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { name: name.trim() },
              emailRedirectTo: window.location.origin,
            },
          })
        : await supabase.auth.signInWithPassword({ email, password });

      if (result.error) {
        setMessage(result.error.message);
      } else if (mode === 'signup' && result.data.session) {
        setLocation('/game');
      } else if (mode === 'signup') {
        setMessage('Аккаунт создан! Проверь почту, чтобы подтвердить email, а затем войди.');
      } else {
        setLocation('/game');
      }
    } catch {
      setMessage('Что-то пошло не так. Попробуй ещё раз.');
    } finally {
      setBusy(false);
    }
  }

  const isSignup = mode === 'signup';

  return (
    <section className="auth-card">
      <div className="auth-mark">◆</div>
      <p className="auth-kicker">ШЕСТЬ ГРАНЕЙ ЗНАНИЙ</p>
      <h1>{isSignup ? 'Создай аккаунт' : 'С возвращением!'}</h1>
      <p className="auth-intro">
        {isSignup ? 'Сохраняй прогресс и возвращайся к игре.' : 'Войди, чтобы продолжить игру.'}
      </p>

      <form onSubmit={handleSubmit} className="auth-form">
        {isSignup && (
          <label>
            Имя
            <input value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={50} autoComplete="name" required />
          </label>
        )}
        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
        </label>
        <label>
          Пароль
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={6} autoComplete={isSignup ? 'new-password' : 'current-password'} required />
        </label>
        <button type="submit" disabled={busy}>
          {busy ? 'Подожди…' : isSignup ? 'Зарегистрироваться' : 'Войти'}
        </button>
      </form>

      {message && <p className="auth-message" role="status">{message}</p>}
      <p className="auth-switch">
        {isSignup ? 'Уже есть аккаунт? ' : 'Нет аккаунта? '}
        <Link href={isSignup ? '/login' : '/register'}>{isSignup ? 'Войти' : 'Зарегистрироваться'}</Link>
      </p>
    </section>
  );
}
