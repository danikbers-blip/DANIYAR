import { Auth } from '../components/Auth';

type AuthPageProps = {
  mode: 'signin' | 'signup';
};

export function AuthPage({ mode }: AuthPageProps) {
  return (
    <main className="auth-shell">
      <div className="auth-glow" />
      <Auth mode={mode} />
    </main>
  );
}
