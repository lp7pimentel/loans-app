'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useT } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Dumbbell, ChevronLeft, Lock, Check, Loader2 } from 'lucide-react';

export default function CheckoutPage() {
  const { t } = useT();
  const [loading, setLoading] = useState(false);

  const pay = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/stripe/checkout', { method: 'POST' });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Stripe não configurado. Veja o README para configuração.');
        setLoading(false);
      }
    } catch (e) {
      alert('Erro ao iniciar checkout');
      setLoading(false);
    }
  };

  const features = [
    'Treinos personalizados ilimitados',
    'Plano alimentar com macros',
    'Check Shape mensal',
    'Feed da sua comunidade',
    'Cancele quando quiser'
  ];

  return (
    <div className="min-h-[100dvh] bg-bg relative overflow-x-hidden">
      <div className="absolute inset-x-0 top-0 h-[600px] bg-mesh-loan opacity-40 pointer-events-none" />
      <div className="absolute inset-0 grain pointer-events-none" />

      <header className="relative z-10 px-5 sm:px-10 py-5 flex items-center justify-between max-w-3xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-dim hover:text-ink transition-colors">
          <ChevronLeft size={16} />
          Voltar
        </Link>
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-xl bg-loan flex items-center justify-center shadow-glow">
            <Dumbbell size={18} className="text-white" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Loan's App</span>
        </Link>
        <LanguageSwitcher />
      </header>

      <main className="relative z-10 px-5 py-10 max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mb-2">
            {t.checkout.title}
          </h1>
          <p className="text-sm text-ink-dim">{t.checkout.sub}</p>
        </div>

        <div className="rounded-3xl bg-bg-elevated border border-loan/30 p-6 sm:p-7 mb-5 shadow-glow relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-44 h-44 bg-loan/15 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-baseline justify-between pb-5 mb-5 border-b border-line/40">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-loan-bright mb-1">
                  {t.checkout.summary}
                </p>
                <p className="font-display text-lg font-semibold">{t.checkout.plan}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-3xl font-semibold tabular-nums leading-none">
                  $100
                </p>
                <p className="text-xs text-ink-dim mt-0.5">/mês</p>
              </div>
            </div>

            <ul className="space-y-2.5 mb-5">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <Check size={16} className="text-loan-bright mt-0.5 shrink-0" />
                  <span className="text-ink">{f}</span>
                </li>
              ))}
            </ul>

            <div className="text-[11px] text-ink-dim space-y-1 pb-5 mb-5 border-b border-line/40">
              <p>{t.checkout.tax}</p>
            </div>

            <div className="flex items-baseline justify-between mb-5">
              <span className="text-sm text-ink-dim">{t.checkout.total}</span>
              <span className="font-display text-2xl font-semibold tabular-nums">$100.00</span>
            </div>

            <Button onClick={pay} disabled={loading} size="lg" className="w-full">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Lock size={15} />}
              {loading ? 'Redirecionando...' : t.checkout.pay}
            </Button>

            <p className="text-[11px] text-center text-ink-dim mt-4">{t.checkout.cancel}</p>
          </div>
        </div>

        <p className="text-[11px] text-center text-ink-mute inline-flex items-center gap-1.5 w-full justify-center">
          <Lock size={11} />
          {t.checkout.secured}
        </p>
      </main>
    </div>
  );
}
