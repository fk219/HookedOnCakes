# Hooked on Cakes — case study

**Live:** [hookedoncakes.furqankhan.dev](https://hookedoncakes.furqankhan.dev) · **Admin:** [hookedoncakes-admin.furqankhan.dev](https://hookedoncakes-admin.furqankhan.dev) · **Source:** [github.com/fk219/HookedOnCakes](https://github.com/fk219/HookedOnCakes) · **CI:** [ci.yml](https://github.com/fk219/HookedOnCakes/actions/workflows/ci.yml)

![Architecture](architecture.svg)

| Proof | Where |
|---|---|
| Live storefront | https://hookedoncakes.furqankhan.dev |
| Live owner dashboard | https://hookedoncakes-admin.furqankhan.dev |
| Demo owner | `admin@hookedoncakes.example` / `CakeDemo123!` |
| Tests | 48 API tests + 1 Playwright flow; `cd backend && npm test` |
| CI | https://github.com/fk219/HookedOnCakes/actions/workflows/ci.yml |

## Problem

A patisserie needs two products that share one truth: a customer storefront for cakes, custom commissions, checkout, and order history, and an owner back office for catalogue, stock, orders, refunds, customers, and the transactional email queue. The interesting work is not the shop page. It is keeping stock, money, order state, and email consistent when a checkout is retried, a refund is issued, or a webhook arrives twice.

## Constraints

- Two separate React builds (storefront and owner dashboard) must share one API and database.
- Payments are optional; cash-on-delivery must work without a gateway.
- Email cannot rely on outbound SMTP on the free-tier host, so delivery needs an HTTPS transport.
- The owner needs mobile access; the dashboard cannot assume a wide desktop.
- Demo data must be real records, not fabricated dashboard numbers.
- The deployment target is a single Render web service plus Vercel static rewrites.

## Architecture

- **Clients:** React 19/Vite storefront and React 18/Vite owner dashboard, both calling `/api`.
- **API:** one Express service with customer and admin JWT guards, validation middleware, Helmet, CORS, and central error handling.
- **Data:** MongoDB Atlas. Inventory is one row per product size, with atomic reserve/release; orders carry a state machine and an audit trail.
- **Payments:** Razorpay checkout plus a signed webhook verified over the raw request body; cash-on-delivery remains the default.
- **Email:** every intent is written to a Mongo-backed outbox before a worker sends it through Resend's HTTPS API. Failed sends retry with backoff and remain visible to the owner.
- **Media:** Cloudinary through Multer, image-only, 5 MB limit.

## Critical path and failure handling

1. **Checkout retry:** an idempotency key on the order prevents a double order; gateway orders are reused.
2. **Stock race:** the inventory row is reserved atomically before the order is accepted, then released on cancellation or a pre-delivery refund.
3. **Payment race:** webhook signatures are checked with a constant-time comparison; amounts are verified; updates are idempotent.
4. **State drift:** order status changes go through a strict state machine, not free-form updates.
5. **Email failure:** the outbox keeps the message, records the error, and retries. The owner can inspect and retry from the dashboard.
6. **Refund side effects:** restock happens once, tied to the refund transition, not to a UI click.

## Tests and evidence

- **48 API tests** across 7 suites: admin access, API surface, email outbox, inventory/refund, orders, payments, reviews.
- **1 Playwright storefront flow** in CI.
- `npm test` in `backend/`; `npm run build` and `npm run lint` in `admin/`.
- The live `/health` endpoint reports API and database readiness.

## Trade-offs

- **One Express service, not microservices.** The domain is small enough that a single deploy is easier to reason about and cheaper to run. The cost is one blast radius.
- **Document analytics, not a warehouse.** Dashboard totals come from Mongo queries. That is honest at this scale, but it will not survive millions of orders without pre-aggregation.
- **Server-side outbox instead of fire-and-forget email.** More moving parts, but delivery is observable and retryable.
- **Public demo owner credentials.** Deliberate for review; the database is disposable. A real bakery would need invitation-only admin accounts and MFA.
- **Separate admin build.** Independent deploys and a smaller storefront bundle, at the cost of sharing design tokens by copy rather than a package.

## What I would change next

- Move analytics to scheduled aggregation collections instead of scanning orders on each dashboard load.
- Add structured request logs, latency metrics, and an alert on outbox age.
- Split the admin chart bundle so the dashboard's first paint does not carry Recharts.
- Add a real payment reconciliation job and a refund audit export.
- Add MFA and per-owner audit logs before calling this production-ready for a real bakery.

## Review path

Use the [90-second walkthrough](walkthrough.md) and the [security and performance pass](security-performance.md).
