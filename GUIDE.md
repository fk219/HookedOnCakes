# Hooked on Cakes — Guide

## What it is

Hooked on Cakes is a made-to-order patisserie storefront with a live 3D cake atelier and a separate owner dashboard.

- **Storefront:** https://hookedoncakes.furqankhan.dev
- **Owner dashboard:** https://hookedoncakes-admin.furqankhan.dev/admin/
- **API:** https://hookedoncakes.onrender.com

The storefront is a catalogue, product configurator, cart, and demo checkout. The atelier is an interactive 3D cake preview. The dashboard manages products, orders, customers, and store settings.

## Storefront: how to use it

1. Open **Collection** to browse cakes, donuts, and brownies.
2. Filter by category, flavour, shape, price, or eggless-only.
3. Open a product and choose weight, crumb flavour, and shape. The first option is selected by default.
4. Press **Add to cart**.
5. Open the cart and press **Proceed to Checkout**.
6. Sign in or create an account.
7. Fill in the delivery details and place a **Cash on delivery** order.
8. The confirmation page gives an order ID. **My Orders** keeps the record.

### Atelier

Open **Atelier** from the home page or navigation. Choose a size, flavour, finish, and inscription. The 3D cake updates live. Drag the cake to rotate it. **Request this cake** opens a summary you can email or copy.

The 3D scene is lazy-loaded, so the page stays light until the atelier is near the viewport.

## Owner dashboard

Sign in with:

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

React, Vite, Tailwind CSS, React Three Fiber, Express, MongoDB Atlas, Cloudinary, JWT.

## Honest limits

- Payments are intentionally not live.
- Email delivery depends on SMTP credentials; order creation never waits on email.
- Product images and seeded accounts are demo data.
- The Render API can cold-start after inactivity.
