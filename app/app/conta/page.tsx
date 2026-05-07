'use client';

import Link from 'next/link';
import { useT } from '@/lib/i18n';
import { TopBar } from '@/components/app/top-bar';
import { Avatar } from '@/components/ui/avatar';
import {
  ChevronRight,
  Edit3,
  ClipboardList,
  Settings,
  HelpCircle,
  LogOut,
  Flame
} from 'lucide-react';

export default function ContaPage() {
  const { t } = useT();

  const items = [
    { Icon: Edit3, label: t.app.conta.editProfile, href: '#' },
    { Icon: ClipboardList, label: t.app.conta.anamnese, href: '#' },
    { Icon: Settings, label: t.app.conta.settings, href: '#' },
    { Icon: HelpCircle, label: t.app.conta.help, href: '#' }
  ];

  return (
    <div className="px-5 pb-6">
      <TopBar title={t.app.conta.title} />

      {/* Profile card */}
      <div className="rounded-3xl bg-gradient-to-br from-loan/15 via-loan/5 to-transparent border border-loan/30 p-6 mb-5 text-center relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-loan/15 rounded-full blur-3xl" />
        <div className="relative">
          <div className="relative inline-block mb-3">
            <Avatar initials="MS" tint="#CA9345" size={84} />
            <span className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-loan-bright border-2 border-bg-surface flex items-center justify-center">
              <Flame size={11} className="text-white" />
            </span>
          </div>
          <h2 className="font-display text-xl font-semibold mb-0.5">Marina Silva</h2>
          <p className="text-xs text-ink-dim">marina@example.com</p>
        </div>
      </div>

      {/* Streak stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="rounded-2xl bg-bg-elevated/60 border border-line p-4">
          <div className="text-[10px] uppercase tracking-wider text-loan-bright mb-1">
            {t.app.conta.streak}
          </div>
          <div className="font-display text-3xl font-semibold tabular-nums leading-none">156</div>
          <div className="text-[11px] text-ink-dim mt-1">PR pessoal</div>
        </div>
        <div className="rounded-2xl bg-bg-elevated/60 border border-line p-4">
          <div className="text-[10px] uppercase tracking-wider text-loan-bright mb-1">
            {t.app.conta.fromDiet}
          </div>
          <div className="font-display text-3xl font-semibold leading-none">{t.app.conta.year}</div>
          <div className="text-[11px] text-ink-dim mt-1">Aniversário em jul</div>
        </div>
      </div>

      {/* Settings list */}
      <div className="rounded-2xl bg-bg-elevated/60 border border-line/50 overflow-hidden">
        {items.map(({ Icon, label, href }, i) => (
          <Link
            key={label}
            href={href}
            className={`flex items-center gap-3 px-4 py-3.5 hover:bg-white/5 transition-colors ${
              i < items.length - 1 ? 'border-b border-line/40' : ''
            }`}
          >
            <div className="h-9 w-9 rounded-lg bg-loan/10 border border-loan/20 flex items-center justify-center">
              <Icon size={16} className="text-loan-bright" />
            </div>
            <span className="flex-1 text-sm">{label}</span>
            <ChevronRight size={16} className="text-ink-mute" />
          </Link>
        ))}
      </div>

      <Link href="/" className="mt-5 flex items-center justify-center gap-2 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/15 transition-colors text-sm font-medium">
        <LogOut size={15} />
        {t.app.conta.logout}
      </Link>
    </div>
  );
}
