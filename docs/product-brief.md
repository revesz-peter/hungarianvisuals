# Hungarian Visuals: Product Brief

## One-line summary
Hungarian Visuals (hungarianvisuals.com) is a curated online gallery selling affordable, high-quality art prints by emerging Hungarian and Central-Eastern European (CEE) artists, graphic designers and photographers. Artists upload once; everything else is automated. The platform earns a commission on every sale.

## Stage
- Idea / pre-launch. No product built yet, no users, no revenue, no external investment.
- Founder goes full-time on December 1, 2026.
- Based in Budapest, Hungary.
- Inspiration and proof of model: DROOL (drool-art.com, UK), a curated emerging-artist print store. Hungarian Visuals is the CEE equivalent with its own identity, not a copy.

## Founder
Péter Révész, sole founder (100% ownership), technical founder.
- Full-stack engineer and two-time founder. Builds scalable, enterprise-grade software from 0 to 1. Experience with cloud-native systems (AWS/GCP), CI/CD, and leading products from concept to profitability in a regulated industry.
- Also works professionally as a fashion photographer in Budapest. Works with leading modelling agencies and has a wide personal network of graphic designers, illustrators and photographers, including talented recent graduates who want to join as artists or help with marketing.
- Rare combination: can build the platform himself AND produce brand content, campaigns and artist partnerships from his own network.

## Problem
- Buyers: most homes have the same mass-market posters. Original art is too expensive; big print marketplaces are uncurated and hard to search.
- Artists: talented emerging CEE creatives sell almost nothing beyond their own followers. They lack the time and money to handle printing, shipping, tax and international payments.

## Solution
A curated, automated marketplace: "curated like a gallery, priced like a poster shop, focused on a scene no one else covers."

## Brand positioning
- Edgy, bold, distinctive. Central-Eastern European aesthetic: raw, ironic, contemporary.
- Unique: art nobody else has on their wall. Small, independent contemporary artists.
- Good quality (premium fine-art prints) at a good price.
- Campaigns look like a fashion brand made them, because a fashion photographer makes them.

## Target customers
Buyers (primary, B2C):
- 22–40-year-old urban renters and first-time homeowners in Hungary and Western Europe who care about design but can't afford original art.
- Expats and the Hungarian/CEE diaspora who want something from home that isn't kitsch.
Buyers (secondary, B2B):
- Cafés, offices, boutique hotels and Airbnb hosts who want distinctive interiors.
Supply side:
- Emerging artists, graphic designers and photographers, many of them recent design graduates.

## Product: core platform
1. Artist portal
   - Self-service upload of high-resolution files.
   - Automatic checks: resolution, aspect ratio, colour profile.
   - AI-generated mockups (the print shown framed in a room).
   - Dashboard of sales and earnings; shareable links so artists can promote their own work.
2. Storefront
   - Curated collections and themed releases called issues (Issue 01, Issue 02…), like a magazine.
   - AI-powered discovery (see below).
3. Fulfilment and payments
   - Orders go automatically to a print-on-demand partner (a European fine-art printer, or a Budapest print lab for local orders). No inventory.
   - Artist commissions are split and paid out automatically via Stripe Connect.

## Product: AI layer
- Describe-it search (RAG): every artwork is stored as image and text embeddings in a vector database. Buyers describe what they want in plain language (Hungarian, English or German), e.g. "a moody, dark photograph with deep green tones for my bedroom" or "a bold, minimal graphic print of a sunrise in warm orange". A retrieval-augmented language model returns matching works and explains why each fits.
- Room matching: buyer uploads a photo of their wall or room. The system reads its colours and style, suggests fitting prints, and shows them on the buyer's own wall before purchase.
- Auto-tagging and descriptions: at upload, AI tags each work (style, mood, colour palette, subject) and writes product descriptions in several languages.
- Gallery-wall builder: suggests sets of 2–4 prints that work together (raises average order value).
- Personalised recommendations based on views, saves and purchases.
- Originality checks: new uploads are compared against known artworks online to catch copied or stolen work.
- Built on existing models (image-text embedding models, LLMs); no custom model training needed at the start.
- AI is a supporting feature, not the core pitch. It becomes a real advantage once the catalogue reaches the hundreds of works.

## Build plan
- Custom platform from day one, no Shopify (decided December 2026): one Next.js app on hungarianvisuals.com with its own storefront, cart and checkout.
- Stack: Neon Postgres + Neon Auth, Stripe Checkout for payments, Stripe Connect for artist royalties, print-on-demand partner via API.
- Order of work: invite-only early access (artist applications, admin, buyer preview) first, then commerce before Issue 01.

## Business model
- Commission on each sale. Buyer pays retail; production, packaging and shipping go to the print partner; artist earns a royalty (planned ~25–30% of net price, well above typical print-on-demand marketplaces); platform keeps the rest.
- Working price assumptions: €35–45 paper prints, €60–90 framed or canvas. Average order ~€55 (buyers often take 2–3 prints).
- Gross profit to platform: ~€15–20 per order (assumption).
- Extras: gift cards, limited signed editions, B2B "curated wall" packages at €500–3,000 per deal.
- Potential: 10,000 orders/year ≈ €550k sales; 50,000 orders/year with CEE expansion and B2B ≈ €2.7M.

