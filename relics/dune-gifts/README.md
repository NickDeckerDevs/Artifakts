# Dune gift reservations

2026-12-25 — Deacon + dot — Dot-Ref: DOT-20261225-DUNELIVE

The original GitHub Pages Dune collection remains the entry point. The 14 currently missing ASINs are allow-listed on a separate production Cloudflare Worker and D1 database. Clicking a gift button atomically reserves the title for fifteen minutes before opening the original prefilled Audible form. Other visitors see the countdown on five-second refresh; the button fails closed if the service cannot be reached. The title art links to the Audible detail page, not directly to checkout, and copied wishlist links return to the relevant book on the reservation-enabled page.

Production endpoint: https://artifakts-dune-gifts.nickdeckerdevs.workers.dev/status

Temporary holds and confirmed gifts use separate tables; the 2-book staging worker/database is untouched. Confirmed Gifted and Owned states have no public write endpoint. Do not mark a book gifted from clicks, a buyer's statement, or a purchase confirmation addressed to the buyer. The first genuine incoming gift email must be inspected and its edition matched before setting Gifted via authenticated administrative access; a later confirmed gift is valid even after reservation expiry. Never put claim URLs, codes or raw emails in the repository or Worker logs. Only switch the source markdown Owned flag once actually redeemed/owned. The first two genuine recipient gift emails were verified on December 25. Confirmed states are mirrored to `gifted.json` as a durable snapshot; D1 remains the live source of truth. The public page fails closed if the live availability endpoint fails. The email monitor matches only verified recipient-side gift messages to exact allow-listed ASINs; no claim links are opened. A received gift is not yet proof of ownership.

Source: worker.mjs, schema.sql, wrangler.jsonc. The initial deployment used Cloudflare REST API with the same bindings. For future changes update missing-ASIN allow-list from the markdown and rebuild the page using `node relics/build-dune.mjs`. Keep the API endpoint and prefilled gift form in sync. Verify the current Cloudflare configuration before redeploying; don't confuse staging and production. Roll back frontend by reverting this commit (no database deletion).

## Decision log

2026-12-25 — Deacon + dot — Dot-Ref: DOT-20261225-DUNEGIFTS

Verified two genuine recipient-side Audible gift receipts for Chapterhouse: Dune and The Road to Dune; confirmed the exact ASINs, recorded both as Gifted in production D1, and added the durable JSON snapshot. No redemption or source Owned changes. The snapshot intentionally excludes personal, purchase and claim details.

2026-12-25 — Deacon + dot — Dot-Ref: DOT-20261225-DUNELIST

Live confirmed states now drive the wishlist count, distinct received-gift section in gift order, random suggestions, copied gift links and navigation labels. Gift suggestions exclude confirmed and temporarily reserved titles. Library ownership remains separate. The Gmail event monitor is active and confirms exact authenticated matching recipient gift receipts automatically, without redemption.

2026-12-25 — Deacon + dot — Dot-Ref: DOT-20261225-BUTLERIAN-GIFT

The live email monitor automatically verified a genuine recipient Audible gift for The Butlerian Jihad (B002V0GCCC), set Gifted in production D1 and mirrored the record here. No redemption or ownership change.
