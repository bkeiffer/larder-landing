# Larder landing page

Indexable marketing site for **Larder**, a household meal planner.

Positioning: **Everyone's plate. One grocery budget.**

The free planner opens at https://larder-ae2b.apps.grok.bot (no sign-up required).

Free plans the current week. Household Pro is Living Kitchen Memory, $5.99/mo or $44.99/yr per household, checked out on Whop:

- Larder Pro Monthly ($5.99/mo): https://whop.com/checkout/plan_bM9Ibzb1zrmwC
- Larder Pro Annual ($44.99/yr): https://whop.com/checkout/plan_qn3QNx1c0EIxc

## Pages

- `/` landing page with a labeled sample Sunday ledger and the Free vs. Pro comparison
- `/mealime-alternative/` Switching from Mealime (linked from the footer and listed in the sitemap)
- `/privacy/` cookies, server storage, 30-day Free snapshot, Whop payment data, JSON export and kitchen deletion
- `/terms/` Household Pro, Whop checkout, renewal, cancellation and refunds
- `/disclaimer/`
- `404.html` page shown by Cloudflare Pages for unknown paths (noindex, no canonical)

## Cloudflare Pages files

- `_headers` sets `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and `X-Frame-Options` for all paths.

## Stack

Static HTML, CSS, and a small amount of JavaScript for the sample store comparison. Literata and Source Sans 3 are self-hosted under `assets/fonts/` (SIL Open Font License).

## Disclaimer

Larder is not affiliated with Mealime, Meals Hub, or Albertsons Companies. Portion and nutrition figures are estimates, not medical or pediatric advice.

## License

MIT. See [LICENSE](LICENSE).