## Competitive landscape
- Mass-market poster shops (IKEA, Desenio): cheap but generic.
- Print-on-demand marketplaces (Society6, Redbubble, Etsy): huge but uncurated, hard to search.
- Galleries: unique but expensive and intimidating.
- Buying directly from artists on Instagram: slow, inconsistent, no quality guarantee.
- DROOL (UK): closest model, but no CEE focus.

## Defensibility (moat)
- Supply: exclusive print rights from the best emerging CEE artists, recruited through the founder's personal network.
- Content: editorial-quality campaigns with professional agency models at a fraction of normal cost.
- Data: searches, room photos, saves and purchases improve search and recommendations over time.
- Brand: a taste-driven identity buyers trust.

## Go-to-market
1. Hungary and diaspora first: artists' own audiences, Instagram/TikTok content (artist stories, "room transformations"), local pop-up exhibitions, partnerships with Budapest cafés and shops.
2. Western Europe (DE, AT, UK, NL): paid social, Pinterest, influencer collaborations; hook = "edgy art from Eastern Europe". Multilingual AI descriptions make new markets ready from day one.
3. Wider CEE: Czech, Polish, Romanian and other artists, possibly under a broader sub-brand.
- Main acquisition weapon: the founder's in-house fashion-quality campaign content.
- Every artist and model doubles as a marketing channel.
- Biggest scaling constraint: customer acquisition cost (CAC).

## Next 3 months
- Onboard 15–20 founding artists with 60+ works.
- Shoot the first campaign with professional models.
- Launch Issue 01, the first release (target: around February 2027).
- Run paid marketing tests (~€1,500) to measure conversion, average order value and CAC.
- A/B test AI search and room matching against normal browsing.

## Key uncertainty and decision rules
- Uncertainty: will buyers pay €35–70 because it's independent CEE art, and can we reach them cheaply?
- If CAC < ~€20 at ~€55 average order → model works, scale.
- If CAC stays far above gross profit per order → pivot toward B2B or selling via existing marketplaces.
- If AI features don't improve conversion → keep them simple, focus on curation and content.

## Needs
- Mentoring on paid acquisition, performance marketing and D2C growth.
- An operations/growth person as the team grows.
- Seed funding for artist onboarding, sample prints, campaign shoots and marketing tests.
- Connections to galleries, design universities (MOME, MKE) and interior/hospitality businesses.

## Site structure (branch `feat/early-access`)
- One navbar for the whole site (`components/shop/site-header.tsx`): shop menus, search overlay, account menu (signed in or out), bag.
- `/` marketing page (`app/(site)/page.tsx`) with the Issue 01 countdown and an Issue 01 preview; search lives in the navbar overlay. Store at `/collections/<handle>` (`all`, `new`, `issue-01`, by medium), prints at `/products/<id>`, as on drool-art.com.
- Bag: a quick sheet from the header (reward meter, "Goes with your bag" suggestions) and a full page at `/bag` to change size, framing and quantity or save for later. Rewards (free shipping from €100, placeholder 10% off from €150) live in `lib/offers.ts`.
- Browsing, saving, the bag and checkout need no account; only `/account` does. Logging in returns to `?next=` or the shop.
- No artist log-in yet: `/join` is the public artist application page ("Are you an artist? Apply here" in the hero).
- Testing in Safari locally needs `pnpm dev:https`: Neon Auth cookies are `Secure`, and Safari drops them on plain `http://localhost` (Chrome keeps them).
- Clickable wireframe: catalogue and artists are sample data (`lib/catalog.ts`); bag, orders and saved prints live in localStorage (`lib/store.ts`); search is keyword matching (`lib/search.ts`) standing in for RAG; there is no room matching in the UI. Sample art is flagged by one preview line (`lib/preview.ts`), shown as a strip under the navbar on shop pages (collections, prints, search); delete it when real works arrive.

## Landing page (current)
- Minimalist monochrome one-pager; copy says "Hungarian" (not CEE). One UI accent, ruby red with white text (`--signal` in `app/globals.css`), kept for rewards and discounts. No artwork is shown yet, only grey UI sketches.
- Wordmark: "Hungarian" in foreground (black/white), "Visuals" in grey. Headline: Instrument Serif (`font-heading`); body: Geist.
- Hero headline animation (`components/animated-headline.tsx`): random letters flash colour on first load; letters hop when the user scrolls away and back to the top.
- Waitlist: email form -> server action `app/actions/waitlist.ts` -> Neon Postgres table `waitlist` (role buyer|artist). Needs `DATABASE_URL`; schema in `db/migrations`, apply with `pnpm db:migrate`.
- Neon: project `quiet-tree-28366049`, branch `production` (eu-central-1), declared in `neon.ts` (Postgres + Neon Auth). DB access via `pg` pool in `lib/db.ts`. Auth (Managed Better Auth) via `lib/auth/server.ts`, proxied at `/api/auth/[...path]`; `/api/me` is the protected example. No login UI yet. `NEON_AUTH_COOKIE_SECRET` is app-managed (not pulled by Neon).
