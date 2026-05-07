'use client';

import Link from 'next/link';
import { useT } from '@/lib/i18n';
import { Avatar } from '@/components/ui/avatar';
import { clients, dashboardStats } from '@/lib/mock-data';
import { Users, DollarSign, TrendingDown, UserPlus, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const { t } = useT();
  const s = dashboardStats;

  // Sparkline
  const w = 280, h = 70;
  const max = Math.max(...s.trend);
  const min = Math.min(...s.trend);
  const points = s.trend
    .map((v, i) => {
      const x = (i / (s.trend.length - 1)) * w;
      const y = h - ((v - min) / (max - min || 1)) * (h - 8) - 4;
      return `${x},${y}`;
    })
    .join(' ');

  const stats = [
    { label: t.admin.dashboard.activeUsers, value: s.activeUsers.toLocaleString(), Icon: Users, delta: '+12%', up: true },
    { label: t.admin.dashboard.mrr, value: `$${(s.mrr / 1000).toFixed(1)}k`, Icon: DollarSign, delta: '+8%', up: true },
    { label: t.admin.dashboard.churn, value: `${s.churn}%`, Icon: TrendingDown, delta: '-0.4%', up: true },
    { label: t.admin.dashboard.newSignups, value: s.newSignups.toString(), Icon: UserPlus, delta: '+24%', up: true }
  ];

  return (
    <div>
      <div className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-loan-bright mb-2">
          Loan's Admin
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mb-1">
          {t.admin.dashboard.title}
        </h1>
        <p className="text-sm text-ink-dim">{t.admin.dashboard.sub}</p>
      </div>

      {/* Stats grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {stats.map(({ label, value, Icon, delta, up }) => (
          <div
            key={label}
            className="rounded-2xl bg-bg-elevated/60 border border-line p-5 hover:border-loan/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-loan/10 border border-loan/20 flex items-center justify-center">
                <Icon size={16} className="text-loan-bright" />
              </div>
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 text-[11px] font-medium px-2 py-0.5 rounded-full',
                  up ? 'text-loan-bright bg-loan/10' : 'text-red-400 bg-red-500/10'
                )}
              >
                {up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                {delta}
              </span>
            </div>
            <div className="font-display text-3xl font-semibold tracking-tight tabular-nums leading-none mb-1">
              {value}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-ink-dim mt-2">{label}</div>
          </div>
        ))}
      </div>

      {/* Sparkline + recent clients */}
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-3 mb-6">
        <div className="rounded-2xl bg-bg-elevated/60 border border-line p-6">
          <div className="flex items-baseline justify-between mb-5">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-ink-dim mb-1">
                Crescimento (30d)
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums">+78</p>
            </div>
            <span className="text-[11px] text-loan-bright px-2 py-0.5 rounded-full bg-loan/10 border border-loan/20">
              ↑ 24%
            </span>
          </div>
          <div className="relative">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              className="w-full h-24"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#05DF72" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#05DF72" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                points={`0,${h} ${points} ${w},${h}`}
                fill="url(#sparkFill)"
                stroke="none"
              />
              <polyline
                points={points}
                fill="none"
                stroke="#05DF72"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="rounded-2xl bg-bg-elevated/60 border border-line p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] uppercase tracking-wider text-ink-dim">
              {t.admin.dashboard.recentClients}
            </p>
            <Link href="/admin/clients" className="text-[11px] text-loan-bright hover:underline">
              Ver todos →
            </Link>
          </div>
          <div className="space-y-3">
            {clients.slice(0, 4).map((c) => (
              <div key={c.id} className="flex items-center gap-3">
                <Avatar initials={c.initials} tint={c.tint} size={32} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{c.name}</p>
                  <p className="text-[11px] text-ink-dim truncate">{c.email}</p>
                </div>
                <span
                  className={cn(
                    'text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-medium',
                    c.status === 'active' && 'text-loan-bright bg-loan/10',
                    c.status === 'paused' && 'text-yellow-400 bg-yellow-500/10',
                    c.status === 'cancelled' && 'text-red-400 bg-red-500/10'
                  )}
                >
                  {t.admin.clients[c.status]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="rounded-2xl bg-bg-elevated/60 border border-line p-6">
        <p className="text-[11px] uppercase tracking-wider text-ink-dim mb-4">
          {t.admin.dashboard.recentActivity}
        </p>
        <div className="space-y-3">
          {[
            { who: 'Marina Silva', what: 'completou Treino A', when: '12 min atrás', tint: '#CA9345', initials: 'MS' },
            { who: 'João Pereira', what: 'enviou Check Shape', when: '34 min atrás', tint: '#47B9D3', initials: 'JP' },
            { who: 'Lucas Ribeiro', what: 'registrou refeição customizada', when: '1h atrás', tint: '#05DF72', initials: 'LR' },
            { who: 'Camila Rocha', what: 'comentou no Feed', when: '2h atrás', tint: '#47B9D3', initials: 'CR' }
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-3 py-2">
              <Avatar initials={a.initials} tint={a.tint} size={28} />
              <p className="text-sm flex-1">
                <span className="font-medium">{a.who}</span>{' '}
                <span className="text-ink-dim">{a.what}</span>
              </p>
              <span className="text-[11px] text-ink-mute">{a.when}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
