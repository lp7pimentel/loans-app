'use client';

import Link from 'next/link';
import { useT } from '@/lib/i18n';
import { TopBar } from '@/components/app/top-bar';
import { Avatar } from '@/components/ui/avatar';
import { exercises } from '@/lib/mock-data';
import { Play, Clock, Repeat, Calendar, ChevronRight, Flame } from 'lucide-react';

export default function TreinoPage() {
  const { t } = useT();
  const today = exercises.slice(0, 4);

  return (
    <div className="px-5 pb-6">
      <TopBar
        title={t.app.treino.title}
        showAvatar
        trailing={
          <Link
            href="/app/feedbacks"
            className="text-xs text-loan-bright font-medium px-3 py-1.5 rounded-full bg-loan/10 border border-loan/20"
          >
            5 feedbacks
          </Link>
        }
      />

      {/* Coach card */}
      <div className="rounded-2xl bg-gradient-to-br from-loan/15 via-loan/5 to-transparent border border-loan/30 p-5 mb-5 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-loan/20 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <Avatar initials="RD" tint="#129916" size={42} />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-ink-dim">
                {t.app.treino.designedBy}
              </p>
              <p className="font-medium text-ink">Ramon Dino</p>
            </div>
          </div>
          <h2 className="font-display text-2xl font-semibold tracking-tight mb-3">
            {t.app.treino.goal}
          </h2>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink-dim">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} className="text-loan-bright" />
              {t.app.treino.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Repeat size={13} className="text-loan-bright" />
              {t.app.treino.frequency}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} className="text-loan-bright" />
              {t.app.treino.sessionTime}
            </span>
          </div>
        </div>
      </div>

      {/* Today's workout - progress card */}
      <div className="rounded-2xl bg-bg-elevated border border-line p-5 mb-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink-dim mb-1">
              {t.app.treino.todayWorkout}
            </p>
            <p className="font-display text-lg font-semibold">Treino A — Peito & Ombro</p>
          </div>
          <div className="text-right">
            <div className="font-display text-3xl font-semibold text-loan-bright leading-none tabular-nums">
              {t.app.treino.progress}
            </div>
            <div className="text-[10px] text-ink-dim mt-0.5">2/8 exercícios</div>
          </div>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-4">
          <div className="h-full bg-gradient-to-r from-loan via-loan-bright to-loan-tint rounded-full transition-all duration-700"
               style={{ width: '30%' }} />
        </div>
        <button className="w-full h-12 rounded-xl bg-loan hover:bg-loan-bright text-white font-medium inline-flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-glow">
          <Play size={16} fill="white" />
          {t.app.treino.start}
        </button>
      </div>

      {/* Exercises list */}
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-[11px] uppercase tracking-wider text-ink-dim font-medium">
          {t.app.treino.exercises}
        </h3>
        <span className="text-[11px] text-ink-mute">{exercises.length}</span>
      </div>
      <div className="space-y-2">
        {today.map((ex, i) => (
          <Link
            key={ex.id}
            href={`/app/treino/${ex.id}`}
            className="flex items-center gap-3 p-3 rounded-xl bg-bg-elevated/60 border border-line/50 hover:border-loan/30 hover:bg-bg-elevated transition-all group"
          >
            <div
              className="h-14 w-14 rounded-xl flex items-center justify-center shrink-0 relative overflow-hidden"
              style={{
                background: i === 0
                  ? 'linear-gradient(135deg, rgba(18,153,22,0.3), rgba(5,223,114,0.2))'
                  : 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))'
              }}
            >
              {i === 0 ? (
                <Flame size={22} className="text-loan-bright" />
              ) : (
                <span className="font-display text-lg font-semibold text-ink-dim">
                  {String(i + 1).padStart(2, '0')}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{ex.name}</p>
              <p className="text-xs text-ink-dim mt-0.5">
                {ex.sets} sets · {ex.reps} reps · {ex.rest}
              </p>
            </div>
            <ChevronRight size={18} className="text-ink-mute group-hover:text-loan-bright transition-colors" />
          </Link>
        ))}
      </div>

      {/* Quick links */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <Link
          href="/app/corpo"
          className="rounded-2xl p-4 bg-bg-elevated/60 border border-line/50 hover:border-loan/30 transition-colors"
        >
          <div className="text-[10px] uppercase tracking-wider text-loan-bright mb-1">
            Corpo
          </div>
          <div className="font-display text-base font-semibold">Check Shape</div>
          <div className="text-[11px] text-ink-dim mt-1">4 dias até o próximo</div>
        </Link>
        <Link
          href="/app/feedbacks"
          className="rounded-2xl p-4 bg-bg-elevated/60 border border-line/50 hover:border-loan/30 transition-colors"
        >
          <div className="text-[10px] uppercase tracking-wider text-loan-bright mb-1">
            Feedback
          </div>
          <div className="font-display text-base font-semibold">5 treinos</div>
          <div className="text-[11px] text-ink-dim mt-1">Aguardando você</div>
        </Link>
      </div>
    </div>
  );
}
