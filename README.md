# Emerald Microgreen — Vercel deploy guide

Standalone Next.js + Postgres store. Fresh database = empty store, no admin account, no products. Your friend sets everything up clean.

## 1. Create free database (Neon)
1. Go to neon.tech → sign up → Create project.
2. Copy the connection string (starts with `postgres://...sslmode=require`).

## 2. Deploy on Vercel
1. Unzip this folder. Push it to a GitHub repo, OR run `npx vercel` inside the folder.
2. Vercel → Add New Project → import the repo.
3. Add Environment Variables:
   - `DATABASE_URL` = Neon connection string
   - `ADMIN_SETUP_CODE` = a secret code only Tony knows (example `EMD-XXXX-XXXX`) — needed once for first admin setup
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` = Google Web client ID (optional, for Continue with Google)
4. Deploy. Tables are created automatically on first visit.

## 3. Google sign-in origin
1. Google Cloud Console → APIs & Services → Credentials → your Web client.
2. Authorized JavaScript origins → Add URI: your deployed origin only, no path. Example: `https://emerald-microgreen.vercel.app`
3. Add custom domain origin later the same way. Keep old origins.

## 4. First admin setup (clean handover)
1. Open deployed site → Admin panel.
2. Enter `ADMIN_SETUP_CODE`, choose username + strong password → Create admin account.
3. Setup closes permanently after this. Give username/password to your friend privately, never in a forwardable message.

## 5. Go live checklist
1. Admin → Settings: delivery charge, free-delivery limit, **UPI ID + payee name** (Direct UPI QR, zero commission), optional Razorpay payment link.
2. Admin → Add real products with photos, prices, stock.
3. Place a test COD order, then a test UPI order; check UTR / Mark paid in Admin → Orders.
4. Share the site link with customers.

## Notes
- Customers: email/password sign-up, Continue with Google, or guest checkout.
- UPI: customer pays exact amount via QR/UPI app, enters UTR (or adds later in Track order). Admin verifies bank credit, then Mark paid — works even without UTR.
- No secrets are hardcoded. Never share DATABASE_URL or ADMIN_SETUP_CODE publicly.
