'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useT } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Dumbbell, ArrowRight, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const { t } = useT();
  const router = useRouter();
  const [email, setEmail] = useState('marina@example.com');
  const [password, setPassword] = useState('demo1234');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/app/treino');
  };

  return (
    <div className="min-h-[100dvh] bg-bg flex flex-col">
      <div className="absolute inset-x-0 top-0 h-[500px] bg-mesh-loan opacity-40 pointer-events-none" />
      <div className="absolute inset-0 grain pointer-events-none" />

      <header className="relative z-10 px-5 sm:px-10 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-xl bg-loan flex items-center justify-center shadow-glow">
            <Dumbbell size={18} className="text-white" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Loan's App</span>
        </Link>
        <LanguageSwitcher />
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mb-2">
              {t.auth.loginTitle}
            </h1>
            <p className="text-sm text-ink-dim">{t.auth.loginSub}</p>
          </div>

          <form onSubmit={submit} className="space-y-3">
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-dim pointer-events-none"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth.email}
                className="w-full h-12 pl-11 pr-4 rounded-xl bg-bg-elevated border border-line text-sm text-ink placeholder:text-ink-mute focus:outline-none focus:border-loan/50 focus:bg-bg-card transition-colors"
              />
            </div>

            <div className="relative">
              <Lock
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-dim pointer-events-none"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.auth.password}
                className="w-full h-12 pl-11 pr-4 rounded-xl bg-bg-elevated border border-line text-sm text-ink placeholder:text-ink-mute focus:outline-none focus:border-loan/50 focus:bg-bg-card transition-colors"
              />
            </div>

            <Button type="submit" size="lg" className="w-full !h-12">
              {t.auth.submit}
              <ArrowRight size={16} />
            </Button>
          </form>

          <div className="mt-5 p-3 rounded-xl bg-loan/5 border border-loan/20 text-center">
            <p className="text-[11px] text-loan-tint">{t.auth.demoNote}</p>
          </div>

          <p className="mt-6 text-center text-xs text-ink-dim">
            <a href="#" className="hover:text-loan-bright transition-colors">
              {t.auth.forgot}
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
