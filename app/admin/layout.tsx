'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useT } from '@/lib/i18n';
import { LanguageSwitcher } from '@/components/language-switcher';
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  CreditCard,
  Settings,
  UserCog,
  Boxes,
  ChevronLeft
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { t } = useT();
  const pathname = usePathname();

  const items = [
    { href: '/admin', label: t.admin.nav.dashboard, Icon: LayoutDashboard, exact: true },
    { href: '/admin/clients', label: t.admin.nav.clients, Icon: Users },
    { href: '/admin/exercises', label: t.admin.nav.exercises, Icon: Dumbbell },
    { href: '/admin/plans', label: t.admin.nav.plans, Icon: Boxes }
  ];

  const muted = [
    { href: '#', label: t.admin.nav.coaches, Icon: UserCog },
    { href: '#', label: t.admin.nav.billing, Icon: CreditCard },
    { href: '#', label: t.admin.nav.settings, Icon: Settings }
  ];

  return (
    <div className="min-h-[100dvh] bg-bg flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-60 flex-col border-r border-line/50 sticky top-0 h-[100dvh]">
        <div className="px-5 py-5 border-b border-line/40 flex items-center gap-2.5">
          <span className="h-8 w-8 rounded-lg bg-loan flex items-center justify-center shadow-glow">
            <Dumbbell size={16} className="text-white" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-sm font-semibold tracking-tight">Loan's</div>
            <div className="text-[10px] uppercase tracking-wider text-loan-bright">{t.admin.title}</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {items.map(({ href, label, Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                  active
                    ? 'bg-loan/15 text-loan-tint border border-loan/30'
                    : 'text-ink-dim hover:text-ink hover:bg-white/5 border border-transparent'
                )}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}

          <div className="pt-4 mt-4 border-t border-line/40">
            <p className="px-3 mb-2 text-[10px] uppercase tracking-wider text-ink-mute">Soon</p>
            {muted.map(({ href, label, Icon }) => (
              <span
                key={label}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-ink-mute opacity-60 cursor-not-allowed"
              >
                <Icon size={16} />
                {label}
              </span>
            ))}
          </div>
        </nav>

        <div className="p-3 border-t border-line/40">
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-ink-dim hover:text-ink hover:bg-white/5 transition-colors"
          >
            <ChevronLeft size={14} />
            Voltar ao site
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        <div className="md:hidden sticky top-0 z-30 backdrop-blur-xl bg-bg/80 border-b border-line/40 px-5 py-3 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-dim">
            <span className="h-7 w-7 rounded-md bg-loan flex items-center justify-center">
              <Dumbbell size={14} className="text-white" />
            </span>
            <span className="font-display font-semibold">Admin</span>
          </Link>
          <nav className="flex items-center gap-1 text-xs">
            {items.map(({ href, label, exact }) => {
              const active = exact ? pathname === href : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'px-2.5 py-1 rounded-md',
                    active ? 'bg-loan/15 text-loan-tint' : 'text-ink-dim'
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="px-5 sm:px-8 py-6 sm:py-8 max-w-7xl">
          <div className="hidden md:flex items-center justify-end gap-3 mb-2">
            <LanguageSwitcher />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
