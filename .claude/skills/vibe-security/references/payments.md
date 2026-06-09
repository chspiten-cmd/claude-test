# Payment Security (Stripe)

## Critical Issues

### Price Manipulation

The primary vulnerability in payment systems: "the price comes from the client." Never accept pricing data directly from user requests — retrieve prices server-side using Stripe Price IDs established through the Stripe dashboard or API.

```typescript
// Bad: price from client
const session = await stripe.checkout.sessions.create({
  line_items: [{ price_data: { unit_amount: req.body.price } }]
});

// Good: price from server
const session = await stripe.checkout.sessions.create({
  line_items: [{ price: 'price_1234fromDashboard', quantity: 1 }]
});
```

### Webhook Authentication

Raw request bodies must be preserved before JSON parsing to verify Stripe webhook signatures.
- Express: use `express.raw()` middleware positioned before `express.json()`
- Next.js App Router: use `request.text()` rather than `request.json()`

```typescript
// Next.js App Router
const body = await request.text();
const sig = request.headers.get('stripe-signature')!;
const event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
```

## Validation Requirements

### Subscription Status

Your database — synchronized through webhooks — serves as the authoritative source for subscription information. Relying on login-time session values, client-side flags, or static JWT claims creates security gaps since subscriptions change independently.

### Session Metadata

Only set checkout session metadata server-side during session creation. Client-provided metadata enables attackers to impersonate other users or request unauthorized service tiers.

The overarching principle: trust server-verified data exclusively, never client submissions in payment flows.
