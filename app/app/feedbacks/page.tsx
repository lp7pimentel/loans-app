'use client';

import { useT } from '@/lib/i18n';
import { TopBar } from '@/components/app/top-bar';
import { Avatar } from '@/components/ui/avatar';
import { Star, ChevronRight } from 'lucide-react';

const feedbackList = [
  {
    id: '1',
    workout: 'Treino A — Peito & Ombro',
    coach: { name: 'Ramon Dino', initials: 'RD', tint: '#129916' },
    timeAgo: '2',
    difficulty: 4,
    categories: ['Hipertrofia', 'Peito', 'Ombro']
  },
  {
    id: '2',
    workout: 'Treino B — Costas & Bíceps',
    coach: { name: 'Ramon Dino', initials: 'RD', tint: '#129916' },
    timeAgo: '1',
    difficulty: 4,
    categories: ['Força', 'Costas']
  },
  {
    id: '3',
    workout: 'Treino C — Pernas',
    coach: { name: 'Ramon Dino', initials: 'RD', tint: '#129916' },
    timeAgo: '3',
    difficulty: 5,
    categories: ['Hipertrofia', 'Pernas', 'Glúteo']
  }
];

export default function FeedbacksPage() {
  const { t } = useT();

  return (
    <div className="px-5 pb-6">
      <TopBar title={t.app.feedbacks.title} back="/app/treino" />

      {/* Summary */}
      <div className="rounded-2xl bg-bg-elevated/60 border border-line p-4 mb-5 flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-ink-dim mb-0.5">
            {t.app.feedbacks.workoutFeedback}
          </p>
          <p className="font-display text-base font-semibold">Esta semana</p>
        </div>
        <div className="text-right">
          <div className="font-display text-3xl font-semibold text-loan-bright leading-none tabular-nums">
            5
          </div>
          <div className="text-[10px] text-ink-dim mt-0.5">{t.app.feedbacks.total}</div>
        </div>
      </div>

      <div className="space-y-3">
        {feedbackList.map((fb) => (
          <button
            key={fb.id}
            className="w-full text-left rounded-2xl bg-bg-elevated/60 border border-line/50 p-4 hover:border-loan/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <Avatar initials={fb.coach.initials} tint={fb.coach.tint} size={36} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{fb.coach.name}</p>
                <p className="text-[11px] text-ink-dim">
                  {fb.timeAgo}{t.app.common.hoursAgo}
                </p>
              </div>
              <ChevronRight size={16} className="text-ink-mute" />
            </div>

            <p className="font-display text-base font-semibold mb-3">{fb.workout}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-ink-dim">{t.app.feedbacks.difficulty}:</span>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      size={12}
                      className={n <= fb.difficulty ? 'text-loan-bright' : 'text-line'}
                      fill={n <= fb.difficulty ? '#05DF72' : 'transparent'}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-ink ml-1">
                  {fb.difficulty}/5
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-line/40">
              {fb.categories.map((cat) => (
                <span
                  key={cat}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-loan/10 border border-loan/20 text-loan-tint"
                >
                  {cat}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
