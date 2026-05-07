'use client';

import Link from 'next/link';
import { useT } from '@/lib/i18n';
import { TopBar } from '@/components/app/top-bar';
import { Avatar } from '@/components/ui/avatar';
import { MacroRing, MacroBar } from '@/components/ui/macro-ring';
import { meals } from '@/lib/mock-data';
import { Plus, ChevronRight } from 'lucide-react';

export default function DietaPage() {
  const { t } = useT();

  // Today's totals (mocked from Dieta.svg)
  const totals = { cal: 1760, calTotal: 1800, protein: 180, proteinTotal: 200, carbs: 220, carbsTotal: 250, fat: 50, fatTotal: 65 };
  const calPct = (totals.cal / totals.calTotal) * 100;

  const mealLabels = {
    breakfast: t.app.dieta.breakfast,
    lunch: t.app.dieta.lunch,
    snack: t.app.dieta.snack,
    dinner: t.app.dieta.dinner
  };

  return (
    <div className="px-5 pb-6">
      <TopBar
        title={t.app.dieta.title}
        showAvatar
        trailing={
          <Link
            href="/app/dieta/registros"
            className="text-xs text-loan-bright font-medium px-3 py-1.5 rounded-full bg-loan/10 border border-loan/20"
          >
            {t.app.dieta.records}
          </Link>
        }
      />

      {/* Coach card */}
      <div className="rounded-2xl bg-bg-elevated/60 border border-line p-4 mb-5 flex items-center gap-3">
        <Avatar initials="RD" tint="#129916" size={40} />
        <div className="flex-1 min-w-0">
          <p className="text-[11px] uppercase tracking-wider text-ink-dim">
            {t.app.dieta.designedBy} Ramon Dino
          </p>
          <p className="text-sm font-medium truncate">{t.app.dieta.summary}</p>
        </div>
      </div>

      {/* Calorie ring + macros */}
      <div className="rounded-3xl bg-gradient-to-br from-loan/15 via-loan/5 to-transparent border border-loan/30 p-5 mb-5 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-loan/15 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-5 mb-5">
            <MacroRing percentage={calPct} size={108} stroke={9} color="#05DF72">
              <div className="text-center">
                <div className="font-display text-2xl font-semibold tabular-nums leading-none">
                  {totals.cal}
                </div>
                <div className="text-[10px] text-ink-dim mt-0.5">/ {totals.calTotal}</div>
              </div>
            </MacroRing>
            <div className="flex-1">
              <p className="text-[11px] uppercase tracking-wider text-ink-dim mb-1">
                {t.app.dieta.calorias}
              </p>
              <p className="font-display text-xl font-semibold leading-tight">Hoje</p>
              <p className="text-xs text-ink-dim mt-2">
                {totals.calTotal - totals.cal} cal restantes
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <MacroBar label={t.app.dieta.proteinas} value={totals.protein} total={totals.proteinTotal} color="#CA9345" />
            <MacroBar label={t.app.dieta.carbs} value={totals.carbs} total={totals.carbsTotal} color="#47B9D3" />
            <MacroBar label={t.app.dieta.gorduras} value={totals.fat} total={totals.fatTotal} color="#E3E865" />
          </div>
        </div>
      </div>

      {/* Meals list */}
      <div className="space-y-3">
        {meals.map((meal) => {
          const tint =
            meal.type === 'breakfast' ? '#CA9345' :
            meal.type === 'lunch' ? '#47B9D3' :
            meal.type === 'snack' ? '#E3E865' : '#05DF72';

          return (
            <div
              key={meal.id}
              className="rounded-2xl bg-bg-elevated/60 border border-line/50 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 pt-4 pb-2">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-ink-dim">
                    {mealLabels[meal.type]}
                  </p>
                  <p className="font-display text-base font-semibold">7:30 AM</p>
                </div>
                <button className="h-8 w-8 rounded-full bg-loan/15 border border-loan/30 hover:bg-loan/25 flex items-center justify-center transition-colors">
                  <Plus size={15} className="text-loan-bright" />
                </button>
              </div>

              <div className="px-4 pb-4">
                <div className="flex gap-3">
                  <div
                    className="h-20 w-20 rounded-xl shrink-0 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${tint}, ${tint}33)`
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-white/30">
                      {meal.name.charAt(0)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm mb-1">{meal.name}</p>
                    <p className="text-[11px] text-ink-dim leading-relaxed line-clamp-2">
                      {meal.items.join(' · ')}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-[10px] text-ink-dim tabular-nums">
                      <span className="font-medium text-ink">{meal.calories}cal</span>
                      <span style={{ color: '#CA9345' }}>{meal.protein}g</span>
                      <span style={{ color: '#47B9D3' }}>{meal.carbs}g</span>
                      <span style={{ color: '#E3E865' }}>{meal.fat}g</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
