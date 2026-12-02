# Security notes

## Current status

Updated after the payment hardening and history cleanup.

**Done**

- `.env`, `backend/.env`, `frontend/.env`, and `env.txt` are no longer present in any reachable commit. The history was rewritten with `git filter-branch`, old refs were removed, the reflog was expired, and the repository was garbage-collected.
- The old history is no longer fetchable from the remote by commit SHA. The remote `main` is `0731ca2` after the documentation commit that followed the rewrite.
- `.env` files are ignored; only `.env.example` files are tracked.
- Razorpay webhooks now verify the signature over the raw request body with a constant-time comparison, check the payment amount, and update the order idempotently.
- Checkout signature verification (`/api/payment/razorpay/verify`) is implemented.
- Order creation accepts buyer-scoped idempotency keys, and Razorpay order creation reuses an existing gateway order instead of creating a second one.
- The test suite covers signed webhooks, bad signatures, amount mismatches, duplicate deliveries, checkout verification, order replay, server-side pricing, and quantity/size validation (32 tests).

**Still blocking a public repository**

- Rotate every credential that appeared in the old history:
  - JWT secret.
  - Cloudinary API key and secret.
  - Razorpay key ID, key secret, and webhook secret.
  - MongoDB database user password.
  - Admin password.
  - Demo shopper password.
  - Any Gmail app password used by `EMAIL_PASS`.
- Update the Render environment after rotating. The local `backend/.env` still contains the old values until that happens; do not publish it or reuse it for a real service.
- Keep the repository private until the rotation is complete.
- For a public release, prefer deleting and recreating the GitHub repository with the cleaned history. A force-push removes the refs, but GitHub can retain unreachable objects for a period; a fresh repository removes that ambiguity. Then enable secret scanning and push protection.

The repository is private today. Removing the old commits does not make the old credentials safe; assume every value that appeared in history is compromised.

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
