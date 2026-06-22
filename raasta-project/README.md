# raasta waitlist MVP

Production-ready validation site for **raasta**, a guided Pakistan property and legal process product for overseas Pakistanis. The site collects qualified waitlist demand, records the problem each person is trying to solve, and provides a protected operations dashboard.

> raasta is not a law firm and does not provide legal advice.

## Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS
- Supabase Postgres
- Plausible Analytics
- Vercel deployment target

## Folder structure

```text
app/
  admin/                 Protected dashboard and sign-in
  api/admin/             Session login/logout routes
  api/waitlist/          Validated server-only signup endpoint
  privacy/ terms/        Legal pages
  layout.tsx             Global metadata and analytics
  page.tsx               Conversion landing page
  manifest.ts            Web app manifest
  robots.ts sitemap.ts   Search engine directives
  opengraph-image.tsx    Generated social sharing image
components/              UI, forms, analytics, and dashboard
lib/                     Authentication, constants, Supabase client
public/                  Favicon
supabase/schema.sql      Database schema and security rules
```

## Local setup

Requirements: Node.js 20.9 or newer and a Supabase project.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Never commit `.env.local` or expose the Supabase service-role key in a variable prefixed with `NEXT_PUBLIC_`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL, including `https://` |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Domain configured in Plausible; omit locally to disable analytics |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key used by the signup route and dashboard |
| `ADMIN_PASSWORD` | Long, unique dashboard password (use 20+ characters) |
| `ADMIN_SESSION_SECRET` | Random secret of at least 32 characters used to sign sessions |

Generate secure values with `openssl rand -base64 32`.

## Database setup

1. Create a project at Supabase and choose the region closest to the majority of users or operations.
2. Open **SQL Editor**, paste [`supabase/schema.sql`](supabase/schema.sql), and run it once.
3. In **Project Settings → API**, copy the project URL and service-role key into the server-only environment variables.
4. Confirm Row Level Security is enabled and neither `anon` nor `authenticated` has table access.
5. Submit a test signup and confirm the row appears in **Table Editor → waitlist**.

The SQL creates:

```sql
create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  country text not null,
  interest text not null,
  challenge text,
  created_at timestamptz not null default now()
);
create unique index waitlist_email_idx on public.waitlist (email);
create index waitlist_created_at_idx on public.waitlist (created_at desc);
```

Use the full schema file in production because it also adds validation, RLS, and permission revocation. Email is stored lowercase, and repeat submissions update the existing record instead of inflating demand.

## Vercel deployment

1. Push this directory to a private Git repository.
2. In Vercel, choose **Add New → Project**, import the repository, and keep the detected Next.js settings.
3. Add all six environment variables under **Project Settings → Environment Variables**. Use the real production URL for `NEXT_PUBLIC_SITE_URL`.
4. Deploy. Vercel runs `next build` automatically.
5. Open `/`, submit a real test, sign in at `/admin`, verify the row, and export a CSV.
6. Enable Vercel deployment protection for preview environments so preview URLs do not collect real signups.

## Domain connection

1. In Vercel, open **Project Settings → Domains** and add the apex domain and `www` variant.
2. At the DNS provider, add the exact A/CNAME records Vercel displays. DNS values can change, so use Vercel's current instructions rather than hard-coded records.
3. Choose one canonical domain and redirect the other to it.
4. Update `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, then redeploy.
5. Wait for Vercel's SSL certificate to become active and verify HTTPS, the canonical tag, `/robots.txt`, and `/sitemap.xml` on the final domain.

## Analytics setup

1. Add the production domain as a site in Plausible.
2. Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to that exact domain and redeploy.
3. In Plausible, add custom-event goals named `CTA Click` and `Waitlist Submission`.
4. Page views are tracked automatically. CTA events include a `location` property (`header`, `hero`, or `final`); signup events also include the selected `interest`.
5. Conversion rate is **unique visitors who triggered Waitlist Submission ÷ unique visitors**. Plausible displays this directly when the submission event is configured as a goal.
6. Test in Plausible's realtime dashboard with browser privacy extensions disabled. Exclude team traffic if needed.

## Testing checklist

- [ ] Test homepage at 320, 375, 768, 1024, and 1440 pixel widths
- [ ] Navigate the whole page with keyboard only; confirm visible focus and logical order
- [ ] Test required fields, invalid email, long challenge, loading, database failure, and success states
- [ ] Submit from both hero and final forms; confirm one normalized database row per email
- [ ] Verify country and interest options exactly match the research plan
- [ ] Sign in with correct and incorrect admin passwords; confirm sign-out and session expiry
- [ ] Search and sort every dashboard column; export and open the CSV
- [ ] Check privacy, terms, 404, favicon, social image, robots, sitemap, and manifest
- [ ] Run `npm run typecheck` and `npm run build`
- [ ] Test Chrome, Safari, Firefox, and a real iOS/Android device

## Security checklist

- [ ] Rotate any key that has ever been pasted into chat, source control, or client code
- [ ] Keep `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` server-only
- [ ] Use unique 20+ character admin password and 32+ character session secret
- [ ] Confirm RLS is enabled and public table grants are revoked
- [ ] Restrict Supabase dashboard access with MFA and least privilege
- [ ] Enable Vercel account MFA and limit project collaborators
- [ ] Review Vercel/Supabase logs without recording form content or credentials
- [ ] Add a durable rate limiter or Vercel Firewall rule before paid acquisition at scale
- [ ] Establish a documented access/deletion process for privacy requests
- [ ] Export and delete waitlist data only from trusted devices

## SEO checklist

- [ ] Replace the fallback `raasta.pk` URL if the launch domain differs
- [ ] Verify title, description, canonical, Open Graph, and Twitter preview
- [ ] Submit `/sitemap.xml` to Google Search Console and Bing Webmaster Tools
- [ ] Confirm `/admin` and `/api` are blocked from indexing
- [ ] Run Lighthouse and address any production-only regression
- [ ] Add Search Console domain verification
- [ ] Confirm raasta brand spelling and voice are consistent across launch channels

## Production and go-live checklist

- [ ] Confirm brand name, domain, contact inboxes, and legal entity/operator details
- [ ] Have privacy policy, terms, and non-legal-advice language reviewed for launch markets
- [ ] Test a production signup and confirm it in Supabase and `/admin`
- [ ] Confirm analytics page views, CTA clicks, and successful submissions
- [ ] Set Vercel production environment variables and redeploy after every public variable change
- [ ] Configure Supabase and Vercel spend/usage alerts
- [ ] Enable database backups and document a restore test
- [ ] Create a weekly waitlist review owner and response cadence
- [ ] Establish baseline funnel metrics: visitors, CTA rate, completed signup rate, and interest mix
- [ ] Remove test signups before announcing
- [ ] Run the final mobile, accessibility, security-header, link, and social-preview checks
- [ ] Monitor error logs and conversion in the first hour, first day, and first week

## Operational notes

The dashboard intentionally caps each page load at 5,000 rows to avoid an unbounded query. Before the waitlist approaches that size, add server-side pagination and move CSV export to a protected server route. The in-memory application is not used for rate limiting because serverless instances do not share memory; use Vercel Firewall or a durable store such as Upstash when acquisition volume justifies it.
