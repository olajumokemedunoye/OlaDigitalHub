# OlaDigitalHub — Connected Sales System

**Owner:** Ola Medunoye · **Status:** Working draft, updated with Ola's answers and a platform audit · **Last updated:** 2 December 2026

## The problem this solves

Nine platforms run as nine small businesses will produce nine sets of prices, nine sets of reviews, nine reporting exports and no clear view of what is actually selling. The time cost lands on one person.

The fix is to give every platform **one job**. Each platform either *creates demand*, *converts demand* or *delivers a specific audience*. No platform does all three, and every product has one canonical checkout.

> Note: the original brief refers to eight platforms but lists nine (Shopify, Payhip, Gumroad, Fiverr, Amazon Kindle, Nestuge, Selfany, Pinterest, LinkedIn). This document covers all nine.

---

## What the audit found (2 December 2026)

Checked directly: Shopify (admin and analytics), Fiverr (public gigs), and the public pages of Payhip, Gumroad, Nestuge, Substack and LinkedIn. KDP, Selfany and Pinterest could not be checked: their pages need Ola's login, and no public store page was found.

| Finding | Evidence | Implication |
|---|---|---|
| Payhip sells **everything**; Shopify duplicates part of it | Payhip public store: 12 products in three collections (HR Reporting & Analytics, Hiring & Onboarding, Practical Work & Everyday Guides). Shopify: 6 of those 12 (two small-team HR toolkits, four consumer guides), at identical prices | Same product, two checkouts. Prices are consistent, but sales history and customer lists are split, and Shopify adds a subscription for products Payhip already sells. *Corrects an earlier version of this table, which said the catalogues did not overlap; that was based on Shopify data alone* |
| The professional and consumer lines share one brand on both stores | Payhip's store description covers "small teams, HR reporting and everyday planning" | The OlaDigitalHub name sells meal planning and decluttering next to executive People Analytics |
| The Payhip store page is set to `noindex` | Public page metadata | Search engines are told not to list the store page; check whether that is a Payhip store setting you chose |
| Product naming differs between site and store | Website "Executive HR Report Template"; Payhip "Monthly HR Report Template — 12-Slide Board Deck…" | Align to one name so buyers and reviews connect |
| Shopify has no real sales yet | One order in 12 months containing all six products at £0 net, consistent with a test order. 26 sessions in 90 days, all direct; no referral traffic | Shopify is live but not part of any traffic route. The website did not link to it |
| Fiverr is the entry tier, priced well below the website services | Three gigs at US$25–195 (data analysis, Power BI dashboard, branded Excel dashboard) against £799–£2,500 for website builds | Acceptable as a deliberately narrow entry point, but corporate buyers who see both will anchor on the lower figure. Keep Fiverr packages tightly scoped (they already are) and never reference Fiverr prices in B2B proposals |
| Nestuge and Selfany pay out in US dollars | Ola's confirmation | Platform pricing is a USD price derived from GBP |
| The same products are on Kindle | Ola's confirmation | No risk today: Ola confirmed no title is enrolled in KDP Select (Decision 2, closed) |
| Gumroad mirrors the catalogue at identical prices | Gumroad API: 10 products, every price matches Payhip; Hiring Tracker and Onboarding Kit are not listed; 0 sales recorded on all 10 | Price parity confirmed across Payhip, Shopify and Gumroad. Full product-by-platform links are in `docs/catalogue/products.csv` |
| Nestuge store is live | oladigitalhub.nestuge.com; description covers HR templates, analytics services and everyday guides | Listings load only in a browser and could not be read |
| Substack is a tenth channel, and already the best-instrumented one | Notes link straight to Payhip product pages with full UTM tags (`utm_source=substack`). 1 subscriber; profile set to `noindex` | The UTM discipline here is the standard to copy to Pinterest and LinkedIn. Audience is not yet large enough to judge |
| Two LinkedIn identities | A personal profile (Olajumoke Medunoye) and a second *personal-type* profile named "Ola Digital Hub" (42 connections) | LinkedIn's terms require profiles to belong to real people; a business belongs on a Company Page. Move the brand to a Company Page and close the second profile, or the account risks restriction and splits followers |
| Invoice payment is available | Ola's confirmation | The For Teams page now states that organisations can pay by invoice |

