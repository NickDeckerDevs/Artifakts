# Dune gift reservations

2026-12-25 — Deacon + dot — Dot-Ref: DOT-20261225-DUNELIVE

The original GitHub Pages Dune collection remains the entry point. The 14 currently missing ASINs are allow-listed on a separate production Cloudflare Worker and D1 database. Clicking a gift button atomically reserves the title for fifteen minutes before opening the original prefilled Audible form. Other visitors see the countdown on five-second refresh; the button fails closed if the service cannot be reached. The title art links to the Audible detail page, not directly to checkout, and copied wishlist links return to the relevant book on the reservation-enabled page.

Production endpoint: https://artifakts-dune-gifts.nickdeckerdevs.workers.dev/status

Temporary holds and confirmed gifts use separate tables; the 2-book staging worker/database is untouched. Confirmed Gifted and Owned states have no public write endpoint. Do not mark a book gifted from clicks, a buyer's statement, or a purchase confirmation addressed to the buyer. The first genuine incoming gift email must be inspected and its edition matched before setting Gifted via authenticated administrative access; a later confirmed gift is valid even after reservation expiry. Never put claim URLs, codes or raw emails in the repository or Worker logs. Only switch the source markdown Owned flag once actually redeemed/owned. Automated email-to-confirmation and permanent JSON sync remain pending verification; no automatic confirmation is enabled.

Source: worker.mjs, schema.sql, wrangler.jsonc. The initial deployment used Cloudflare REST API with the same bindings. For future changes update missing-ASIN allow-list from the markdown and rebuild the page using `node relics/build-dune.mjs`. Keep the API endpoint and prefilled gift form in sync. Verify the current Cloudflare configuration before redeploying; don't confuse staging and production. Roll back frontend by reverting this commit (no database deletion).
