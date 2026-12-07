# Hooked on Cakes

> A patisserie storefront with the back office to match.

[![Live demo](https://img.shields.io/badge/live-hookedoncakes.furqankhan.dev-2ea44f?style=flat-square)](https://hookedoncakes.furqankhan.dev)
[![Portfolio](https://img.shields.io/badge/portfolio-furqankhan.dev-111111?style=flat-square)](https://furqankhan.dev)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

Hooked on Cakes is a full-stack patisserie demo: a React storefront for browsing cakes and commissioning a celebration cake, a separate owner dashboard for the catalogue and orders, and one Express API behind both. It is a portfolio build, not a live bakery, and it does not take real payments.

Part of [Furqan Khan's portfolio](https://furqankhan.dev).

## Review this project

- [Case study](docs/case-study.md): problem, constraints, architecture, failure handling, trade-offs.
- [Architecture](docs/architecture.svg): one diagram of the storefront, admin, API, outbox, and payments.
- [90-second walkthrough](docs/walkthrough.md): the exact demo path and what to say.
- [Security and performance pass](docs/security-performance.md): authz, rate limits, validation, indexes, bundle sizes, and live LCP.
- [CI](https://github.com/fk219/HookedOnCakes/actions/workflows/ci.yml): 48 API tests plus the storefront flow.

**Live:** https://hookedoncakes.furqankhan.dev · **Source:** https://github.com/fk219/HookedOnCakes · **Case study:** https://furqankhan.dev

## What it is

The project has three deployable pieces:

- `frontend` is the customer storefront: home, shop, product pages, cake atelier, cart, checkout, profile, addresses, and order history.
- `admin` is the owner dashboard under `/admin/`: analytics, products, orders, customers, and settings.
- `backend` is a single Express API with MongoDB, JWT authentication, Cloudinary uploads, optional Razorpay payments, and Nodemailer hooks.

The storefront and admin app are separate React builds, but they share the same API and database. This is a single Express service, not a microservice deployment.

## The signature idea

The cake atelier is the storefront's centrepiece. A customer chooses:

- a 0.5 kg or 1 kg format,
- a crumb (dark chocolate, red velvet, or mango),
- a finish (cocoa glaze, ivory buttercream, pistachio, or berry),
- and an inscription of up to 28 characters.

The estimate updates with the selected size and crumb. The panel pairs the selection with a reference photograph, records the details in a docket, and produces a review dialog with an email handoff. The atelier is a commission brief, not a cart product; the shop handles ordinary product orders.

The owner dashboard closes the loop: the same catalogue and order records drive revenue and order charts, product management, order status updates, and customer management.

## What works

### Customer storefront

- Browse cakes with search, category, price, shape, flavour, eggless, and bestseller filters.
- Sort by price, newest, or rating.
- Open a product page with sizes, price, description, reviews, and a rating summary.
- Build a cake brief in the atelier with a live estimate, reference photograph, docket, and email handoff.
- Cart, delivery details, cash-on-delivery checkout, and order history.
- Customer profile, saved addresses, and order status display.
- Product reviews with one review per customer. Submitting again updates the existing review and recalculates the average.
- Transactional email hooks for welcome, order confirmation, order status updates, refunds and password reset. Every intent is written to a Mongo-backed outbox before a worker sends it; failed deliveries retry with backoff.

### Owner dashboard

- Revenue and order analytics: totals, recent orders, order-status breakdown, sales trend, popular products, and category sales.
- Product create, edit, delete, and image upload.
- Order list, order detail, status updates through the strict order state machine, mark-paid, refunds, and the inventory ledger with per-size stock.
- Email outbox with status counts, recent messages, failure reasons and a retry action.
- Customer list with search, order counts, and account activation toggles.
- Seeded owner access. A shopper account cannot enter the dashboard.

### API and security

- Public `GET /health` reports API and database readiness.
- JWT authentication with separate customer and admin guards.
- Helmet security headers and rate limits on the general API, auth, password reset, orders, and reviews.
- Input validation middleware on auth, profile, address, order, review, and status writes.
- Razorpay webhook signature verification over the raw request body with constant-time comparison, amount checks, and idempotent payment updates.
- Order-creation idempotency keys and gateway-order reuse, so a retried checkout does not create a second order or payment.
- Cloudinary uploads through Multer, limited to images and 5 MB per file.
- A central error handler for validation, cast, duplicate-key, Multer, and unknown errors.
- Mongoose schema validation and a unique index on user email.

## Screenshots

| Storefront | Cake atelier |
|---|---|
| ![Hooked on Cakes storefront](docs/home.png) | ![Hooked on Cakes cake atelier](docs/atelier.png) |

## Tech stack in detail

| Layer | Technology | What it does here |
|---|---|---|
| Storefront | React 19, Vite 6, Tailwind CSS, React Router 6, GSAP | Shopping, atelier, cart, checkout, account pages |
| Admin | React 18, Vite 5, Tailwind CSS, Recharts | Owner dashboard and management screens |
| API | Node.js, Express 4 | REST service under `/api`, CORS, Helmet, central errors |
| Data | MongoDB, Mongoose 8 | `User`, `Product`, `Inventory`, and `Order` models |
| Inventory | MongoDB atomic updates | One stock row per product size, reserved on order creation and released on cancellation or a pre-delivery refund |
| Auth and validation | `jsonwebtoken`, `bcryptjs`, `validator` | Customer and owner tokens, password hashing, request validation |
| Media | Cloudinary, Multer | Product image upload with type and size limits |
| Payments | Cash on delivery; optional Razorpay SDK | Order records plus optional gateway order and webhook endpoints |
| Email | Nodemailer + Resend HTTP + Mongo outbox | Welcome, order confirmation, status update, refund, and password reset mail with retries and an owner queue |
| Tests | Jest 30, Supertest, `mongodb-memory-server` | 48 API tests against an in-memory database, plus one Playwright storefront flow |
| Deployment | Vercel rewrites, Render web service, Railway config | Static frontends and one Express service |

## Architecture

The browser apps call `/api`. In production, the Vercel projects rewrite `/api/:path*` to the Render API. Locally, Vite serves the apps and `VITE_BACKEND_URL` points at `http://localhost:5000`. The API talks to MongoDB Atlas, Cloudinary, an SMTP provider, and optionally Razorpay.

```
Storefront (5173) ──┐
                    ├── /api ──> Express API ──> MongoDB Atlas
Admin (5174/admin) ─┘                │
                                     ├──> Cloudinary (product images)
                                     ├──> SMTP (transactional email)
                                     └──> Razorpay (optional gateway + webhook)
```

Repository layout:

```
frontend/              React 19 storefront
  src/
    components/        shop, atelier, reviews, layout
    pages/             home, shop, product, cart, checkout, profile, orders
admin/                 React 18 owner dashboard
  src/
    components/        dashboard charts, layout
    pages/             dashboard, products, orders, users, settings
backend/
  config/              MongoDB and Cloudinary setup
  controllers/         auth, products, orders, admin
  middleware/          auth, validation, rate limits, uploads
  models/              User, Product, Inventory, Order, EmailOutbox
  routes/              user, product, order, payment, admin
  services/            inventory, order state machine, transactions, email outbox
  scripts/             seed admin and demo accounts, seed products, e2e server, order load test
  tests/               7 API suites
  utils/               email, demo accounts
  server.js
docs/
scripts/copy-builds.js
render.yaml
railway.json
```

## Run it locally

### Prerequisites

- Node.js 22 (the version in `.nvmrc` and CI)
- MongoDB running locally, or a MongoDB Atlas URI
- Cloudinary credentials for image uploads, optional for browsing
- Razorpay and SMTP credentials, optional for the local demo

### Install

```bash
npm run install:all
```

This installs dependencies in `backend`, `frontend`, and `admin`.

### Environment

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
cp admin/.env.example admin/.env
```

| Name | Required | Purpose |
|---|---|---|
| `MONGO_URI` | Yes | MongoDB connection string. The backend also accepts `MONGODB_URI` and `MONGODB_URL` as aliases. |
| `JWT_SECRET` | Yes | Signs customer and owner tokens. |
| `ADMIN_NAME` | No | Display name for the seeded owner. |
| `ADMIN_EMAIL` | Yes for seeding | Owner login email. |
| `ADMIN_PASSWORD` | Yes for seeding | Owner login password. |
| `DEMO_EMAIL` | No | Demo shopper email; defaults are used if unset. |
| `DEMO_PASSWORD` | No | Demo shopper password; defaults are used if unset. |
| `CLOUDINARY_CLOUD_NAME` | For uploads | Cloudinary cloud name. |
| `CLOUDINARY_API_KEY` | For uploads | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | For uploads | Cloudinary API secret. |
| `RAZORPAY_KEY_ID` | No | Enables Razorpay order creation when paired with the secret. |
| `RAZORPAY_KEY_SECRET` | No | Razorpay API secret. |
| `RAZORPAY_WEBHOOK_SECRET` | No | Verifies Razorpay webhook signatures. |
| `EMAIL_HOST` | No | SMTP host for the fallback transport; use `smtp.resend.com`. |
| `EMAIL_PORT` | No | SMTP port; `587`. |
| `EMAIL_USER` | No | SMTP username; `resend`. |
| `EMAIL_PASS` | No | Resend API key used as the SMTP password and HTTP fallback. |
| `RESEND_API_KEY` | No | Optional explicit key for the Resend HTTP transport. |
| `EMAIL_FROM` | No | Sender address; defaults to `no-reply@furqankhan.dev`. |
| `EMAIL_REPLY_TO` | No | Reply-to address, normally `furqank219@gmail.com`. |
| `EMAIL_OUTBOX_INTERVAL_MS` | No | Worker poll interval; defaults to 10,000 ms. |
| `EMAIL_OUTBOX_MAX_ATTEMPTS` | No | Delivery attempts before a message is marked failed; defaults to 5. |
| `EMAIL_OUTBOX_BATCH_SIZE` | No | Messages processed per poll; defaults to 5. |
| `EMAIL_OUTBOX_LEASE_MS` | No | Claim lease before another worker can reclaim a message; defaults to 60,000 ms. |
| `CORS_ORIGINS` | No | Comma-separated browser origins. Falls back to local and production defaults. |
| `PORT` | No | API port; defaults to `5000`. |
| `NODE_ENV` | No | Runtime mode. |
| `VITE_BACKEND_URL` | No | API base for the frontends. Defaults to `http://localhost:5000` in development and same-origin in production. |

The full list, including accepted legacy aliases, is in [`backend/.env.example`](backend/.env.example). Never commit a real `.env` file.

### Seed and run

```bash
npm run seed:accounts --prefix backend
npm run dev:backend
npm run dev:frontend
npm run dev:admin
```

Run the three development commands in separate terminals.

| App | URL |
|---|---|
| Storefront | http://localhost:5173 |
| Admin | http://localhost:5174/admin/ |
| API | http://localhost:5000 |

`seed:accounts` creates or updates the owner account and creates the demo shopper. The API also ensures the demo shopper exists on startup when it is not running under test.

### Demo access

| Role | Email | Password |
|---|---|---|
| Owner | `admin@hookedoncakes.example` | `CakeDemo123!` |
| Shopper | `demo@hookedoncakes.example` | `CakeDemo123!` |

The sign-in screens include demo buttons. You can also create a customer account from the storefront. All products, orders, accounts, and revenue figures are demo data.

The live demo uses the accounts above. A fresh local install seeds the owner from `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `backend/.env`, so sign in with those values if you changed them.

### Production build

```bash
npm run build
npm start
```

The build copies the storefront and admin bundles into `backend/public/`. `npm start` serves the storefront at `/` and the admin app at `/admin/` from the single Express process on port 5000. Vercel deployments use the separate `frontend` and `admin` builds instead.

## API

All routes are under `/api` except the health check. Protected routes use `Authorization: Bearer <token>`.

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/health` | API and database readiness. |
| `POST` | `/api/user/register` | Create a customer account. |
| `POST` | `/api/user/login` | Customer sign-in. |
| `POST` | `/api/user/owner` | Owner sign-in. |
| `POST` | `/api/user/forgot-password` | Create a reset token and send the reset email. |
| `POST` | `/api/user/reset-password` | Set a new password with a valid reset token. |
| `GET` | `/api/user/profile` | Read the signed-in customer's profile. |
| `PUT` | `/api/user/profile` | Update name, phone, or profile fields. |
| `POST` | `/api/user/address` | Add a saved address. |
| `PUT` | `/api/user/address/:addressId` | Update a saved address. |
| `DELETE` | `/api/user/address/:addressId` | Delete a saved address. |
| `GET` | `/api/product/list` | List products with filter, search, and sort query parameters. |
| `GET` | `/api/product/single/:id` | Read one product with its sizes and reviews. |
| `GET` | `/api/product/:id/reviews` | List reviews for a product. |
| `POST` | `/api/product/:id/reviews` | Add or update the signed-in customer's review. |
| `POST` | `/api/product/add` | Owner-only product creation with up to four images. |
| `PUT` | `/api/product/edit/:id` | Owner-only product update. |
| `DELETE` | `/api/product/remove/:id` | Owner-only product deletion. |
| `POST` | `/api/order/create` | Create an order from cart items and a delivery address. |
| `GET` | `/api/order/my` | List the signed-in customer's orders. |
| `GET` | `/api/order/single/:id` | Read one of the customer's orders. |
| `POST` | `/api/order/:id/cancel` | Cancel an unpaid order and return its reserved stock. |
| `GET` | `/api/order/admin/list` | Owner-only list of every order. |
| `PATCH` | `/api/order/admin/:id/status` | Owner-only state-machine transition; records the audit entry and restocks a cancellation. |
| `POST` | `/api/order/admin/:id/mark-paid` | Owner-only cash payment record. |
| `POST` | `/api/order/admin/:id/refund` | Refund a paid order, call Razorpay in real mode, and restock when it has not been delivered. |
| `POST` | `/api/payment/razorpay/create` | Create or reuse a Razorpay order for an existing order. |
| `POST` | `/api/payment/razorpay/verify` | Verify a checkout signature and mark the order paid. |
| `POST` | `/api/payment/razorpay/webhook` | Verify the raw-body signature, check the amount, and mark the order paid idempotently. |
| `GET` | `/api/admin/analytics` | Owner dashboard totals, trends, and breakdowns. |
| `GET` | `/api/admin/users` | Paginated customer list with order counts. |
| `PATCH` | `/api/admin/users/:userId/status` | Activate or deactivate a customer account. |
| `GET` | `/api/admin/inventory` | List stock rows with product names and sizes. |
| `PATCH` | `/api/admin/inventory` | Set the stock for one product size. |
| `GET` | `/api/admin/emails` | List recent outbox messages and status counts; filter by `status`. |
| `POST` | `/api/admin/emails/:id/retry` | Reset a failed message to pending. |

## Tests

```bash
cd backend
npm install
npm test
```

The suite has 48 tests in seven files and runs against `mongodb-memory-server`, never against the configured Atlas database. It covers authentication, registration validation, rate limiting, product listing and search, reviews, order creation and access, order idempotency, server-side pricing, quantity and size validation, admin analytics and user access, signed Razorpay webhooks, amount mismatches, duplicate webhook deliveries, checkout signature verification, stock reservation and rollback, concurrent oversell prevention, cancellation restock, the order state machine and audit trail, mark-paid, refund idempotency, delivered-order refunds, outbox deduplication, delivery, retry, lease recovery and admin retry. No real email or payment call is made.

`npm run test:coverage` and `npm run test:watch` are also available in `backend/package.json`. The CI workflow runs the API tests and builds the storefront and admin apps.

### Storefront E2E

```bash
cd frontend
npm install
npm run test:e2e
```

Playwright starts a disposable API with seeded products and the demo shopper, plus a Vite server. The flow signs in as the demo, adds a cake to the cart, completes a cash-on-delivery checkout, confirms the order appears in history, and cancels it. The API starts on port 5100 and the storefront on 5174; both are configurable in `frontend/playwright.config.js`.

### Order load test

```bash
cd backend
npm run bench:orders
```

The script runs an in-process API against a disposable MongoDB, places 200 orders with 20 concurrent clients, and checks that every accepted order persisted. On the development machine it measured:

| Metric | Result |
|---|---|
| Orders | 200 accepted, 210 including warmup |
| Throughput | 147.73 orders/s |
| p50 | 128.43 ms |
| p95 | 172.14 ms |
| p99 | 185.41 ms |

Those are local numbers with an in-memory database, not a production capacity claim. `BENCH_ORDERS`, `BENCH_CONCURRENCY`, and `BENCH_WARMUP` override the run.

## Deployment

- **Storefront:** `frontend/vercel.json` rewrites `/api/:path*` to `https://hookedoncakes.onrender.com/api/:path*` and sends other routes to `index.html`.
- **Admin:** `admin/vercel.json` redirects `/` to `/admin/`, rewrites `/api/:path*` to the same Render API, and serves the admin bundle under `/admin/`.
- **API:** `render.yaml` builds both frontends, starts `backend/server.js`, and sets `CORS_ORIGINS` for the production and local domains. The Render service is configured on the free plan.
- **Railway:** `railway.json` provides the same build and start commands through Nixpacks.
- **Database:** MongoDB Atlas, configured through `MONGO_URI`.
- **CI:** GitHub Actions runs the API tests and both frontend builds on pushes and pull requests.

Set the secrets from the env table in the Render dashboard. The comments in `render.yaml` list the variables the service expects; do not commit them.

## Limits and notes

- Demo data is shared. Do not enter personal or payment information.
- Checkout submits cash-on-delivery orders. The API posts an order that reserves stock per size, records the actor and transition in an audit trail, and enforces the order state machine.
- Inventory is held in a separate collection with one row per product size. Concurrent orders cannot oversell; cancellation and pre-delivery refunds restock exactly once.
- The owner can mark a cash order paid, refund a paid order, and adjust stock from the Inventory ledger. A real Razorpay refund is sent when keys and a payment id are present.
- The old history was purged locally and on the remote. The JWT and MongoDB credentials were rotated, the old Cloudinary key was deleted, Razorpay is unset, and email now uses Resend SMTP. Revoke any old Razorpay keys or Gmail app passwords in their provider dashboards if those accounts are still active.
- Images require Cloudinary credentials. Without them, product uploads fail.
- Email uses Resend. When `RESEND_API_KEY` is set, or `EMAIL_HOST` is `smtp.resend.com`, the service sends through Resend's HTTP API so hosts that block outbound SMTP still work. Plain Nodemailer SMTP remains the fallback.
- The admin settings screen stores its preferences in `localStorage`, and the active/inactive toggle in the product list is client-side only. Neither is persisted through the API. Password changes and two-factor authentication are not exposed in the demo.
- Inventory rows are created lazily on the first order or at boot for an existing catalogue, with a default of 20 units per size. The owner can change stock in the Inventory ledger. Rows are not automatically replenished.
- On a replica set or Atlas, the order insert and stock reservation run in one transaction. The in-memory test server is standalone, so the same code falls back to conditional writes and compensates a partial reservation.
- A cancellation restocks exactly once. A refund restocks only when the order has not been delivered; a delivered cake is not returned to stock.
- Refunds call Razorpay only when keys are configured and the order has a gateway payment id. A cash order refund is recorded locally without a gateway call.
- Order and refund emails are written to a Mongo outbox as part of the same transaction as the order change, then delivered by a leased worker with exponential backoff. Failed messages stay visible in the owner's Email outbox. Delivery is at-least-once: a crash after the provider accepts a message can duplicate it.
- The API is on Render's free plan and can sleep after idle, so the first request may be slow.
- This is a portfolio build, not a production storefront with tax, delivery routing, or a live bakery.

## Security

Read [SECURITY.md](SECURITY.md) before reusing the app or publishing changes.

The public repository was recreated from a clean single-commit snapshot on 2026-12-07. `.env` files and `backend/env.txt` are not present in this repository's history; the old history is retained only in the private `HookedOnCakes-archive` repository. The exposed MongoDB URI is rejected, the old Cloudinary key is disabled, an admin JWT signed with the old secret returns `401`, and the old Gmail credentials return `EAUTH`. Razorpay is unset and email uses Resend SMTP. Revoke any old Razorpay keys or Gmail app passwords in their provider dashboards if those accounts are still active. `SECURITY.md` has the full record.

## License

MIT. See [LICENSE](LICENSE).
