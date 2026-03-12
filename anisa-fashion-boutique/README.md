# ANISA Fashion Boutique

Modern, scalable, mobile-first fashion e-commerce platform built with **Next.js + TypeScript + Tailwind + Prisma (PostgreSQL)**.

It includes:

- Full storefront (home, shop, product, cart, checkout, confirmation, account)
- Secure admin dashboard (products, orders, customers, inventory, promotions, CMS, analytics)
- Payments (Stripe + PayPal endpoints)
- SEO (metadata, OpenGraph, sitemap.xml, robots.txt, schema markup)
- Security/performance essentials (JWT auth, password hashing, security headers, API rate limiting, image optimization)
- Integrations (Cloudinary, Google Analytics, WhatsApp chat, newsletter + email notifications)

---

## Tech Stack

- **Frontend**: Next.js App Router, React, TypeScript, Tailwind CSS, Zustand
- **Backend**: Next.js API Routes (Node runtime)
- **Database**: PostgreSQL + Prisma ORM
- **Payments**: Stripe, PayPal
- **Integrations**: Cloudinary, Nodemailer SMTP, Google Analytics

---

## Project Structure

```txt
anisa-fashion-boutique/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── app/
│   │   ├── (storefront pages + admin pages)
│   │   ├── api/ (auth, products, orders, payments, admin ops, marketing)
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── home/
│   │   ├── product/
│   │   ├── checkout/
│   │   ├── account/
│   │   ├── admin/
│   │   └── layout/
│   ├── lib/ (auth, prisma, validations, payments, email, utils)
│   ├── store/ (zustand state)
│   └── types/
├── middleware.ts
└── .env.example
```

---

## Local Development

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment

```bash
cp .env.example .env
```

Update secrets and credentials in `.env`.

### 3) Setup database

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

Demo credentials after seed:

- **Admin**: `admin@anisa.com` / `Admin@12345`
- **Customer**: `customer@anisa.com` / `Customer@12345`

### 4) Start app

```bash
npm run dev
```

Open `http://localhost:3000`.

---

## Production Deployment

### Option A — Vercel + Managed PostgreSQL

1. Push repository to GitHub
2. Import project in Vercel
3. Add environment variables from `.env.example`
4. Set build command:

```bash
npm run prisma:generate && npm run build
```

5. Run migrations on production DB:

```bash
npx prisma migrate deploy
```

### Option B — Docker/VM

1. Build app:

```bash
npm run build
```

2. Start:

```bash
npm run start
```

3. Put behind HTTPS reverse proxy (Nginx/Caddy) and CDN.

---

## Key API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/products`
- `POST /api/orders`
- `POST /api/payments/stripe-intent`
- `POST /api/payments/paypal/create-order`
- `POST /api/payments/paypal/capture-order`
- `POST /api/newsletter`
- `POST /api/marketing/abandoned-cart`
- `GET /api/admin/*` and `POST/PATCH/DELETE /api/admin/*` (admin protected)

---

## Notes

- Middleware adds strong security headers and admin route protection.
- API rate limiter is in-memory (replace with Redis for multi-instance production).
- For high-scale deployments, add:
  - Redis-based rate limiting
  - Queue for transactional emails
  - Search indexing (Algolia/Meilisearch)
  - Object storage + CDN strategy for assets
