# Hooked on Cakes — 90-second walkthrough

**Demo owner:** `admin@hookedoncakes.example` / `CakeDemo123!`

Open the [storefront](https://hookedoncakes.furqankhan.dev) and the [owner dashboard](https://hookedoncakes-admin.furqankhan.dev) beforehand so the free-tier API is awake. If the dashboard shows zero records after a long idle, sign out and sign in once.

| Time | What to show | What to say |
|---|---|---|
| 0:00–0:10 | Storefront home | “One Express API and MongoDB back both a customer storefront and an owner dashboard. The storefront is where the order starts.” |
| 0:10–0:25 | Shop → a cake product | “The catalogue is real product data with sizes, filters, reviews, and stock. The atelier is a separate commission brief, not a cart shortcut.” |
| 0:25–0:40 | Cart → checkout | “Checkout writes an idempotent order and reserves the inventory row for the selected size. If the client retries, it gets the same order, not a second one.” |
| 0:40–0:55 | Owner dashboard | “The owner sees revenue, open orders, recent dockets, and catalogue counts. These are the same records the storefront just wrote; there are no sample numbers.” |
| 0:55–1:10 | Orders → change status / refund | “Order transitions go through a strict state machine. A refund releases stock once and records the money movement; it cannot double-restock.” |
| 1:10–1:25 | Email outbox | “Every email is written to a Mongo outbox before it is sent through Resend. Failures retry with backoff and stay visible here instead of disappearing.” |
| 1:25–1:30 | Close | “The hard part is the consistency between stock, money, order state, and email — not the shop page.” |

## If asked for the hardest part

The refund/restock path. A refund is both a payment transition and an inventory transition, and either one can be retried. The implementation ties the restock to the refund transition and keeps the order audit trail, so a retry cannot release stock twice.
