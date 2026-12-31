# ANJEMIN

A campus app for students in Tembalang, Semarang. One account covers rides, parcel delivery, personal shopping (jastip) and a second-hand marketplace.

**[Open the live site](https://anjemin.vercel.app)** (in Indonesian). To see the customer and driver sides quickly, run the [local demo](#run-the-demo).

![ANJEMIN landing page](docs/screenshot.jpg)

## Three roles

- **Customers** order a ride, a delivery or an errand, pick points on a map, chat with the driver, and buy or sell used goods.
- **Drivers** apply with a student card and driving licence. After approval they go online and accept orders.
- **Admins** review drivers, moderate the marketplace and follow the commission ledger.

## How it is built

Next.js 16, Node.js, PostgreSQL on Supabase, Leaflet with OpenStreetMap, `node:test` and Playwright. The interface is plain JavaScript served by Next.js.

- **One order, one driver.** Accepting an order is a conditional `UPDATE` inside a transaction. If two drivers tap at the same time, one gets the order and the other gets `409 Conflict`.
- **SQLite locally, PostgreSQL in production.** The same business code runs on both, so the project starts without a database server.
- **Accounts and files.** Passwords are hashed with scrypt, sessions use HttpOnly cookies, and login and sign-up are rate limited. Student cards and licences are private files.
- **Payments.** The Midtrans QRIS integration checks webhook signatures. Local runs use simulated payments.
- **31 API tests**, plus Playwright tests for maps, orders and payment timeouts.

## Run the demo

Needs Node.js 22.13 or newer.

```sh
npm ci
npm run demo
```

Open http://localhost:3000. The terminal prints one customer and one driver account. All data is fictional, payments are simulated, and every run starts clean.

```sh
npm run check
npm test
npm run test:e2e
```

## Status

ANJEMIN is a beta, not a commercial transport service. Online payments are switched off on the live site. Refunds, disputes and bank payouts are not built yet.

## Documentation (in Indonesian)

[Features and flows](docs/FITUR-DAN-ALUR.md) · [API](docs/API.md) · [Next.js and Supabase setup](docs/NEXTJS-SUPABASE.md) · [Marketplace payments](docs/marketplace-payments.md) · [Full technical guide](docs/PANDUAN.md)
