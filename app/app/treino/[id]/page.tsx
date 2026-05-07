'use client';

import { useT } from '@/lib/i18n';
import { TopBar } from '@/components/app/top-bar';
import { exercises } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Repeat, Timer, Dumbbell, Flame } from 'lucide-react';

export default function ExerciseDetail({ params }: { params: { id: string } }) {
  const { t } = useT();
  const ex = exercises.find((e) => e.id === params.id);
  if (!ex) notFound();

  return (
    <div className="px-5 pb-6">
      <TopBar title="" back="/app/treino" />

      {/* GIF placeholder area — in production: <img src={ex.gifUrl} /> */}
      <div className="aspect-video rounded-2xl bg-gradient-to-br from-loan/30 via-bg-elevated to-bg-elevated relative overflow-hidden mb-5 border border-line">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Dumbbell size={42} className="text-loan-bright mx-auto mb-2 animate-pulse" />
            <div className="text-[10px] uppercase tracking-[0.2em] text-loan-bright">
              GIF preview
            </div>
            <div className="text-xs text-ink-dim mt-1">{ex.name}</div>
          </div>
        </div>
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-30"
          style={{ backgroundImage: `url(${ex.gifUrl})` }}
        />
      </div>

      <h1 className="font-display text-3xl font-semibold tracking-tight mb-2">{ex.name}</h1>
      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-dim mb-6">
        <span className="px-2 py-1 rounded-md bg-bg-elevated border border-line capitalize">
          {ex.group}
        </span>
        <span className="px-2 py-1 rounded-md bg-bg-elevated border border-line">{ex.equipment}</span>
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-bg-elevated border border-line">
          <Flame size={11} className="text-loan-bright" />
          {ex.difficulty}/5
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="rounded-xl bg-bg-elevated border border-line p-3 text-center">
          <Repeat size={14} className="text-loan-bright mx-auto mb-1.5" />
          <div className="font-display text-xl font-semibold tabular-nums">{ex.sets}</div>
          <div className="text-[10px] text-ink-dim uppercase tracking-wider">sets</div>
        </div>
        <div className="rounded-xl bg-bg-elevated border border-line p-3 text-center">
          <Dumbbell size={14} className="text-loan-bright mx-auto mb-1.5" />
          <div className="font-display text-xl font-semibold">{ex.reps}</div>
          <div className="text-[10px] text-ink-dim uppercase tracking-wider">reps</div>
        </div>
        <div className="rounded-xl bg-bg-elevated border border-line p-3 text-center">
          <Timer size={14} className="text-loan-bright mx-auto mb-1.5" />
          <div className="font-display text-xl font-semibold">{ex.rest}</div>
          <div className="text-[10px] text-ink-dim uppercase tracking-wider">rest</div>
        </div>
      </div>

      <div className="rounded-2xl bg-bg-elevated/60 border border-line p-5 mb-6">
        <h3 className="text-[11px] uppercase tracking-wider text-loan-bright font-medium mb-2">
          Execução
        </h3>
        <p className="text-sm text-ink leading-relaxed">{ex.instructions}</p>
      </div>

      <button className="w-full h-12 rounded-xl bg-loan hover:bg-loan-bright text-white font-medium transition-all active:scale-[0.99] shadow-glow">
        Marcar como concluído
      </button>
    </div>
  );
}
