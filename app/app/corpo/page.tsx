'use client';

import { useT } from '@/lib/i18n';
import { TopBar } from '@/components/app/top-bar';
import { Camera, Check, Calendar } from 'lucide-react';

export default function CorpoPage() {
  const { t } = useT();

  const tiles = [
    { key: 'front', label: t.app.corpo.front, sent: true },
    { key: 'side', label: t.app.corpo.side, sent: true },
    { key: 'back', label: t.app.corpo.back, sent: false }
  ];

  const progress = 80;

  return (
    <div className="px-5 pb-6">
      <TopBar title={t.app.corpo.title} back="/app/treino" />

      {/* Hero progress card */}
      <div className="rounded-3xl bg-gradient-to-br from-loan/15 via-loan/5 to-transparent border border-loan/30 p-6 mb-5 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-44 h-44 bg-loan/15 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-baseline justify-between mb-1">
            <p className="text-[11px] uppercase tracking-wider text-loan-bright font-medium">
              {t.app.corpo.checkMensal}
            </p>
            <span className="font-display text-3xl font-semibold tabular-nums text-loan-bright leading-none">
              {progress}%
            </span>
          </div>
          <h2 className="font-display text-2xl font-semibold tracking-tight mb-3">
            {t.app.corpo.checkShape}
          </h2>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-gradient-to-r from-loan via-loan-bright to-loan-tint rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-ink-dim inline-flex items-center gap-1.5">
            <Calendar size={12} className="text-loan-bright" />
            {t.app.corpo.daysLeft}
          </p>
        </div>
      </div>

      {/* Upload tiles */}
      <div className="space-y-3">
        {tiles.map((tile) => (
          <button
            key={tile.key}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-bg-elevated/60 border border-line/50 hover:border-loan/30 transition-all text-left"
          >
            <div
              className={`h-16 w-16 rounded-xl flex items-center justify-center shrink-0 ${
                tile.sent
                  ? 'bg-loan/15 border border-loan/30'
                  : 'bg-bg-card border border-line border-dashed'
              }`}
            >
              {tile.sent ? (
                <Check size={22} className="text-loan-bright" strokeWidth={2.5} />
              ) : (
                <Camera size={22} className="text-ink-dim" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{tile.label}</p>
              <p className="text-[11px] text-ink-dim mt-0.5">
                {tile.sent ? t.app.corpo.sent : t.app.corpo.pending}
              </p>
            </div>
            {tile.sent && (
              <span className="text-[10px] uppercase tracking-wider text-loan-bright font-medium px-2 py-1 rounded-full bg-loan/10 border border-loan/20">
                ok
              </span>
            )}
          </button>
        ))}
      </div>

      {/* History preview */}
      <div className="mt-7">
        <h3 className="text-[11px] uppercase tracking-wider text-ink-dim font-medium mb-3 px-1">
          Histórico
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {['MAR', 'FEV', 'JAN'].map((m, i) => (
            <div
              key={m}
              className="aspect-square rounded-xl relative overflow-hidden border border-line/50"
              style={{
                background: `linear-gradient(135deg, rgba(18,153,22,${0.25 - i * 0.06}), rgba(18,153,22,${0.05}))`
              }}
            >
              <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                <div className="text-[10px] uppercase tracking-wider text-white/90 font-medium">
                  {m}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
