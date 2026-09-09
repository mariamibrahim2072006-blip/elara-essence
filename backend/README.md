# ELARA Essence Backend

Node.js + Express + TypeScript + Prisma + PostgreSQL + Stripe.

## 1. Requirements

- Node.js 20.19+ (Node 24 is also supported)
- PostgreSQL database
- Stripe account for test payments

## 2. Install

```bash
npm install
```

## 3. Environment

Copy `.env.example` to `.env` and fill:

- DATABASE_URL
- JWT_SECRET
- FRONTEND_URL
- STRIPE_SECRET_KEY
- STRIPE_CURRENCY

Leave STRIPE_WEBHOOK_SECRET blank until the webhook step.

## 4. Prisma

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

## 5. Run

```bash
npm run dev
```

API:
http://localhost:5000

Health:
http://localhost:5000/api/health

## 6. Stripe local webhook

Install Stripe CLI, login, then:

```bash
stripe listen --forward-to localhost:5000/api/stripe/webhook
```

Copy the printed `whsec_...` value into `.env` as `STRIPE_WEBHOOK_SECRET`, then restart the backend.

## 7. Main endpoints

POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me

GET  /api/products
GET  /api/products/:id

GET    /api/cart
POST   /api/cart/items
PATCH  /api/cart/items/:productId
DELETE /api/cart/items/:productId
DELETE /api/cart

POST /api/orders
GET  /api/orders
GET  /api/orders/:id

POST /api/stripe/create-checkout-session

POST /api/stripe/webhook

## 8. Payment flow

1. Frontend creates an order with POST /api/orders.
2. Backend calculates prices from the database.
3. Frontend calls POST /api/stripe/create-checkout-session.
4. Backend creates a Stripe Checkout Session.
5. Customer pays by card on Stripe.
6. Stripe sends checkout.session.completed to the webhook.
7. Backend marks the order as PAID, records the payment, decreases stock, and clears the cart.

Never put STRIPE_SECRET_KEY in the React frontend.