**Changes made as a result:** the two small-team HR toolkits are now listed on the website's Templates page under "For small teams", linked to their **Payhip** pages so every website purchase goes through one checkout. The four consumer products are deliberately not linked from the professional site.

## 1. Operating model

```
DEMAND                       DECISION                       CONVERSION
Pinterest  ─┐                                               ┌─ Payhip: single checkout         
LinkedIn   ─┼──►  Website (product pages, For Teams page) ──┼─ (Shopify: secondary storefront, not linked)
                                                            ├─ Calendly → proposal → invoice (B2B)
Kindle     ─┘     – one source of truth for price & scope   └─ Fiverr gigs (services, on-platform)

AUDIENCE-SPECIFIC MARKETPLACES (sell, but do not send traffic to)
Gumroad · Nestuge · Selfany · Amazon Kindle
```

The website is the hub. Owned channels (Pinterest, LinkedIn) point to the website, not to a checkout, so that every visit is measured in GA4 before the visitor leaves.

## 2. Role of each platform

| Platform | Job | Sends traffic to | Primary metric | Rule that keeps it in its lane |
|---|---|---|---|---|
| **Website** | Hub: price, scope, credibility | Canonical checkout, Calendly | Product-page visits → `product_link_click` | Only place where full catalogue and B2B offer live |
| **Payhip** | Single checkout for every product the website links | — | Confirmed orders, net revenue, refunds | Each product has exactly one checkout; the website links to that one |
| **Shopify** | Secondary storefront until Decision 1 is settled | — | Same as Payhip | Not linked from the website; prices kept identical to Payhip; no new products added while both run |
| **Gumroad** | Marketplace discovery among creator/analyst buyers; tiered licence versions | — | Marketplace-originated orders | Same price as Payhip; list a curated subset, not the full catalogue |
| **Fiverr** | Productised services: dashboard builds, customisation, consultations | — (stays on Fiverr) | Orders, average order value, repeat buyers | Fiverr's terms prohibit moving buyers off-platform; never pitch the website inside Fiverr messages |
| **Amazon Kindle** | Organic search discovery and authority | Website free resource (via back matter) | Units, page reads, website visits from book links | Stay out of KDP Select while the same products are sold elsewhere (Decision 2) |
| **Nestuge** | Additional distribution and affiliate reach; USD payout | — | Orders, affiliate-driven orders | USD price set from the GBP price using one documented exchange rate, reviewed quarterly |
| **Selfany** | Additional distribution; USD payout | — | Orders | Same rule as Nestuge; drop after 90 days if it duplicates Nestuge buyers without adding volume |
| **Pinterest** | Organic acquisition for templates and checklists | Website product and free-resource pages | Outbound clicks → website sessions → free downloads | Pins link to the website with UTM tags, never directly to Payhip |
| **Substack** | Short educational notes that link to product pages | Payhip product pages (UTM-tagged) | Clicks and subscribers | Keep the existing UTM convention; post the same insight as LinkedIn, adapted, not duplicated word for word |
| **LinkedIn** | Professional and corporate acquisition | For Teams page, Book a Call | Profile visits, enquiries, discovery calls booked | Educational posts; the offer sits in the profile, Featured section and comments, not in every post |

## 3. Decisions required

**Decision 1 — What Shopify is for.**
Payhip already sells all 12 products; Shopify duplicates six of them at the same prices and has recorded no real sales.

| Option | What it means | Trade-off |
|---|---|---|
| A. Payhip as the single checkout; Shopify kept as a secondary storefront *(applied now)* | Website links only to Payhip. Shopify stays live, unlinked, at identical prices | No migration; one sales record for website traffic. Shopify keeps costing its subscription |
| B. Consolidate on Payhip; close Shopify | Cancel the Shopify plan once its remaining value is confirmed | Lowest cost and effort; gives up Shopify's storefront and app ecosystem |
| C. Consolidate on Shopify | Move all 12 products to Shopify, repoint links, retire Payhip | Stronger branded store; migration work and a subscription carrying every sale |

Recommendation: Option A now, then decide between B and C at the 90-day review on evidence. If Shopify still has no orders from its own traffic by then, choose B.

