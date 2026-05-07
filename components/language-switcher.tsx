'use client';

import { useState } from 'react';
import { Globe } from 'lucide-react';
import { useT, localeMeta, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useT();
  const [open, setOpen] = useState(false);

  const current = localeMeta.find((m) => m.code === locale);

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-line text-sm text-ink-dim hover:text-ink transition-colors"
      >
        <Globe size={14} />
        <span>{current?.flag}</span>
        <span className="hidden sm:inline">{current?.name}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-52 rounded-xl bg-bg-elevated border border-line shadow-card overflow-hidden z-50 animate-fade-up">
            {localeMeta.map((m) => (
              <button
                key={m.code}
                onClick={() => {
                  setLocale(m.code as Locale);
                  setOpen(false);
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-3.5 py-2.5 text-sm transition-colors hover:bg-white/5',
                  locale === m.code ? 'text-loan-bright' : 'text-ink'
                )}
              >
                <span className="text-base">{m.flag}</span>
                <span>{m.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
