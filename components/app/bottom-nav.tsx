'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useT } from '@/lib/i18n';
import { Dumbbell, Salad, Newspaper, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const pathname = usePathname();
  const { t } = useT();

  const items = [
    { href: '/app/treino', label: t.nav.treino, Icon: Dumbbell },
    { href: '/app/dieta', label: t.nav.dieta, Icon: Salad },
    { href: '/app/feed', label: t.nav.feed, Icon: Newspaper },
    { href: '/app/conta', label: t.nav.conta, Icon: User }
  ];

  return (
    <nav
      className="absolute bottom-0 inset-x-0 h-[70px] z-40"
      style={{
        background:
          'linear-gradient(to top, rgba(18,153,22,0.85), rgba(18,153,22,0.7) 60%, rgba(18,153,22,0.5))',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)'
      }}
    >
      <div className="grid grid-cols-4 h-full">
        {items.map(({ href, label, Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 transition-all',
                active ? 'text-white' : 'text-white/55 hover:text-white/85'
              )}
            >
              <Icon
                size={22}
                strokeWidth={active ? 2.4 : 2}
                className={active ? 'drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]' : ''}
              />
              <span className="text-[10px] font-semibold tracking-wide uppercase">{label}</span>
              {active && <span className="absolute bottom-1 h-0.5 w-6 bg-white rounded-full" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