*Applied 2 December 2026 (Ola delegated the call).* Website product links all go to Payhip. In Shopify, the two HR toolkits were added to the home page so the storefront leads with HR, and every product now has a product type ("HR Toolkit" or "Everyday Guide") so sales reports separate the lines. Both changes are reversible in Shopify admin.

Not done: renaming the consumer line as a separate brand. Revisit only if those guides start selling.

**Decision 2 — Kindle exclusivity. Closed 2 December 2026.**
Ola confirmed that no Kindle title is enrolled in KDP Select, so selling the same products on Payhip, Shopify, Gumroad, Nestuge and Selfany does not conflict with Amazon's terms.
Standing rule: do not enrol any title in KDP Select (including via Kindle Unlimited prompts in KDP) while the same content is sold on another platform. Select requires digital exclusivity to Amazon for each 90-day term.

**Decision 3 — Nestuge and Selfany.**
Both pay out in US dollars. Set one USD price per product from the GBP list price at a documented exchange rate. Start with one platform; add the second only if it brings buyers the first does not.

## 4. Product-to-channel matrix

Current live products (prices as listed on the website):

| Product | Price | Website | Checkout | Gumroad | Nestuge / Selfany | Kindle | Fiverr | Pinterest | LinkedIn |
|---|---|---|---|---|---|---|---|---|---|
| Executive HR Dashboard | £79 | ● | Payhip | ● | ● | — | Upsell: customisation gig | ● | ● B2B |
| HR KPI Dictionary | £49 | ● | Payhip | ● | ● | Listed (not in Select) | — | ● | ● |
| Executive HR Report Template | £29 | ● | Payhip | ● | ● | — | Upsell: board-pack gig | ● | ● |
| HR Analytics Fundamentals | £20 | ● | Payhip | ● | ● | Listed (not in Select) | — | ● | ● |
| HR Dashboard Launch Checklist | Free | ● | Payhip (free) | — | — | Back-matter lead magnet | — | ● lead magnet | ● lead magnet |
| HR KPI Cheat Sheet | Free | ● | Payhip (free) | — | — | Back-matter lead magnet | — | ● lead magnet | ● lead magnet |
| Small Team Hiring Tracker | £12 | ● | Payhip (also on Shopify) | Optional | ● | — | — | ● | — |
| New Starter Onboarding Kit | £15 | ● | Payhip (also on Shopify) | Optional | ● | — | — | ● | — |
| Team / organisation licences | On scope | ● For Teams page | — | Optional versions | — | — | — | — | ● primary |
| Customised dashboard builds | £799 – £2,500 | ● Services | — | — | — | — | ● entry gig | — | ● primary |

**Pricing rule:** one GBP list price per product, identical on every GBP platform. USD platforms (Nestuge, Selfany, Fiverr) convert from that price at one documented rate. Marketplace-only discounts are not used; promotions run everywhere at once or nowhere.

## 5. The corporate opportunity

Individual buyers pay £20–£79 once. An HR team buying for several users, or a business that wants the dashboard adapted to its own data, is a different purchase: higher value, planned, and often paid by invoice. The existing catalogue already supports three B2B offers without building new products:

| Offer | What the buyer gets | How it is sold | Price |
|---|---|---|---|
| **Team licence** | Use of a product or bundle across a named team | For Teams page → call → written licence → invoice | To be set — see hypothesis below |
| **Team bundle + onboarding** | Executive HR Dashboard, KPI Dictionary and Report Template, plus a working session to agree definitions | Same route | To be set |
| **Customised dashboard** | The Executive HR Dashboard adapted to the organisation's metrics, structure and branding | Existing service: Executive HR Dashboard Build | £799 – £2,500 (published) |

**Pricing hypothesis to test, not a commitment:** price a team licence as a multiple of the individual price that is still clearly below the £199 HR Dashboard Audit, so the ladder reads *individual product → team licence → audit → build → monthly partner*. Set the figure after the first three to five buyer conversations, then publish it.

**Licence terms:** write a one-page licence (permitted users, internal use only, no resale, no redistribution outside the organisation) before the first sale. Have it reviewed; do not improvise terms on a call.

