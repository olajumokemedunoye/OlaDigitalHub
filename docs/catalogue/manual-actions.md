# Actions that need Ola's login

These changes are approved but could not be made through any connection available on 2 December 2026. Each one takes a few minutes in the platform's own dashboard.

## 1. Pinterest: point every pin at Payhip (about 10 minutes)

Pinterest's API refused pin edits for this connection (`pin_edit` is a restricted feature). Seven of the eight pins send visitors to Shopify, which is no longer the website's checkout; four of those have no tracking tags. Edit each pin (**pin → ⋯ → Edit Pin → Website**) and paste the new link.

| Pin title | New link |
|---|---|
| Excel Recruitment Tracker Tip: Update Your Review Date | `https://payhip.com/b/2aGTP?utm_source=pinterest&utm_medium=organic_social&utm_campaign=hiring_tracker_oct2026&utm_content=review_date_tip_20261029` |
| Hiring Follow-Up Checklist: Next Action, Owner and Due Date | `https://payhip.com/b/2aGTP?utm_source=pinterest&utm_medium=organic_social&utm_campaign=hiring_tracker_oct2026&utm_content=next_action_tip_20261029` |
| Excel Hiring Tracker for Small Teams \| Applicant Follow-Up Template | `https://payhip.com/b/2aGTP?utm_source=pinterest&utm_medium=organic_social&utm_campaign=hiring_tracker_oct2026&utm_content=followups_pin_20261028` |
| Excel Hiring Tracker for Small Teams: Applicant and Interview Template | `https://payhip.com/b/2aGTP?utm_source=pinterest&utm_medium=organic_social&utm_campaign=hiring_tracker_oct2026&utm_content=cover_pin_20261023` |
| Paid, Without the Chase | `https://payhip.com/b/ZdO6S?utm_source=pinterest&utm_medium=organic_social&utm_campaign=invoice_followup_oct2026&utm_content=product_pin_20261021` |
| The Interview Shortlist | `https://payhip.com/b/m9KnL?utm_source=pinterest&utm_medium=organic_social&utm_campaign=interview_shortlist_oct2026&utm_content=product_pin_20261021` |
| Room to Breathe | `https://payhip.com/b/IVNvu?utm_source=pinterest&utm_medium=organic_social&utm_campaign=room_to_breathe_oct2026&utm_content=product_pin_20261021` |
| The Grocery Reset | `https://payhip.com/b/P6Ztl?utm_source=pinterest&utm_medium=organic_social&utm_campaign=grocery_reset_oct2026&utm_content=product_pin_20261021` |

Also: delete or rename the empty boards "Core Boards,Seasonal,Promos" and "Social" (0 pins each), and the secret board "Fashion, Home & Decor, Beauty". Empty boards make a business profile look unfinished.

**Current performance (lifetime, all 8 pins):** 116 impressions, 1 pin click, 0 outbound clicks, 0 saves. Too early to judge; the hiring-tracker pins are under five weeks old.

## 2. Gumroad: finish the two new drafts (about 5 minutes)

Created as unpublished drafts with the same price, description and tags as Shopify:
- Small Team Hiring Tracker — `https://oladigitalhub.gumroad.com/l/isbyxl`
- New Starter Onboarding Kit — `https://oladigitalhub.gumroad.com/l/joliew`

Upload the same ZIP and cover image used on Payhip, then publish. Do not publish without the file; buyers would receive nothing.

## 3. Payhip: rename one product (1 minute)

Rename "Monthly HR Report Template — 12-Slide Board Deck (PowerPoint) + Narrative Report (Word)" to "Executive HR Report Template — Board Deck (PowerPoint) + Narrative Report (Word)" to match the website and Gumroad. Payhip has no connection available.

## 4. LinkedIn: Company Page (about 20 minutes)

LinkedIn does not allow pages to be created or profiles closed through its API. Steps are in `docs/sales-system.md`, open question 3.

## 5. Nestuge, Selfany, Kindle: add links to the catalogue

No connection exists for these. Copy each product's link into `docs/catalogue/products.csv` (columns `nestuge_url`, `selfany_url`, `kindle_url`) and check each price against the `price_gbp` column (USD platforms: convert at one documented rate).
