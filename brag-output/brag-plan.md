# Brag Plan: HookedOnCakes

## What is this app?
A patisserie platform with two React builds — a customer storefront (cakes, custom commissions, checkout, order history) and an owner back office (catalogue, stock, orders, refunds, customers, email queue) — sharing one API and one Mongo database. The hard work is keeping stock, money, order state, and email consistent through retries, refunds, and duplicate webhooks.

## The angle
Two storefronts, one truth. The consistency machinery is the story: idempotent checkout, atomic stock reservation, a strict order state machine, and an outbox that never loses an email.

## Hook (first 2-3 seconds)
"Two storefronts." cream on dark chocolate — then honey: "One truth."

## Key moments (the middle)
- A checkout card retries: the idempotency key returns the same order — "retried → same order, no double".
- A stock row: "Midnight Berry · 8-inch · qty 3" reserves atomically; refund releases it — qty dips and returns.
- The email outbox: intent written before send; a failed send retries with backoff; the owner's dashboard shows it and can resend.

## Outro / punchline
"HookedOnCakes." then "Sweet shop, hard problems solved."

## User flow worth showing
Checkout retry → stock reserve/release → outbox retry. Centerpiece: the idempotency key.

## Voiceover script
1. "Two storefronts. One truth." (~2.6s)
2. "Checkout retries hit an idempotency key. Same order. Never a double." (~4.6s)
3. "Stock is reserved atomically before the order is accepted — and released on refund." (~5s)
4. "Email writes to an outbox before it sends. Failures retry, visibly." (~4.4s)
5. "HookedOnCakes. Sweet shop, hard problems solved." (~3.4s)

## Tone
- Preset: polished
- Creative direction: a pâtisserie at night — dark chocolate, cream, honey light, one berry accent
- Interpretation: warm but rigorous; consistency beats sweetness

## Format: landscape — 1920×1080
## Duration: ~21s (flex to VO)

## Visual identity (from the project)
- Background: #0c0708 (dark chocolate); panel #160d0f / #1b0f11
- Text: #f8e9d8 (cream); muted rgba(248,233,216,0.62)
- Accent: #e7b45e (honey), #ff3f6f (berry), #9bb27b (pistachio)
- Fonts: Playfair Display (Gilda Display stand-in), Inter (Manrope stand-in), IBM Plex Mono
- Strongest visual element: the idempotency key returning the same order

## Share copy (draft)
HookedOnCakes: a patisserie storefront and owner dashboard sharing one truth. Retried checkouts hit an idempotency key, stock is reserved atomically and released on refund, and email goes through an outbox that retries visibly — stock, money, order state, and email never drift apart.

## Audio direction
- Role: warm night-cafe bed
- Music: happy-beats-business-moves-vol-11
- Music treatment: volume ~0.11, fade out last 1.5s
- Music cue guidance: detect via `npx hyperframes beats`; lock the "same order" flip and the outbox retry
- Audio-reactive treatment: none
- SFX posture: soft ticks; one flip hit
- Audio-coupled moments: retry chip, stock dip/return, outbox retry
- Restraint rule: warm restraint

## Captions (drops, bottom-left)
1. "Two storefronts. One truth."
2. "Same order. Never a double."
3. "Reserved atomically."
4. "Outbox before send."
5. "Sweet shop, hard problems."

## Storyboard

### Scene 1 — Hook — 3.2s
Dark chocolate. "Two storefronts." cream; "One truth." honey with a hairline rule. VO 1. Caption 1.
Sequential/interaction: none
Audio intent: warm open
Audio-coupled idea: rule tick
Music: low
Transition mood: soft → Scene 2

### Scene 2 — The retry — 4.6s
Kicker "CHECKOUT · RETRY". An order card: "order #8-331 · Midnight Berry 8-inch · £42". A chip "attempt 2 · same key" slides in; the card stamps "SAME ORDER — no double charge" in pistachio. VO 2. Caption 2.
Sequential/interaction: yes — chip slide, stamp
Audio intent: the payoff
Audio-coupled idea: flip on stamp
Music: continues
Transition mood: clean → Scene 3

### Scene 3 — The reserve — 4.6s
Kicker "STOCK · ATOMIC". An inventory row: "Midnight Berry · 8-inch · qty 3". Two events: "reserved → qty 2" (honey) then "refund → released → qty 3" (pistachio). Sub-line: "reserved before the order is accepted". VO 3. Caption 3.
Sequential/interaction: yes — two events
Audio intent: mechanical trust
Audio-coupled idea: tick per event
Music: continues
Transition mood: clean → Scene 4

### Scene 4 — The outbox — 4.6s
Kicker "EMAIL · OUTBOX FIRST". An outbox card: "intent → welcome@… → written before send". A "send failed" berry chip; then "retry #1 · backoff 30s · sent". Sub: "the owner sees every send". VO 4. Caption 4.
Sequential/interaction: yes — fail chip, retry
Audio intent: resolution of doubt
Audio-coupled idea: tick on retry
Music: low
Transition mood: soft → Scene 5

### Scene 5 — Outro — 3.2s
"HookedOnCakes." + "Sweet shop, hard problems solved." VO 5. Caption 5. Music fades.
Sequential/interaction: none
Audio intent: resolution
Audio-coupled idea: low landing
Music: fades

**Music mood for this video:** warm night-cafe
**Audio summary:** quiet bed; the "same order" stamp and the retry are the accents.