**Ideal corporate buyers:** HR managers and People leads in organisations without a dedicated People Analytics function; HR consultants who need a repeatable reporting kit for clients; finance or operations leads who own workforce reporting by default.

## 6. Measurement — one view across nine platforms

The rules already used on the website apply everywhere: a click is intent, not a sale.

1. **UTM convention** on every owned link: `utm_source={platform}&utm_medium={organic|profile|book}&utm_campaign={product-slug}`.
2. **Weekly reconciliation sheet** with one row per platform per week: orders, gross revenue, platform fees, refunds, net revenue — taken from each platform's own records.
3. **B2B pipeline** tracked separately: enquiries (Google Form + inbox) → discovery calls (Calendly) → proposals sent → won / lost, with value.
4. **Monthly review** answers four questions: which platform produced net revenue; which produced *new* buyers rather than moving existing ones; what each platform cost in time; what to stop.

Revenue is never inferred from GA4 click events. Only platform order records count.

## 7. 90-day rollout

| Weeks | Focus | Output | Exit check |
|---|---|---|---|
| 1–3 | Foundations | Decisions 1–3 made (Decision 2 closed); pricing rule applied; UTM convention live; For Teams page published; licence terms drafted | Every live listing matches the website price |
| 4–6 | Demand channels | LinkedIn profile and Featured section point to For Teams; 10–15 Pinterest pins to product and free-resource pages; Fiverr gigs aligned to the services ladder | UTM-tagged sessions visible in GA4 |
| 7–9 | Marketplaces | Curated Gumroad listings; first local-currency platform live; Kindle manuscript in progress | Orders reconcile to platform records |
| 10–13 | Review | First monthly review; keep / fix / stop call per platform; publish team-licence price if three or more conversations support it | Written decision for each platform |

## 8. Risks

| Risk | Mitigation |
|---|---|
| Maintenance load across nine listings | Curated subsets on marketplaces; one master product sheet as source of truth for copy and price |
| Price drift between platforms | Pricing rule plus monthly listing audit |
| Fiverr account risk from off-platform contact | Keep Fiverr self-contained; corporate leads come through LinkedIn and the website |
| KDP Select exclusivity breach | No title is enrolled; keep it that way while content is sold elsewhere |
| Over-claiming results to corporate buyers | Use only verified outcomes; no invented case-study metrics |
| Buyers sending employee data in enquiries | The For Teams page repeats the existing warning against sharing personal or sensitive HR data |

## Open questions for Ola

Answered 2 December 2026: Shopify is live; Nestuge and Selfany pay in USD; the same products are on Kindle; invoice payment is available.

Still open:
1. ~~Kindle Select status~~ Resolved 2 December 2026: no title is enrolled in KDP Select. (The Kindle Unlimited title found by public search, "The Grocery Reset" by Alex Vance, is not Ola's.)
2. **Signed-in dashboards** (Payhip, Gumroad, Selfany, Nestuge, Pinterest, KDP, LinkedIn, Substack) cannot be opened from a cloud session. To let Claude work inside them, open the Claude desktop app on your computer, go to Settings → Claude Code → Remote Control, share a folder, and start a session attached to it; that session can use your logged-in browser. Otherwise, product exports (CSV) from Payhip, Gumroad and Nestuge are enough for the price-parity check.
3. **LinkedIn (approved 2 December 2026; Ola to action, as LinkedIn does not allow page creation or profile closure through its API):**
   1. From the personal profile, open **For Business → Create a Company Page**, choose *Small business*, and name it OlaDigitalHub with the URL `linkedin.com/company/oladigitalhub` (the website already links there). If the page already exists, confirm you are listed as a super admin.
   2. Add the logo, the tagline from the website hero, the website URL, and a **Visit website** button pointing to the For Teams page.
   3. On the "Ola Digital Hub" personal profile, post once that the brand has moved and link the Company Page, then close the profile (**Settings → Account preferences → Account management → Close account**). Its 42 connections do not transfer, so invite relevant ones to follow the page first (Company Pages allow follower invitations).
   4. On your personal profile, set the OlaDigitalHub Company Page as your current position, so the page logo shows on your profile and posts.
