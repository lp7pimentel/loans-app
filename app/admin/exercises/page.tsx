'use client';

import { useT } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { exercises } from '@/lib/mock-data';
import { Plus, Upload, Dumbbell, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const groupColors: Record<string, string> = {
  chest: 'from-rose-500/20 to-rose-500/5',
  back: 'from-blue-500/20 to-blue-500/5',
  legs: 'from-violet-500/20 to-violet-500/5',
  shoulders: 'from-amber-500/20 to-amber-500/5',
  arms: 'from-loan/25 to-loan/5',
  core: 'from-cyan-500/20 to-cyan-500/5',
  cardio: 'from-pink-500/20 to-pink-500/5'
};

const groupLabel: Record<string, string> = {
  chest: 'Peito',
  back: 'Costas',
  legs: 'Pernas',
  shoulders: 'Ombros',
  arms: 'Braços',
  core: 'Core',
  cardio: 'Cardio'
};

export default function AdminExercisesPage() {
  const { t } = useT();

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">{t.admin.exercises.title}</h1>
          <p className="text-sm text-ink-dim mt-1">{t.admin.exercises.sub}</p>
        </div>
        <Button>
          <Plus size={16} />
          {t.admin.exercises.add}
        </Button>
      </header>

      {/* Upload zone */}
      <button
        className="w-full rounded-2xl border-2 border-dashed border-line/60 hover:border-loan/40 hover:bg-loan/5 transition px-6 py-8 flex items-center justify-center gap-3 text-ink-dim hover:text-ink group"
      >
        <Upload size={20} className="group-hover:text-loan-bright transition" />
        <span className="text-sm">{t.admin.exercises.uploadHint}</span>
        <span className="text-[11px] uppercase tracking-wider text-loan-bright font-medium ml-2 px-2 py-0.5 rounded-full bg-loan/10 border border-loan/20">
          Cloudflare R2
        </span>
      </button>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {exercises.map((ex) => (
          <div
            key={ex.id}
            className="group rounded-2xl border border-line/60 bg-surface/40 overflow-hidden hover:border-loan/40 transition"
          >
            {/* GIF placeholder */}
            <div
              className={cn(
                'relative aspect-[4/3] bg-gradient-to-br',
                groupColors[ex.group]
              )}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Dumbbell size={32} className="text-ink-faint/40" />
              </div>
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur text-[10px] uppercase tracking-wider font-medium border border-white/10">
                GIF
              </div>
              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur text-[10px] font-medium border border-white/10">
                {groupLabel[ex.group]}
              </div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-2">
              <h3 className="font-display font-semibold text-ink leading-tight">{ex.name}</h3>
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-dim">{ex.equipment}</span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={11}
                      className={cn(
                        i < ex.difficulty ? 'fill-loan-bright text-loan-bright' : 'text-line'
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Add card */}
        <button className="rounded-2xl border-2 border-dashed border-line/40 hover:border-loan/40 hover:bg-loan/5 transition aspect-[4/3] sm:aspect-auto sm:min-h-[260px] flex flex-col items-center justify-center gap-2 text-ink-faint hover:text-loan-bright group">
          <span className="h-10 w-10 rounded-full bg-line/40 group-hover:bg-loan/15 flex items-center justify-center transition">
            <Plus size={18} />
          </span>
          <span className="text-xs uppercase tracking-wider font-medium">{t.admin.exercises.add}</span>
        </button>
      </div>

      <p className="text-xs text-ink-faint pt-2">
        Showing {exercises.length} of ~200 exercises. Full library lives on Cloudflare R2 (zero egress fees).
      </p>
    </div>
  );
}
