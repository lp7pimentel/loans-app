'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

export function PhoneFrame({ children }: { children: ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (isMobile) {
    return (
      <div className="min-h-[100dvh] w-full bg-bg-surface relative overflow-x-hidden">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center py-10 bg-bg-mesh-loan relative">
      {/* Ambient backdrop */}
      <div className="fixed inset-0 -z-10 bg-bg-mesh-loan opacity-40 pointer-events-none" />
      <div className="fixed inset-0 -z-10 grain pointer-events-none" />

      <div className="phone-shell">
        <div className="phone-screen">{children}</div>
      </div>

      {/* Decorative side info */}
      <div className="hidden xl:block absolute top-1/2 right-[max(2rem,calc(50%-380px-260px))] -translate-y-1/2 text-ink-dim max-w-[220px]">
        <p className="text-xs uppercase tracking-[0.2em] text-loan-bright mb-3">Live preview</p>
        <p className="text-sm leading-relaxed">
          Você está vendo o app real. Use os tabs na parte inferior para navegar entre Treino, Dieta,
          Feed e Conta.
        </p>
      </div>
    </div>
  );
}
