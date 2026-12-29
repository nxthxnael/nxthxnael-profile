# nxthxnael — Portfolio

Personal portfolio site for nxthxnael (developer, designer, entrepreneur): about, work, blog, and payments/services.

Built with Next.js (App Router) + TypeScript + Tailwind CSS, installable as a PWA via [Serwist](https://serwist.pages.dev).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Scripts

- `npm run dev` — start the dev server (Turbopack)
- `npm run build` — production build (also builds the service worker via Serwist)
- `npm run start` — run the production build
- `npm run lint` — lint the project

## PWA / Service Worker

The service worker is defined in [`src/app/sw.ts`](src/app/sw.ts) and served at `/serwist/sw.js` via the route handler in [`src/app/serwist/[path]/route.ts`](src/app/serwist/%5Bpath%5D/route.ts), using [`@serwist/turbopack`](https://serwist.pages.dev/docs/next/turbo).

- Service workers only run against a production build — run `npm run build && npm run start` (not `npm run dev`) to test install/offline behavior.
- The web app manifest is generated from [`src/app/manifest.ts`](src/app/manifest.ts) and served at `/manifest.webmanifest`.
- Offline fallback page: [`src/app/offline/page.tsx`](src/app/offline/page.tsx).
- The icon is the “nx” monogram from the brand canvas. In `src/app`: `icon.svg` and `favicon.ico` for tabs, and `apple-icon.png` (full square) for iPhone home screens. In `public`: `icon-192.png` and `icon-512.png` for Android and installed apps.

## Content

- Blog posts: MDX files under [`content/blog/`](content/blog), rendered via [`next-mdx-remote/rsc`](https://github.com/hashicorp/next-mdx-remote). Each post needs `title`, `date`, `excerpt`, and `tags` frontmatter.
- Projects, about/bio, services/pricing, and contact/social info live in [`src/content/`](src/content) — all currently placeholder data, ready to swap for the real thing.

## Payments (Paystack)

The `/services` page sells fixed-scope packages (priced in KES) and accepts tips, both via [Paystack](https://paystack.com/docs/payments/accept-payments/)'s hosted checkout. A link like `/pay/5000` asks for that exact amount in shillings (up to 1,000,000). Packages without a set price show “Quoted” and open the contact form instead.

1. Copy `.env.example` to `.env.local`.
2. Add a Paystack secret key (test or live) as `PAYSTACK_SECRET_KEY` — get one from the [Paystack dashboard](https://dashboard.paystack.com/#/settings/developers).
3. For the monthly care plans, create a monthly Plan per tier in Paystack (Products → Plans) with the same price as `src/content/services.ts`, and add its code as `PAYSTACK_PLAN_CARE` / `PAYSTACK_PLAN_GROW`. Checkout passes the plan code, so Paystack creates the subscription and charges renewals itself.
4. Restart the dev server. Without a key, checkout still works end to end but lands on `/services/cancel` with a clear "payments aren't set up yet" message instead of erroring.

Packages, currency, and tip amounts are defined in [`src/content/services.ts`](src/content/services.ts) — “Websites and web apps” prices are founding-client rates; “Design and advice” packages are quoted until they have a price. `src/lib/paystack.ts` wraps Paystack's REST API directly (`/transaction/initialize` and `/transaction/verify`) — no SDK dependency needed. Customers enter their email at checkout, which Paystack requires; on completion they land on `/services/success`, which verifies the transaction status server-side before showing confirmation.

### Webhook + Discord notifications

[`src/app/api/webhooks/paystack/route.ts`](src/app/api/webhooks/paystack/route.ts) receives `charge.success` events directly from Paystack (more reliable than the browser callback alone, since it fires even if the customer closes the tab) and posts a notification to Discord via [`src/lib/discord.ts`](src/lib/discord.ts).

1. Set `DISCORD_WEBHOOK_URL` in `.env.local` (and in Vercel for production) — create one under a Discord channel's *Settings → Integrations → Webhooks*. Optional; the webhook route still verifies and acknowledges Paystack events without it, it just skips the Discord post.
2. In the [Paystack dashboard](https://dashboard.paystack.com/#/settings/developers), set the **Live Webhook URL** (and **Test Webhook URL**, separately, for test mode) to `https://yourdomain.com/api/webhooks/paystack`.

Every request is verified against the `x-paystack-signature` header (HMAC-SHA512 of the raw body using `PAYSTACK_SECRET_KEY`) before anything is processed — requests that don't match are rejected with `401`.

### Rate limiting & abuse protection

[`src/lib/rate-limit.ts`](src/lib/rate-limit.ts) rate limits `/api/checkout` (10 requests/60s per IP) and `/api/webhooks/paystack` (30/60s per IP) using [Upstash](https://upstash.com) Redis, and deduplicates webhook retries/replays by `reference`. `/api/checkout` also rejects cross-site form submissions (an `Origin`/`Referer` that doesn't match the site's own host).

1. Create a free Redis database at [console.upstash.com](https://console.upstash.com).
2. Copy its REST URL and token (Database → REST API) into `.env.local` as `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (and into Vercel for production).

Both env vars are optional — without them, rate limiting and replay-dedup fail **open** (requests are allowed, a `console.warn` is logged) rather than breaking checkout before you've set this up.

## Client area

Project pages stay public. A project with `clientArea: true` in [`src/content/projects.ts`](src/content/projects.ts) also gets a **Client access** link to `/work/<slug>/client`. There, a client signs in with a one-time email link and sees that project's private links and files.

- **Who sees what** lives in Supabase (`supabase/migrations/`): `project_members` lists the emails allowed on each project slug, and `project_resources` lists the links and files they see. Row level security enforces it in the database, so a client only ever reads their own projects. Restrictive storage policies keep `client-files` that way even if a broader read policy is added later.
- **Files** go in the private `client-files` storage bucket under `<slug>/...`. A client can download **only files listed** in `project_resources` (`kind = 'file'`, exact `storage_path`); anything else in the folder stays private. Download links expire after 5 minutes.
- **Sign-in links** are only emailed to addresses on the project's member list, checked on the server with the secret key. Every answer looks the same, sets the same cookies (strangers run the same sign-in against a local stub) and takes at least 2 seconds, so the form never reveals who is a client. Sign-in is rate limited per IP and per address (5 per 10 minutes each) and **fails closed**: without a working Upstash limiter it is refused.
  - *Known limit:* the 2-second wait is a floor, not a fixed time. A member's request waits for Supabase to send the email, while a stranger's is answered locally, so if a send ever takes longer than 2 seconds, a careful observer timing many requests could tell members apart. The rate limits make that slow. A future fix is to queue the send and answer at once, which needs the PKCE verifier cookie to be set without waiting for the send.
- **Redirects** use `SITE_URL` only, never the request's host.
- **Sessions end 12 hours after sign-in**, timed from the session's own sign-in (`amr` in its JWT): the proxy signs that device out (`src/lib/session.ts`), and the database refuses reads from older sessions too (`client_session_is_fresh`). **Signing out ends database access at once**: the database also requires the token's session to still exist in `auth.sessions`, so a signed-out token is refused before it expires.
- **Never cached offline**: the service worker serves client-area and `/auth` pages network-only, so private links never stay in the browser's offline cache.
- **Passwords never go here.** Share credentials through a password manager.

Setup:

1. Set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY` and `SITE_URL` (see `.env.example`) locally and in Vercel, plus the Upstash variables, which client sign-in requires.
2. In Supabase → Authentication → URL Configuration, set the Site URL to `https://nxthxnael.dev` and add `https://nxthxnael.dev/**` and `http://localhost:3000/**` as redirect URLs. The wildcard matters: sign-in links go to `/auth/callback?next=…`, and an exact URL without the query may not match.
3. In Supabase → Authentication → Providers → Email, set **Email OTP Expiration** to `900` (15 minutes), which also limits how long a sign-in link works. The client area tells clients their link lasts 15 minutes, so keep the two in step.
4. Add a custom SMTP sender (for example Resend) under Authentication → SMTP. Supabase's built-in email only reaches members of your Supabase organisation, so clients won't get links without it.
5. For each client: add a row to `project_members` (lowercase email), add rows to `project_resources`, upload files under `client-files/<slug>/`, and set `clientArea: true` on the project.

## Deploy

Designed to deploy on [Vercel](https://vercel.com/new). Required: `PAYSTACK_SECRET_KEY`, plus `PAYSTACK_PLAN_CARE` and `PAYSTACK_PLAN_GROW` for the Care and Grow plans to be purchasable (without them those checkouts show a "not set up" message). Optional but recommended: `DISCORD_WEBHOOK_URL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.
