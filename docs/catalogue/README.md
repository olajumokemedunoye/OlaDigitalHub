# Master product catalogue

`products.csv` is the single source of truth for every OlaDigitalHub product: its name, product line, GBP list price, and its link on each platform. Update it first whenever a product, price or link changes, then update the platforms to match.

**Last checked:** 2 December 2026

## How each column was filled

| Column | Source | Status |
|---|---|---|
| `payhip_url` | Public Payhip store | Verified, all 12 products |
| `shopify_url` | Shopify Admin API | Verified, 6 products |
| `gumroad_url` | Gumroad API (connected account) | Verified, 10 products |
| `website_url` | This repository | Verified |
| `nestuge_url`, `selfany_url` | — | **Not yet filled.** Store listings could not be read (pages render in the browser and no API connection exists) |
| `kindle_url` | — | **Not yet filled.** No title is enrolled in KDP Select (confirmed by Ola); add ASIN links from KDP Bookshelf |

## Price parity result

Every product sold on more than one of Payhip, Shopify and Gumroad has the **same GBP price on each**. No price corrections are needed on those three platforms.

## Gaps found

| Gap | Recommendation |
|---|---|
| Small Team Hiring Tracker and New Starter Onboarding Kit are not on Gumroad | Add them to Gumroad (needs the product files), or leave them off deliberately. Gumroad has recorded no sales on any product yet, so this is low priority |
| Report template name differs: Payhip "Monthly HR Report Template", Gumroad and website "Executive HR Report Template" | Rename the Payhip listing to "Executive HR Report Template" so buyers and reviews connect |
| Gumroad free-product receipts link buyers to Gumroad product pages for upsells | Acceptable inside Gumroad; keep it |
| Nestuge, Selfany and Kindle links missing | Export the product list (or copy the links) from each and add them here |

## Sales signal

Gumroad reports **0 sales** on all 10 products; Shopify has one £0 test order. Payhip order data was not available here. Revenue figures in reporting must come from each platform's own order records, never from this file.
