'use client';

import { useT } from '@/lib/i18n';
import { TopBar } from '@/components/app/top-bar';

const records = [
  {
    time: '7:30 AM',
    type: 'fromDiet' as const,
    name: 'Café da manhã',
    items: '1 Copo salada de frutas com granola, 2 Ovos, 1 Colher de manteiga, Café Preto',
    cal: 520, p: 35, c: 60, f: 15,
    tint: '#CA9345'
  },
  {
    time: '10:30 AM',
    type: 'custom' as const,
    name: 'Lanche',
    items: 'Barra de cereal, café preto',
    cal: 180, p: 4, c: 28, f: 6,
    tint: '#E3E865'
  }
];

export default function RegistrosPage() {
  const { t } = useT();

  return (
    <div className="px-5 pb-6">
      <TopBar title={t.app.dieta.records} back="/app/dieta" />

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="rounded-2xl bg-bg-elevated/60 border border-line p-4">
          <div className="text-[10px] uppercase tracking-wider text-ink-dim mb-1">
            {t.app.dieta.calorias}
          </div>
          <div className="font-display text-xl font-semibold tabular-nums">
            1760<span className="text-ink-dim text-xs">/1800</span>
          </div>
        </div>
        <div className="rounded-2xl bg-bg-elevated/60 border border-line p-4">
          <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: '#CA9345' }}>
            {t.app.dieta.proteinas}
          </div>
          <div className="font-display text-xl font-semibold tabular-nums">
            180<span className="text-ink-dim text-xs">/200g</span>
          </div>
        </div>
        <div className="rounded-2xl bg-bg-elevated/60 border border-line p-4">
          <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: '#47B9D3' }}>
            {t.app.dieta.carbs}
          </div>
          <div className="font-display text-xl font-semibold tabular-nums">
            220<span className="text-ink-dim text-xs">/250g</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {records.map((r, i) => (
          <div key={i} className="rounded-2xl bg-bg-elevated/60 border border-line/50 p-4">
            <div className="flex items-baseline justify-between mb-3">
              <div className="flex items-center gap-2">
                <p className="font-display text-base font-semibold">{r.time}</p>
                <span
                  className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full"
                  style={{
                    color: r.type === 'fromDiet' ? '#A6F3A8' : '#E3E865',
                    background: r.type === 'fromDiet' ? 'rgba(166,243,168,0.1)' : 'rgba(227,232,101,0.1)',
                    border: `1px solid ${r.type === 'fromDiet' ? '#A6F3A833' : '#E3E86533'}`
                  }}
                >
                  {r.type === 'fromDiet' ? t.app.dieta.fromDiet : t.app.dieta.custom}
                </span>
              </div>
              <span className="text-xs font-medium tabular-nums" style={{ color: r.tint }}>
                {r.cal}cal
              </span>
            </div>
            <p className="font-medium text-sm mb-1">{r.name}</p>
            <p className="text-[11px] text-ink-dim leading-relaxed mb-3">{r.items}</p>
            <div className="flex items-center gap-4 text-[10px] tabular-nums">
              <span style={{ color: '#CA9345' }}>{r.p}g proteínas</span>
              <span style={{ color: '#47B9D3' }}>{r.c}g carbs</span>
              <span style={{ color: '#E3E865' }}>{r.f}g gorduras</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
