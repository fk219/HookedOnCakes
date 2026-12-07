# Security notes

## Current status

Updated after the payment hardening and history cleanup.

**Done**

- `.env`, `backend/.env`, and `frontend/.env` are no longer present in any reachable commit. `backend/env.txt` is gone from the current tree and from this repository's history: the public repository was recreated from a clean single-commit snapshot on 2026-12-07, and the old history was moved to the private `HookedOnCakes-archive` repository. The old MongoDB URI is rejected, the old Cloudinary key is disabled, an admin JWT signed with the old secret returns `401`, and the old Gmail credentials return `EAUTH` (verified 2026-12-05).
- `.env` files are ignored; only `.env.example` files are tracked.
- JWT secret rotated on Render and in the local `.env`; sessions signed with the old secret no longer validate.
- The MongoDB `portfolio_deployer` password was rotated in Atlas, then updated on Render and in the local `.env`. The old URI now fails authentication.
- A new Cloudinary Master Admin key was created. The old `HookedOnCakes` key that appeared in history was deleted after email verification. Render and the local `.env` use the new key, and `cloudinary.api.ping()` succeeds with it.
- Razorpay key ID, secret, and webhook secret are empty in the local `.env` and were never set on Render. The payment endpoints are disabled until new keys are supplied.
- Email now uses Resend SMTP (`smtp.resend.com:587`, user `resend`, password = a Resend sending key) from `no-reply@furqankhan.dev`. The old Gmail app-password path is no longer used.
- Razorpay webhooks verify the signature over the raw request body with a constant-time comparison, check the payment amount, and update the order idempotently.
- Checkout signature verification (`/api/payment/razorpay/verify`) is implemented.
- Order creation accepts buyer-scoped idempotency keys, and Razorpay order creation reuses an existing gateway order instead of creating a second one.
- The test suite covers signed webhooks, bad signatures, amount mismatches, duplicate deliveries, checkout verification, order replay, server-side pricing, and quantity/size validation (32 tests).

**Residual provider-side work**

- The Razorpay account was not accessible from this workspace. If the old keys are still active in that account, revoke them there; the app no longer uses them.
- The Gmail app password that may have been used for `EMAIL_PASS` should be revoked in the Google account if it still exists. The app no longer uses it.
- Admin and demo-shopper passwords remain the public demo credentials shown in the UI. They are intentionally shared demo access, not secrets. Change them in the app and in the frontend if you want different public values.

**Public release**

The sensitive app credentials that were exposed in the old history have been rotated or revoked, and the old Cloudinary key has been deleted. The public repository was recreated from a clean single-commit tree on 2026-12-07, so the old `backend/env.txt` blob is no longer reachable from this repository. The previous history is retained only in the private `HookedOnCakes-archive` repository. Enable secret scanning and push protection on the new repository.

**Verification (2026-12-05)**

- The old MongoDB URI is rejected by Atlas.
- The old Cloudinary API key is disabled.
- An admin JWT signed with the old `JWT_SECRET` returns `401` from the live API.
- The old Gmail SMTP credentials return `EAUTH`.
- The Razorpay values in history are placeholder test strings and were never configured on Render.

## Payment flow

### Create an order

`POST /api/order/create` computes every line price on the server from the product's size map. The client cannot set the unit price. `qty` must be an integer from 1 to 20, the size must exist, and the address must include name, phone, address line 1, city, and pincode.

An optional `idempotencyKey` (8-128 characters) is stored on the order. A unique partial index on `(userId, idempotencyKey)` makes a retry return the existing order with `idempotentReplay: true`.

### Razorpay order creation

`POST /api/payment/razorpay/create` returns the existing gateway order when the local order already has one. A retry cannot create a second Razorpay order for the same local order. A paid order returns 409.

### Webhook

`POST /api/payment/razorpay/webhook` uses the bytes captured by the JSON body parser, not a re-serialized object. The signature is compared with `crypto.timingSafeEqual`.

Handled events:

- `payment.captured`: uses `payment.order_id`, `payment.id`, and `payment.amount`; requires `status === "captured"`.
- `order.paid`: uses the order id and `amount_paid` (or `amount`).

Then:

1. Find the local order by `gatewayRefs.orderId`.
2. Reject an amount that does not equal `order.total * 100`.
3. If the order is already paid, return `{ duplicate: true }` without another write.
4. Otherwise update `paymentStatus: paid`, `status: confirmed`, `paidAt`, `gatewayRefs.paymentId`, and the last event id.

Unknown events and unknown orders return 200 with `ignored` so Razorpay does not retry them forever.

### Checkout verification

`POST /api/payment/razorpay/verify` checks `HMAC-SHA256(order_id|payment_id)` with the Razorpay key secret, confirms the gateway order belongs to the local order, and marks the order paid. The update is conditional on `paymentStatus != paid`.

## Remaining limits

- The storefront checkout still submits cash-on-delivery orders. The Razorpay endpoints are implemented and tested at the API level, but the storefront does not collect card data.
- Webhook event ids are not stored in a separate ledger. Idempotency is enforced by the order's `paymentStatus` and the conditional update.
- A webhook that arrives for a local order whose amount was changed after the gateway order was created will be rejected by the amount check. That is deliberate.
- There is no refund handler, partial capture, or multi-currency support.

## If a credential was exposed publicly

Rotate it immediately. Removing the commit is not enough; assume the value is compromised. After rotation, check provider audit logs for unexpected use.
