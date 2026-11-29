# Launch checklist: before going live on Vercel

Claude: remind the user of any unchecked item when deploying, setting up Vercel, or going live.

- [ ] Add env vars to the Vercel project (Production and Preview):
  - `DATABASE_URL`
  - `NEON_AUTH_BASE_URL`
  - `NEON_AUTH_COOKIE_SECRET` (copy from `.env.local`, or generate a new one with `openssl rand -base64 32`)
- [ ] Allow the production domain for auth redirects:
  `neon neon-auth domain add https://hungarianvisuals.com`
  (also add any preview/staging domains that will use login)
- [ ] Set up custom SMTP for Neon Auth emails. Neon's shared sender (`auth@mail.myneon.app`) is for development only:
  https://neon.com/docs/auth/production-checklist.md
- [ ] Delete the end-to-end test data from the `production` branch:
  - auth user `hv-e2e-1795953189@example.com`
  - waitlist rows with emails like `hv-e2e-%@example.com`
