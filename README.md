# Clothes Shop

Clothing store starter project with a Vite frontend and a separate shop scaffold.

The root app starts from [index.tsx](index.tsx). The [clothes-shop directory](clothes-shop/) contains the separate shop scaffold. The project design includes React, Node, PostgreSQL and Razorpay.

## Scope

The commands below apply to the root frontend. They do not provision a database or enable payments. For any checkout work, use a test account and sandbox payment credentials. Keep private keys out of browser code.

## Run locally

Install Node.js and npm, then run the following commands in a terminal.

```sh
git clone https://github.com/valasanikhil99/clothes.git
cd clothes
npm install
npm run dev
```

Open the local URL printed in your terminal. Run `npm run build` to build the frontend and `npm run preview` to inspect the build.

The original AI Studio setup references `GEMINI_API_KEY` in `.env.local`. For AI features, check how the app loads configuration before using a key. Never expose a private key in a client bundle.
