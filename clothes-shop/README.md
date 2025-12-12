# Clothes Shop (Demo)

A demo scaffold: React frontend + Node/Express backend + PostgreSQL. Shows product listing, cart, order creation, Razorpay-style checkout, webhook verification, and a shipping-stub.

## Setup

1. Install Postgres and create DB:
   - `createdb clothes_db`
   - Or set `DATABASE_URL` in `.env` to your DB.

2. Backend:
   - `cd backend`
   - Copy `.env.example` to `.env` and fill values.
   - `npm install`
   - Run SQL: `psql $DATABASE_URL -f migrations/schema.sql`
   - `npm run dev` (or `npm start`)

3. Frontend:
   - `cd frontend`
   - Copy `.env.example` to `.env`
   - `npm install`
   - `npm start`

4. Webhooks (local testing):
   - Use ngrok to expose your backend: `ngrok http 4000`
   - Set Razorpay webhook URL to `https://<ngrok-id>.ngrok.io/webhook/razorpay` and set the webhook secret in Razorpay.
   - To simulate webhook locally using curl (replace payload and signature accordingly):
     ```
     curl -X POST 'http://localhost:4000/webhook/razorpay' \
       -H 'Content-Type: application/json' \
       -H 'x-razorpay-signature: <calculated_signature>' \
       --data-binary '<raw-webhook-json>'
     ```

## Notes
- This is a demo scaffold. Replace the shipper-stub with Shiprocket/Delhivery API calls in `/backend/routes/shipper.js`.
- Do not store card numbers. Use gateway-hosted checkout to reduce PCI scope.
- Verify webhooks using the gateway secret as shown.