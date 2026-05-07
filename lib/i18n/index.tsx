'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { ptBR, type Dict } from './pt-BR';
import { ptPT } from './pt-PT';
import { enUS } from './en-US';
import { esES } from './es';

export type Locale = 'pt-BR' | 'pt-PT' | 'en-US' | 'es';

const dictionaries: Record<Locale, Dict> = {
  'pt-BR': ptBR,
  'pt-PT': ptPT,
  'en-US': enUS,
  es: esES
};

export const localeMeta: { code: Locale; flag: string; name: string }[] = [
  { code: 'pt-BR', flag: '🇧🇷', name: 'Português (BR)' },
  { code: 'pt-PT', flag: '🇵🇹', name: 'Português (PT)' },
  { code: 'en-US', flag: '🇺🇸', name: 'English (US)' },
  { code: 'es', flag: '🇪🇸', name: 'Español' }
];

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
};

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt-BR');

  useEffect(() => {
    const saved = (typeof window !== 'undefined' &&
      (localStorage.getItem('loans-locale') as Locale)) as Locale | null;
    if (saved && dictionaries[saved]) {
      setLocaleState(saved);
      return;
    }
    if (typeof navigator !== 'undefined') {
      const nav = navigator.language;
      if (nav.startsWith('pt-BR')) setLocaleState('pt-BR');
      else if (nav.startsWith('pt')) setLocaleState('pt-PT');
      else if (nav.startsWith('es')) setLocaleState('es');
      else if (nav.startsWith('en')) setLocaleState('en-US');
    }
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    if (typeof window !== 'undefined') {
      localStorage.setItem('loans-locale', l);
    }
  };

  const value = useMemo<Ctx>(
    () => ({ locale, setLocale, t: dictionaries[locale] }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useT() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useT must be used inside I18nProvider');
  return ctx;
}
