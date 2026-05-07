import { NextResponse } from 'next/server';

/**
 * Stripe Checkout — creates a real session if env vars are set,
 * otherwise returns a demo URL so the prototype still navigates.
 *
 * Env vars (set in Vercel dashboard):
 *   STRIPE_SECRET_KEY = sk_test_... or sk_live_...
 *   STRIPE_PRICE_ID   = price_... (the recurring $100/mo price)
 *   NEXT_PUBLIC_APP_URL = https://your-app.vercel.app
 */
export async function POST() {
  const secret = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env.STRIPE_PRICE_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  // No Stripe configured → demo mode (prototype still works without real keys)
  if (!secret || !priceId) {
    return NextResponse.json({
      url: `${appUrl}/app/treino`,
      demo: true,
      message: 'Stripe not configured — falling back to demo redirect.'
    });
  }

  // Real Stripe mode
  try {
    const params = new URLSearchParams();
    params.append('mode', 'subscription');
    params.append('line_items[0][price]', priceId);
    params.append('line_items[0][quantity]', '1');
    params.append('success_url', `${appUrl}/app/treino?session_id={CHECKOUT_SESSION_ID}`);
    params.append('cancel_url', `${appUrl}/checkout`);
    params.append('allow_promotion_codes', 'true');

    const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: data.error?.message || 'Stripe error' },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: data.url });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
