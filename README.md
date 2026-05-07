# Loan's App

> Mobile-first fitness platform — clients train and eat under a coach's guidance, all in one app. Subscription-based, multilingual, dark-themed.

**Status:** Working web prototype (pixel-faithful to the Figma mocks). Not production yet — see [Roadmap](#roadmap) for what's stubbed and what's wired up.

> ⚠️ **Name placeholder.** "Loan's App" is a working title — easy to rename later (one search-and-replace through `lib/i18n/*` plus the logo in the layouts).

---

## Demo tour

| Route               | What it is                                                         |
| ------------------- | ------------------------------------------------------------------ |
| `/`                 | Public landing page — hero, features, pricing, footer              |
| `/login`            | Login stub (any email/password → `/app/treino`)                    |
| `/checkout`         | Subscription checkout — calls `/api/stripe/checkout`               |
| `/app/treino`       | Client home: today's workout, exercise list, coach card            |
| `/app/treino/[id]`  | Exercise detail with GIF area, sets/reps/rest, instructions        |
| `/app/dieta`        | Diet plan: calorie ring, macros, meal cards                        |
| `/app/dieta/registros` | Diet history with custom/plan badges                            |
| `/app/feed`         | Coach feed — posts, likes, comments                                |
| `/app/conta`        | Profile, streak, settings                                          |
| `/app/corpo`        | Monthly body check (3 photos: front / side / back)                 |
| `/app/shape`        | Alias of `/app/corpo`                                              |
| `/app/feedbacks`    | Workout feedback log (difficulty, notes, timestamps)               |
| `/admin`            | Admin dashboard: KPIs, sparkline, recent activity                  |
| `/admin/clients`    | Searchable client table, status badges, actions                    |
| `/admin/exercises`  | Exercise grid w/ GIF placeholders + R2 upload zone                 |
| `/admin/plans`      | Pro plan card with Stripe product/price/webhook fields             |

The phone shell (`PhoneFrame`) shows an iPhone bezel on desktop ≥640 px and goes edge-to-edge on real mobile.

---

## What's actually built

### Front-end ✅

- **Next.js 14 App Router** + TypeScript + Tailwind 3.4
- Bespoke design system (no off-the-shelf UI kit) — see `tailwind.config.ts`
- Custom components (`Button`, `Avatar`, `MacroRing`, `MacroBar`, `PhoneFrame`, `BottomNav`, `TopBar`, `LanguageSwitcher`)
- Dark theme: `#0E0F11` bg / `#191A1C` surface / `#05DF72` accent
- Macro accents: protein orange / carbs blue / fat yellow
- Display font: **Bricolage Grotesque** · Body font: **Onest**
- Mobile-first layouts; phone-bezel mockup on desktop
- Animated fade-ups, mesh-radial gradient hero, grain texture overlay

### i18n ✅

- 4 locales: **pt-BR** (master), **pt-PT**, **en-US**, **es**
- Provider in `lib/i18n/index.tsx` · localStorage-backed switcher in the navbar
- Add a locale: create `lib/i18n/[locale].ts`, add to `dictionaries` map and `localeMeta`

### Database schema ✅

- `data/schema.sql` — Postgres schema for Supabase
- Tables: `profiles`, `subscriptions`, `exercises`, `workout_programs`, `workout_sessions`, `workout_session_exercises`, `workout_logs`, `diet_plans`, `meals`, `diet_logs`, `body_checks`, `feed_posts`, `feed_reactions`, `feed_comments`
- Row-level security policies included
- Multilingual columns on `exercises` (name_pt, name_en, name_es, instructions_pt…)

### Stubbed (working but not wired) ⚠️

- **Auth.** `/login` is a form that redirects. Swap in Supabase auth.
- **Stripe.** `/api/stripe/checkout` will create a real session if `STRIPE_SECRET_KEY` + `STRIPE_PRICE_ID` exist; otherwise returns a demo redirect URL.
- **Admin actions.** Buttons render confirm dialogs but don't hit a backend yet.
- **Exercise GIFs.** Cards show a placeholder block — point them at your R2 public URL.
- **Mock data.** `lib/mock-data.ts` — 12 sample exercises, 4 meals, 3 feed posts, 8 clients. Replace with Supabase queries.

---

## Tech stack — and why

| Layer       | Choice                          | Why                                                                            |
| ----------- | ------------------------------- | ------------------------------------------------------------------------------ |
| Framework   | Next.js 14 (App Router)         | One codebase for landing + app + admin + API; great Vercel deploys             |
| Styling     | Tailwind + custom design tokens | No shadcn lock-in, pixel control over every screen                             |
| State       | React state + localStorage      | Adequate until we add Supabase; no Redux complexity needed                     |
| Backend     | Supabase (planned)              | Postgres + auth + storage + RLS in one box; ships in a weekend                 |
| Payments    | Stripe Checkout + webhooks      | Subscriptions with no PCI scope                                                |
| Asset CDN   | **Cloudflare R2** + custom domain | **Zero egress fees** — critical for 200 GIFs streamed daily to thousands of users |
| Mobile      | React Native via Expo (planned) | Share UI primitives via the monorepo migration below                           |
| Hosting     | Vercel                          | First-class Next.js host                                                       |

### Why R2 over S3/Cloudinary

- **S3** charges for egress — at scale, GIFs streamed to 1k+ users daily get expensive fast.
- **Cloudinary** is great but pricy beyond the free tier; transformations aren't needed if you pre-encode GIFs once.
- **R2** is S3-compatible, zero egress, ~$0.015 per GB stored. With ~200 exercises × ~2 MB GIFs = 400 MB total → essentially free.
- Alt: **Bunny.net** if R2 latency in BR ever bites (it shouldn't — Cloudflare has BR edge nodes).

---

## Running locally

```bash
git clone <your-repo>
cd loans-app
npm install
cp .env.example .env.local   # fill in real keys when you have them
npm run dev
```

Open http://localhost:3000.

The app runs fully **without env vars** — Stripe falls back to a demo redirect, and pages use mock data. You only need to fill `.env.local` once you wire up Supabase / real Stripe.

---

## Deployment — GitHub → Vercel (3 minutes, zero config)

This is the fastest path to a live URL you can share. Vercel deploys Next.js apps natively, has a generous free tier, and gives you a clean `loans-app.vercel.app` URL out of the box.

### Step 1 — Push to GitHub

```bash
cd loans-app
git init
git add .
git commit -m "Initial commit — Loan's App prototype"
git branch -M main
# Create a repo at https://github.com/new (private or public, your call)
git remote add origin https://github.com/<your-username>/loans-app.git
git push -u origin main
```

Or with the GitHub CLI:

```bash
gh repo create loans-app --private --source=. --push
```

### Step 2 — Connect to Vercel

1. Go to **https://vercel.com/new**
2. Sign in with GitHub if you haven't
3. Click **Import** next to your `loans-app` repo
4. Leave everything default (Vercel auto-detects Next.js)
5. Click **Deploy**

That's it. ~60 seconds later you'll have a live URL like `https://loans-app-<hash>.vercel.app`.

### Step 3 — (Optional) Add a custom domain

In the Vercel project: **Settings → Domains → Add**. Point your DNS at Vercel's nameservers. Done.

### Step 4 — (Optional) Add real env vars

Once you have Stripe / Supabase / R2 keys, add them in **Vercel → Settings → Environment Variables**. Vars from `.env.example` map 1:1. Redeploy and the stubs become real.

> 💡 Every push to `main` auto-deploys. Pull requests get their own preview URL. This is the workflow.

---

## Wiring up the real services

### Supabase (auth + DB)

```bash
# 1. Create a project at https://supabase.com/dashboard
# 2. Open the SQL editor, paste data/schema.sql, run.
# 3. Settings → API → copy URL + anon key + service role key.
# 4. Paste into .env.local.
# 5. Add @supabase/ssr to package.json, replace mock-data calls.
```

The schema has RLS turned on — clients only see their own data, coaches see their assigned clients.

### Stripe (subscriptions)

```bash
# 1. Dashboard → Products → New → "Loan's Pro" → recurring $100/mo USD.
# 2. Copy the price ID (price_xxx) into STRIPE_PRICE_ID.
# 3. Copy your secret key into STRIPE_SECRET_KEY.
# 4. (Production) Set up a webhook at /api/stripe/webhook for:
#    - checkout.session.completed
#    - customer.subscription.updated
#    - invoice.payment_failed
# 5. Copy the webhook signing secret into STRIPE_WEBHOOK_SECRET.
```

The `/checkout` page already calls `/api/stripe/checkout` — once env vars are in place, it'll redirect to a real Stripe-hosted page.

### Cloudflare R2 (exercise GIFs)

```bash
# 1. Cloudflare dashboard → R2 → create bucket "loans-app-gifs".
# 2. Bucket → Settings → Custom Domains → connect "gifs.your-domain.com".
# 3. R2 → Manage R2 API Tokens → create token (Object Read & Write).
# 4. Paste keys into .env.local.
# 5. Upload GIFs with consistent slug naming: <exercise-id>.gif
#    (e.g. flat-bench-press.gif, barbell-squat.gif, …)
# 6. Reference in DB as: `${R2_PUBLIC_URL}/${exercise.id}.gif`
```

Tip: pre-compress GIFs with [gifski](https://gif.ski) — drops file size 30–60 % with no visible quality loss.

---

## Roadmap

### Sprint 1 — make the prototype real (1–2 weeks)

- [ ] Wire Supabase auth (replace `/login` stub)
- [ ] Replace `lib/mock-data.ts` with Supabase queries
- [ ] Wire real Stripe checkout + webhook → write to `subscriptions` table
- [ ] Upload first 50 exercise GIFs to R2
- [ ] Real client → coach assignment in admin

### Sprint 2 — coach-side tooling (2–3 weeks)

- [ ] Coach dashboard (separate from admin) — see assigned clients
- [ ] Workout program builder (drag-drop exercises into days)
- [ ] Diet plan builder (food DB + macro auto-calc)
- [ ] Body check review screen (compare months side-by-side)

### Sprint 3 — split into a monorepo + native mobile (1 month)

When the web prototype matures, split into:

```
apps/
  landing/        # marketing site (this app's `/` route)
  web/            # /app/* — keep as PWA fallback
  admin/          # /admin/*
  mobile/         # Expo / React Native — share screens via packages/ui
packages/
  ui/             # Button, Avatar, MacroRing, etc.
  i18n/           # the dictionaries
  db/             # Supabase types + queries
  config/         # Tailwind preset, ts config, eslint
```

Tooling: [Turborepo](https://turbo.build) + pnpm workspaces. Most components in `components/ui/*` and `components/app/*` translate cleanly to React Native because they don't depend on the DOM.

### Sprint 4 — growth features

- [ ] Push notifications (workout reminders, coach replies)
- [ ] Apple Health / Google Fit sync (steps, weight)
- [ ] In-app video calls with coach (Daily.co or Twilio)
- [ ] Referral program (`?ref=username` → 1 month free)
- [ ] Affiliate coach program (revenue share via Stripe Connect)

---

## Project structure

```
loans-app/
├── app/
│   ├── page.tsx                    # Landing
│   ├── login/page.tsx              # Auth stub
│   ├── checkout/page.tsx           # Stripe checkout
│   ├── app/                        # Client app (mobile)
│   │   ├── layout.tsx              # Phone shell + bottom nav
│   │   ├── treino/                 # Workouts
│   │   ├── dieta/                  # Diet
│   │   ├── feed/                   # Coach feed
│   │   ├── conta/                  # Profile
│   │   ├── corpo/, shape/          # Body check (monthly)
│   │   └── feedbacks/              # Workout feedback log
│   ├── admin/                      # Admin panel (desktop)
│   │   ├── layout.tsx              # Sidebar + content
│   │   ├── page.tsx                # Dashboard
│   │   ├── clients/page.tsx        # Searchable table
│   │   ├── exercises/page.tsx      # GIF library
│   │   └── plans/page.tsx          # Stripe plan config
│   └── api/stripe/checkout/route.ts
├── components/
│   ├── ui/                         # Primitives (button, avatar, ring)
│   ├── app/                        # App-specific (phone-frame, bottom-nav, top-bar)
│   └── language-switcher.tsx
├── lib/
│   ├── i18n/                       # 4 locales + provider
│   ├── mock-data.ts                # Stand-in data — swap for Supabase
│   └── utils.ts                    # cn(), initials()
├── data/
│   └── schema.sql                  # Postgres schema for Supabase
├── tailwind.config.ts              # Design tokens
└── README.md                       # ← you are here
```

---

## License

Private — all rights reserved (for now). Set this once the project's positioning is clearer.
