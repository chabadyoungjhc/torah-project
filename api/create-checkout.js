// /api/create-checkout.js
// Vercel serverless function that creates a Stripe Checkout Session.
// Environment variables required (set in Vercel dashboard):
//   STRIPE_SECRET_KEY    - your Stripe secret key (sk_live_... or sk_test_...)
//   SITE_URL             - your deployed URL, e.g. https://torah.chabadyounghjc.com

import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  // CORS (in case page is hosted on a different domain)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { dedications, dedicationFor, firstName, lastName, email, phone, address, notes } = req.body;

    if (!Array.isArray(dedications) || dedications.length === 0) {
      return res.status(400).json({ error: 'No dedications selected' });
    }

    // Build Stripe line items — one per dedication
    const line_items = dedications.map(d => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: `Torah Dedication — ${d.name}`,
          description: d.hebrew ? `${d.hebrew} • In memory of Jonathan "Johnny" Ellis A"H` : `In memory of Jonathan "Johnny" Ellis A"H`,
        },
        unit_amount: Math.round(d.price * 100), // Stripe wants cents
      },
      quantity: d.qty || 1,
    }));

    const site = process.env.SITE_URL || `https://${req.headers.host}`;

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items,
      customer_email: email,
      success_url: `${site}/thank-you.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/index.html#dedications`,
      metadata: {
        dedicationFor: dedicationFor || '',
        donorName: `${firstName || ''} ${lastName || ''}`.trim(),
        phone: phone || '',
        address: address || '',
        notes: notes || '',
        dedicationSummary: dedications.map(d => `${d.name}${d.qty > 1 ? ` × ${d.qty}` : ''}`).join(', '),
      },
      payment_intent_data: {
        description: `Torah Dedication for ${firstName || ''} ${lastName || ''}`.trim(),
        metadata: {
          dedicationFor: dedicationFor || '',
        },
      },
    });

    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error('Stripe error:', err);
    return res.status(500).json({ error: err.message });
  }
}
