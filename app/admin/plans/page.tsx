'use client';

import { useT } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Check, ExternalLink, Copy } from 'lucide-react';

export default function AdminPlansPage() {
  const { t } = useT();

  const features = [
    'Treinos personalizados ilimitados',
    'Plano alimentar com macros',
    'Check shape mensal (vista frontal/lateral/traseira)',
    'Feed do coach + comunidade',
    'Histórico completo de progresso',
    'Suporte direto com seu coach'
  ];

  function copy(text: string) {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(text);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-semibold tracking-tight">{t.admin.nav.plans}</h1>
        <p className="text-sm text-ink-dim mt-1">
          Catálogo de assinaturas — sincronizado com Stripe
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pro plan card */}
        <div className="lg:col-span-2 rounded-2xl border border-loan/30 bg-gradient-to-br from-loan/8 via-surface/40 to-surface/40 p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-loan/15 blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <span className="inline-block text-[11px] uppercase tracking-wider text-loan-bright font-semibold px-2 py-0.5 rounded-full bg-loan/10 border border-loan/30 mb-3">
                  Atual · Padrão
                </span>
                <h2 className="font-display text-2xl font-semibold">Loan's Pro</h2>
                <p className="text-sm text-ink-dim mt-1">
                  Acesso completo ao app, planos e coach
                </p>
              </div>
              <div className="text-right">
                <div className="font-display text-4xl font-semibold tracking-tight">
                  $100<span className="text-base text-ink-dim font-normal">/mês</span>
                </div>
                <div className="text-xs text-ink-faint mt-1">USD · cancele quando quiser</div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5 mt-6">
              {features.map((f) => (
                <div key={f} className="flex items-start gap-2.5 text-sm text-ink-dim">
                  <Check size={14} className="text-loan-bright mt-1 shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              <Button variant="secondary" size="sm">
                Editar plano
              </Button>
              <Button variant="ghost" size="sm">
                <ExternalLink size={14} />
                Abrir no Stripe
              </Button>
            </div>
          </div>
        </div>

        {/* Stripe details */}
        <div className="rounded-2xl border border-line/60 bg-surface/40 p-5 space-y-4">
          <h3 className="font-display font-semibold tracking-tight">Stripe</h3>

          <div className="space-y-3 text-sm">
            <Field label="Product ID" value="prod_LoansAppPro" onCopy={copy} />
            <Field label="Price ID" value="price_1MoNthlyPro100Usd" onCopy={copy} />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-ink-faint mb-1">Status</div>
              <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-loan/15 text-loan-bright border border-loan/30 text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-loan-bright animate-pulse" />
                Live
              </div>
            </div>
            <div className="pt-3 mt-3 border-t border-line/40">
              <div className="text-[11px] uppercase tracking-wider text-ink-faint mb-1">Webhook</div>
              <code className="text-[11px] text-ink-dim break-all block bg-deep/60 p-2 rounded-lg border border-line/40">
                /api/stripe/webhook
              </code>
              <p className="text-[11px] text-ink-faint mt-2">
                Subscribe to: <span className="text-ink-dim">checkout.session.completed</span>,{' '}
                <span className="text-ink-dim">customer.subscription.updated</span>,{' '}
                <span className="text-ink-dim">invoice.payment_failed</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-line/50 bg-surface/20 p-5 text-sm text-ink-dim">
        <strong className="text-ink">Adicionar novo plano:</strong> create the product/price in
        Stripe → add the price ID to <code className="text-loan-bright">.env.local</code> →
        plan card auto-renders here.
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onCopy
}: {
  label: string;
  value: string;
  onCopy: (v: string) => void;
}) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-ink-faint mb-1">{label}</div>
      <div className="flex items-center gap-2">
        <code className="text-[11px] text-ink-dim font-mono flex-1 bg-deep/60 px-2 py-1.5 rounded-lg border border-line/40 truncate">
          {value}
        </code>
        <button
          onClick={() => onCopy(value)}
          className="p-1.5 rounded-lg hover:bg-line/40 text-ink-dim hover:text-ink transition"
          title="Copy"
        >
          <Copy size={13} />
        </button>
      </div>
    </div>
  );
}
