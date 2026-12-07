# Hooked on Cakes — Guide

## What it is

Hooked on Cakes is a made-to-order patisserie storefront with a photographic cake commission studio and a separate owner dashboard.

- **Storefront:** https://hookedoncakes.furqankhan.dev
- **Owner dashboard:** https://hookedoncakes-admin.furqankhan.dev/admin/
- **API:** https://hookedoncakes.onrender.com

The storefront is a catalogue, product configurator, cart, and demo checkout. The atelier is a photographic commission brief. The dashboard manages products, orders, customers, and store settings.

## Storefront: how to use it

1. Open **Collection** to browse cakes, donuts, and brownies.
2. Filter by category, flavour, shape, price, or eggless-only.
3. Open a product and choose weight, crumb flavour, and shape. The first option is selected by default.
4. Press **Add to cart**.
5. Open the cart and press **Proceed to Checkout**.
6. Sign in or create an account.
7. Fill in the delivery details and place a **Cash on delivery** order.
8. The confirmation page gives an order ID. **My Orders** keeps the record.

### Demo shopper

Use the seeded customer account or the **Enter as demo shopper** button on the sign-in page:

- **Email:** `demo@hookedoncakes.example`
- **Password:** `CakeDemo123!`

The account can add to cart, place a cash-on-delivery order, and review order history. No signup is required.

### Atelier

Open **Atelier** from the home page or navigation. Choose a format, crumb, finish, and inscription. The reference photograph, docket, and estimate update as you go. **Review the commission** opens a brief you can email or copy.

The photograph is a reference for the crumb. The studio confirms the final finish, design, allergens, and delivery window before baking.

## Owner dashboard

Use the **Enter demo dashboard** button on the sign-in page, or:

- **Email:** `admin@hookedoncakes.example`
- **Password:** `CakeDemo123!`

The demo API sleeps on the free Render plan. The first sign-in can take up to 30 seconds while it wakes.

From the dashboard you can:

- View sales, orders, customers, and product counts.
- Add, edit, deactivate, or delete products.
- Open order details and move an order through Placed, Confirmed, Packing, Out for delivery, Delivered, or Cancelled.
- View customer accounts and saved addresses.

## Checkout behaviour

This is a portfolio demo. **Cash on delivery** is the only enabled payment method. No card or UPI payment is collected. The order is recorded in MongoDB and appears in the owner dashboard.

## Tech

React, Vite, Tailwind CSS, Express, MongoDB Atlas, Cloudinary, JWT.

## Honest limits

- Payments are intentionally not live.
- Email delivery depends on SMTP credentials; order creation never waits on email.
- Product images and seeded accounts are demo data.
- The Render API can cold-start after inactivity.
