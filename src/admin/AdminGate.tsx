import { motion } from 'framer-motion';
import { ArrowLeft, KeyRound, Lock, Mail, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import { AdminLayout } from './AdminLayout';

interface AdminGateProps {
  onBackToStore: () => void;
}

const SESSION_KEY = 'elias-admin-session-v1';
const DEMO_EMAIL = 'admin@padariaelias.com.br';
const DEMO_PASS = 'elias2026';

export function AdminGate({ onBackToStore }: AdminGateProps) {
  const { content } = useSiteContent();
  const [authenticated, setAuthenticated] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASS);
  const [error, setError] = useState('');

  const completeLogin = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // ignore
    }
    setError('');
    setAuthenticated(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === DEMO_EMAIL &&
      password.trim() === DEMO_PASS
    ) {
      completeLogin();
      return;
    }
    setError(
      'Credenciais inválidas. Utilize o e-mail e a senha de acesso exibidos abaixo.'
    );
  };

  const handleLogout = () => {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setAuthenticated(false);
  };

  if (authenticated) {
    return (
      <AdminLayout
        onBackToStore={onBackToStore}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#FAF6F0] text-[#1B1410] flex flex-col justify-between p-4 sm:p-6">
      <div className="max-w-5xl w-full mx-auto pt-2">
        <button
          type="button"
          onClick={onBackToStore}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] text-sm font-semibold text-[#1B1410] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
          <span>Voltar para a loja</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
        className="w-full max-w-md mx-auto my-8"
      >
        <div className="p-2 rounded-[2rem] bg-[#F3ECE2] ring-1 ring-[#E8DFD3] shadow-[0_28px_64px_-22px_rgba(27,20,16,0.16)]">
          <div className="rounded-[1.6rem] bg-[#FFFFFF] border border-[#E8DFD3] p-7 sm:p-9">
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#1B1410] text-[#FAF6F0] mx-auto flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#D9822B]" strokeWidth={1.5} />
              </div>
              <p className="mt-4 font-display text-3xl font-semibold tracking-[0.14em] text-[#1B1410]">
                {content.location.brandName}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#66584F]">
                Painel Administrativo
              </p>
              <p className="mt-3 text-sm text-[#66584F]">
                Gerencie pedidos, cardápio, fornadas ao vivo e edite todo o
                conteúdo da landing page em tempo real.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="admin-email"
                  className="text-xs font-semibold text-[#1B1410]"
                >
                  E-mail administrativo
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 text-[#66584F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.5}
                  />
                  <input
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    required
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410] focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="admin-password"
                  className="text-xs font-semibold text-[#1B1410]"
                >
                  Senha de acesso
                </label>
                <div className="relative">
                  <KeyRound
                    className="w-4 h-4 text-[#66584F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.5}
                  />
                  <input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    required
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410] focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-[#A45622]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-sm font-semibold shadow-[0_12px_24px_-8px_rgba(194,109,50,0.48)] transition-all active:scale-[0.98] cursor-pointer"
              >
                Entrar no Painel
              </button>
            </form>

            {/* Demo credentials helper box */}
            <div className="mt-6 rounded-2xl bg-[#F3ECE2]/85 border border-[#E8DFD3] p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1B1410]">
                <Sparkles className="w-3.5 h-3.5 text-accent-primary" strokeWidth={1.6} />
                <span>Acesso de demonstração preenchido</span>
              </div>
              <div className="text-xs text-[#66584F] space-y-0.5 font-mono">
                <p>E-mail: {DEMO_EMAIL}</p>
                <p>Senha: {DEMO_PASS}</p>
              </div>
              <button
                type="button"
                onClick={completeLogin}
                className="w-full min-h-[38px] rounded-full bg-[#1B1410] hover:bg-[#32261F] text-[#FAF6F0] text-xs font-semibold transition-colors cursor-pointer"
              >
                Entrar com acesso rápido
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <p className="text-center text-xs text-[#66584F] pb-2">
        {content.location.brandName} · Gestão Editorial e Operacional
      </p>
    </div>
  );
}
