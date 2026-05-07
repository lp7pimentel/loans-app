'use client';

import Link from 'next/link';
import { useT } from '@/lib/i18n';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight, Dumbbell, Salad, Camera, MessageSquare, Sparkles } from 'lucide-react';

export default function LandingPage() {
  const { t } = useT();

  return (
    <div className="min-h-[100dvh] bg-bg overflow-x-hidden relative">
      {/* Ambient mesh */}
      <div className="absolute inset-x-0 top-0 h-[800px] bg-mesh-loan opacity-60 pointer-events-none" />
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* NAV */}
      <header className="relative z-30 px-5 sm:px-10 py-5 flex items-center justify-between max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="h-9 w-9 rounded-xl bg-loan flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
            <Dumbbell size={18} className="text-white" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Loan's App</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          <a href="#features" className="px-4 py-2 text-ink-dim hover:text-ink transition-colors">
            {t.landing.nav.features}
          </a>
          <a href="#pricing" className="px-4 py-2 text-ink-dim hover:text-ink transition-colors">
            {t.landing.nav.pricing}
          </a>
          <Link href="/admin" className="px-4 py-2 text-ink-dim hover:text-ink transition-colors">
            Admin
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Link href="/login" className="hidden sm:inline-flex">
            <Button variant="secondary" size="sm">
              {t.landing.nav.login}
            </Button>
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative z-10 px-5 sm:px-10 pt-12 sm:pt-20 pb-20 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 h-8 px-3 rounded-full bg-loan/10 border border-loan/30 text-loan-tint text-xs font-medium mb-7 animate-fade-up">
              <Sparkles size={12} />
              {t.landing.hero.eyebrow}
            </div>

            <h1
              className="font-display font-medium tracking-[-0.04em] leading-[0.92] text-[44px] sm:text-[64px] lg:text-[80px] mb-7 animate-fade-up"
              style={{ animationDelay: '0.05s' }}
            >
              <span className="block">{t.landing.hero.title1}</span>
              <span className="block">{t.landing.hero.title2}</span>
              <span className="block bg-gradient-to-r from-loan-bright via-loan to-loan-tint bg-clip-text text-transparent">
                {t.landing.hero.title3}
              </span>
            </h1>

            <p
              className="text-base sm:text-lg text-ink-dim leading-relaxed max-w-xl mb-9 animate-fade-up"
              style={{ animationDelay: '0.1s' }}
            >
              {t.landing.hero.subtitle}
            </p>

            <div
              className="flex flex-wrap gap-3 mb-12 animate-fade-up"
              style={{ animationDelay: '0.15s' }}
            >
              <Link href="/checkout">
                <Button size="lg">
                  {t.landing.hero.ctaPrimary}
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/app/treino">
                <Button variant="secondary" size="lg">
                  {t.landing.hero.ctaSecondary}
                </Button>
              </Link>
            </div>

            <div
              className="grid grid-cols-3 gap-6 max-w-md animate-fade-up"
              style={{ animationDelay: '0.2s' }}
            >
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                  12k+
                </div>
                <div className="text-xs text-ink-dim mt-1">{t.landing.hero.stat1}</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                  340+
                </div>
                <div className="text-xs text-ink-dim mt-1">{t.landing.hero.stat2}</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                  98%
                </div>
                <div className="text-xs text-ink-dim mt-1">{t.landing.hero.stat3}</div>
              </div>
            </div>
          </div>

          {/* Phone mockup preview */}
          <div className="relative hidden lg:block">
            <div
              className="relative mx-auto w-[300px] h-[600px] rounded-[40px] bg-bg-surface overflow-hidden animate-fade-up"
              style={{
                animationDelay: '0.25s',
                boxShadow:
                  '0 0 0 10px #1A1B1E, 0 0 0 11px #2A2B2F, 0 60px 120px -30px rgba(0,0,0,0.7), 0 0 100px -20px rgba(18,153,22,0.4)'
              }}
            >
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-bg rounded-full z-50" />

              {/* Mock screen — Treino page essence */}
              <div className="absolute inset-0 pt-12 pb-20 px-5 overflow-hidden">
                <div className="text-xs text-ink-dim uppercase tracking-wider mb-1">
                  {t.app.treino.designedBy} Ramon Dino
                </div>
                <h2 className="font-display text-2xl font-semibold mb-1">
                  {t.app.treino.goal}
                </h2>
                <div className="flex gap-3 text-xs text-ink-dim mb-6">
                  <span>{t.app.treino.duration}</span>
                  <span>•</span>
                  <span>{t.app.treino.frequency}</span>
                </div>

                <div className="rounded-2xl bg-loan/10 border border-loan/30 p-4 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-wider text-loan-tint font-medium">
                      {t.app.treino.todayWorkout}
                    </span>
                    <span className="font-display text-2xl font-semibold text-loan-bright">30%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[30%] bg-gradient-to-r from-loan to-loan-bright rounded-full" />
                  </div>
                </div>

                {[
                  { name: 'Fly com Halter', sub: '12/12 sets · 15 min' },
                  { name: 'Elevação Frontal', sub: '12/12 sets · 15 min' },
                  { name: 'Supino reto', sub: '4 sets · 8-10 reps' }
                ].map((ex, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-xl bg-bg-elevated mb-2"
                  >
                    <div className="h-10 w-10 rounded-lg bg-loan/20 flex items-center justify-center">
                      <Dumbbell size={16} className="text-loan-tint" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-ink truncate">{ex.name}</div>
                      <div className="text-[11px] text-ink-dim">{ex.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mock bottom nav */}
              <div className="absolute bottom-0 inset-x-0 h-16 bg-loan/70 backdrop-blur-xl flex items-center justify-around px-4">
                {[Dumbbell, Salad, MessageSquare, Camera].map((Icon, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-center h-8 w-8 rounded-full ${
                      i === 0 ? 'text-white' : 'text-white/55'
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                ))}
              </div>
            </div>

            {/* Floating decorative elements */}
            <div className="absolute -left-4 top-12 rounded-2xl bg-bg-elevated border border-line p-3 shadow-card animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-[10px] uppercase tracking-wider text-loan-bright mb-1">
                Streak
              </div>
              <div className="font-display text-2xl font-semibold">156</div>
            </div>
            <div className="absolute -right-4 bottom-20 rounded-2xl bg-bg-elevated border border-line p-3 shadow-card animate-fade-up" style={{ animationDelay: '0.5s' }}>
              <div className="text-[10px] uppercase tracking-wider text-loan-bright mb-1">
                Calorias
              </div>
              <div className="font-display text-xl font-semibold tabular-nums">
                1760<span className="text-ink-dim text-sm">/1800</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="relative z-10 px-5 sm:px-10 py-20 max-w-7xl mx-auto border-t border-line/40"
      >
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-loan-bright mb-3">
            {t.landing.features.eyebrow}
          </p>
          <h2 className="font-display font-medium tracking-[-0.03em] text-3xl sm:text-5xl">
            {t.landing.features.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {t.landing.features.list.map((f, i) => {
            const Icon = [Dumbbell, Salad, Camera, MessageSquare][i];
            return (
              <div
                key={i}
                className="group relative rounded-3xl bg-bg-elevated/60 border border-line p-7 hover:border-loan/40 transition-all overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-loan/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="h-11 w-11 rounded-xl bg-loan/15 border border-loan/30 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-loan-tint" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2 tracking-tight">{f.t}</h3>
                  <p className="text-sm text-ink-dim leading-relaxed">{f.d}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="relative z-10 px-5 sm:px-10 py-20 max-w-3xl mx-auto"
      >
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-loan-bright mb-3">
            {t.landing.pricing.eyebrow}
          </p>
          <h2 className="font-display font-medium tracking-[-0.03em] text-3xl sm:text-5xl mb-3">
            {t.landing.pricing.title}
          </h2>
          <p className="text-ink-dim">{t.landing.pricing.sub}</p>
        </div>

        <div className="relative rounded-3xl bg-bg-elevated border border-loan/40 p-8 sm:p-10 overflow-hidden shadow-glow">
          <div className="absolute inset-0 bg-mesh-loan opacity-50 pointer-events-none" />
          <div className="relative">
            <div className="flex items-baseline justify-between mb-1">
              <h3 className="font-display text-2xl font-semibold">{t.landing.pricing.planName}</h3>
              <span className="text-xs text-loan-bright uppercase tracking-wider">popular</span>
            </div>
            <p className="text-sm text-ink-dim mb-6">{t.landing.pricing.planSub}</p>

            <div className="flex items-baseline gap-1 mb-7">
              <span className="font-display text-6xl font-semibold tracking-tight">
                {t.landing.pricing.price}
              </span>
              <span className="text-ink-dim">{t.landing.pricing.per}</span>
            </div>

            <Link href="/checkout" className="block mb-8">
              <Button size="lg" className="w-full">
                {t.landing.pricing.cta}
                <ArrowRight size={18} />
              </Button>
            </Link>

            <p className="text-[11px] uppercase tracking-wider text-ink-dim mb-4">
              {t.landing.pricing.includes}
            </p>
            <ul className="space-y-3">
              {t.landing.pricing.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <Check size={18} className="text-loan-bright mt-0.5 shrink-0" />
                  <span className="text-ink">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-line/40 mt-20 px-5 sm:px-10 py-12 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-lg bg-loan flex items-center justify-center">
              <Dumbbell size={16} className="text-white" />
            </span>
            <span className="font-display text-base font-semibold tracking-tight">
              Loan's App
            </span>
          </div>
          <p className="text-xs text-ink-dim">{t.landing.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
