# Hooked on Cakes — security and performance pass

Scope: the critical path from storefront checkout through admin order/refund and the email outbox.

## Authentication and authorization

- Customer and admin tokens are separate guards; every `/api/admin/*` route requires the admin role.
- A customer token is rejected by admin analytics and admin order routes; this is covered by the admin suite.
- Passwords are hashed with bcryptjs; admin credentials come from the environment, not the database seed.

## Rate limits and input validation

- General API: 100 requests / 15 minutes per IP.
- Auth: 5 failed attempts / 15 minutes per IP; successful logins are not counted.
- Password reset: 3 requests / hour.
- Order creation: 10 / hour.
- Reviews: 5 / hour.
- Live check: `POST /api/user/owner` returns `ratelimit-limit: 5`.
- Validation middleware covers register, login, forgot/reset password, order creation, address, review, profile update, and order status.
- Uploads are image-only and capped at 5 MB.

## Payments and webhooks

- Razorpay signatures are verified over the raw request body with a constant-time comparison.
- Amounts are checked before an order is marked paid.
- Payment updates are idempotent; a repeated webhook does not double-apply.
- Cash-on-delivery is the default, so the demo does not require gateway credentials.

## Data integrity and indexes

- Inventory has a unique `(productId, size)` index and atomic reserve/release updates.
- Orders are indexed by buyer/date, status/date, payment status/date, and gateway order id.
- Email outbox is indexed by `(status, nextAttemptAt)` with a TTL expiry.
- Order creation uses an idempotency key; refunds restock once.
- `/health` reports API and database readiness.

## Performance

Measured on the live storefront at 1440×900, warm API:

| Metric | Result |
|---|---|
| LCP | 0.9 s |
| DOMContentLoaded | 1.65 s |
| Load | 1.65 s |

Build output:

| Bundle | Size | Gzip |
|---|---|---|
| Storefront entry | 498.46 kB | 161.20 kB |
| Admin dashboard chunk | 399.51 kB | 109.94 kB |
| Admin shell | 250.12 kB | 83.52 kB |

The admin dashboard chunk is dominated by Recharts. It is route-lazy, so it does not block the storefront or the admin shell.

## Cold start

The Render API sleeps on the free plan. On a cold wake the dashboard can render its analytics error state before the request completes; reload once the API is awake and the real records appear. The demo owner login is environment-based and does not depend on the database being warm.

## Findings

- **No critical authorization or validation gap found** on the reviewed path.
- The auth limiter does not skip in test mode, but successful requests are excluded, so it does not mask brute-force behavior.
- The public demo owner is intentionally shared. For a real deployment, move admin accounts to invitation-only access, add MFA, and keep credentials in a secret manager.
- Analytics still scans order documents on request. At higher volume it should move to scheduled aggregates.
- Next performance step: split or replace the Recharts dashboard bundle for small screens and add explicit cache headers for static assets.

## Verification commands

```bash
cd backend && npm test
cd admin && npm run build && npm run lint
```
