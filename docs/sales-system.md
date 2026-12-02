# OlaDigitalHub — Connected Sales System

**Owner:** Ola Medunoye · **Status:** Working draft, updated with Ola's answers and a platform audit · **Last updated:** 2 December 2026

## The problem this solves

Nine platforms run as nine small businesses will produce nine sets of prices, nine sets of reviews, nine reporting exports and no clear view of what is actually selling. The time cost lands on one person.

The fix is to give every platform **one job**. Each platform either *creates demand*, *converts demand* or *delivers a specific audience*. No platform does all three, and every product has one canonical checkout.

> Note: the original brief refers to eight platforms but lists nine (Shopify, Payhip, Gumroad, Fiverr, Amazon Kindle, Nestuge, Selfany, Pinterest, LinkedIn). This document covers all nine.

---

## What the audit found (2 December 2026)

Checked directly: Shopify (admin and analytics) and Fiverr (public gigs). Payhip, Gumroad, KDP, Nestuge, Selfany, Pinterest and LinkedIn have no connection from this workspace, so they were not inspected.

| Finding | Evidence | Implication |
|---|---|---|
| Shopify and Payhip sell **different** catalogues, not the same one | Shopify: 6 active products, none of the six website HR products. Two are HR toolkits for small teams (Hiring Tracker £12, Onboarding Kit £15); four are consumer guides (meal planning, decluttering, freelancer invoicing, CV/interview workbook) | No duplicate-store problem today. The real issue is brand: the OlaDigitalHub name is selling grocery and decluttering guides next to executive People Analytics |
| Shopify has no real sales yet | One order in 12 months containing all six products at £0 net, consistent with a test order. 26 sessions in 90 days, all direct; no referral traffic | Shopify is live but not part of any traffic route. The website did not link to it |
| Fiverr is the entry tier, priced well below the website services | Three gigs at US$25–195 (data analysis, Power BI dashboard, branded Excel dashboard) against £799–£2,500 for website builds | Acceptable as a deliberately narrow entry point, but corporate buyers who see both will anchor on the lower figure. Keep Fiverr packages tightly scoped (they already are) and never reference Fiverr prices in B2B proposals |
| Nestuge and Selfany pay out in US dollars | Ola's confirmation | Platform pricing is a USD price derived from GBP |
| The same products are on Kindle | Ola's confirmation | Exclusivity risk if any of those titles is enrolled in KDP Select (Decision 2) |
| Invoice payment is available | Ola's confirmation | The For Teams page now states that organisations can pay by invoice |

**Changes made as a result:** the two Shopify HR toolkits are now listed on the website's Templates page under "For small teams", with outbound clicks tracked as `product_link_click` (`method: shopify`). The four consumer products are deliberately not linked from the professional site.

## 1. Operating model

```
DEMAND                       DECISION                       CONVERSION
Pinterest  ─┐                                               ┌─ Payhip: professional HR line   
LinkedIn   ─┼──►  Website (product pages, For Teams page) ──┼─ Shopify: small-team HR toolkits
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
| **Payhip** | Checkout for the professional HR analytics line and bundles | — | Confirmed orders, net revenue, refunds | Each product has exactly one checkout; the website links to that one |
| **Shopify** | Checkout for small-team HR toolkits; home for the consumer line (Decision 1) | — | Same as Payhip | One product, one store: do not add the Payhip HR products to Shopify while both run |
| **Gumroad** | Marketplace discovery among creator/analyst buyers; tiered licence versions | — | Marketplace-originated orders | Same price as Payhip; list a curated subset, not the full catalogue |
| **Fiverr** | Productised services: dashboard builds, customisation, consultations | — (stays on Fiverr) | Orders, average order value, repeat buyers | Fiverr's terms prohibit moving buyers off-platform; never pitch the website inside Fiverr messages |
| **Amazon Kindle** | Organic search discovery and authority | Website free resource (via back matter) | Units, page reads, website visits from book links | Same products are listed: confirm KDP Select status per title now (Decision 2) |
| **Nestuge** | Additional distribution and affiliate reach; USD payout | — | Orders, affiliate-driven orders | USD price set from the GBP price using one documented exchange rate, reviewed quarterly |
| **Selfany** | Additional distribution; USD payout | — | Orders | Same rule as Nestuge; drop after 90 days if it duplicates Nestuge buyers without adding volume |
| **Pinterest** | Organic acquisition for templates and checklists | Website product and free-resource pages | Outbound clicks → website sessions → free downloads | Pins link to the website with UTM tags, never directly to Payhip |
| **LinkedIn** | Professional and corporate acquisition | For Teams page, Book a Call | Profile visits, enquiries, discovery calls booked | Educational posts; the offer sits in the profile, Featured section and comments, not in every post |

## 3. Decisions required

**Decision 1 — What Shopify is for.**
Shopify and Payhip currently sell different products, so there is no duplication to remove. The decision is about brand.

| Option | What it means | Trade-off |
|---|---|---|
| A. Split by audience *(recommended)* | Payhip carries the professional HR analytics line; Shopify carries the small-team HR toolkits. Move the four consumer guides to a separately named collection or sub-brand so "OlaDigitalHub" stays tied to People Analytics | Some rework on Shopify; protects credibility with corporate buyers |
| B. Consolidate on Shopify | Move the Payhip products to Shopify and retire the Payhip store | One store and customer list; costs a migration of links, README and tracking |
| C. Leave as is | Both stores, mixed consumer and professional catalogue under one name | Least effort; weakest positioning for the B2B offer |

Recommendation: Option A now. Revisit Option B once Shopify shows real orders from linked traffic.

*Decided 2 December 2026 (Ola delegated the call): Option A, applied in its lightest reversible form.* The store already separated the lines into two collections ("Hiring & Onboarding" and "Practical Work & Everyday Guides"), but the home page featured only the four consumer guides. Changes made in Shopify:
- The two HR toolkits were added to the home page collection, so the store now leads with HR.
- Every product now has a product type, "HR Toolkit" or "Everyday Guide", so Shopify sales reports can separate the two lines.

Not done, and not recommended until the consumer line shows real sales: renaming it as a separate brand or moving it to its own store.

**Decision 2 — Kindle exclusivity (urgent).**
The same products are on Kindle. If any of those titles is enrolled in KDP Select, Amazon requires the digital edition to be exclusive to Amazon for each 90-day term, and the same PDF on Payhip, Gumroad, Nestuge or Selfany breaches that. Amazon can remove the title from Select or take further action on the account.
Action: in KDP Bookshelf, check the Select status of every title that duplicates a product sold elsewhere. For each one, either turn off auto-renewal and leave Select at the end of the current term, or stop selling that PDF elsewhere. Confirm against current KDP terms.

**Decision 3 — Nestuge and Selfany.**
Both pay out in US dollars. Set one USD price per product from the GBP list price at a documented exchange rate. Start with one platform; add the second only if it brings buyers the first does not.

## 4. Product-to-channel matrix

Current live products (prices as listed on the website):

| Product | Price | Website | Checkout | Gumroad | Nestuge / Selfany | Kindle | Fiverr | Pinterest | LinkedIn |
|---|---|---|---|---|---|---|---|---|---|
| Executive HR Dashboard | £79 | ● | Payhip | ● | ● | — | Upsell: customisation gig | ● | ● B2B |
| HR KPI Dictionary | £49 | ● | Payhip | ● | ● | If listed: check Select status | — | ● | ● |
| Executive HR Report Template | £29 | ● | Payhip | ● | ● | — | Upsell: board-pack gig | ● | ● |
| HR Analytics Fundamentals | £20 | ● | Payhip | ● | ● | If listed: check Select status | — | ● | ● |
| HR Dashboard Launch Checklist | Free | ● | Payhip (free) | — | — | Back-matter lead magnet | — | ● lead magnet | ● lead magnet |
| HR KPI Cheat Sheet | Free | ● | Payhip (free) | — | — | Back-matter lead magnet | — | ● lead magnet | ● lead magnet |
| Small Team Hiring Tracker | £12 | ● | Shopify checkout | Optional | ● | — | — | ● | — |
| New Starter Onboarding Kit | £15 | ● | Shopify checkout | Optional | ● | — | — | ● | — |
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
| 1–3 | Foundations | KDP Select status checked per title; Decisions 1–3 made; pricing rule applied; UTM convention live; For Teams page published; licence terms drafted | Every live listing matches the website price |
| 4–6 | Demand channels | LinkedIn profile and Featured section point to For Teams; 10–15 Pinterest pins to product and free-resource pages; Fiverr gigs aligned to the services ladder | UTM-tagged sessions visible in GA4 |
| 7–9 | Marketplaces | Curated Gumroad listings; first local-currency platform live; Kindle manuscript in progress | Orders reconcile to platform records |
| 10–13 | Review | First monthly review; keep / fix / stop call per platform; publish team-licence price if three or more conversations support it | Written decision for each platform |

## 8. Risks

| Risk | Mitigation |
|---|---|
| Maintenance load across nine listings | Curated subsets on marketplaces; one master product sheet as source of truth for copy and price |
| Price drift between platforms | Pricing rule plus monthly listing audit |
| Fiverr account risk from off-platform contact | Keep Fiverr self-contained; corporate leads come through LinkedIn and the website |
| KDP Select exclusivity breach | Distinct book edition; confirm terms before enrolment |
| Over-claiming results to corporate buyers | Use only verified outcomes; no invented case-study metrics |
| Buyers sending employee data in enquiries | The For Teams page repeats the existing warning against sharing personal or sensitive HR data |

## Open questions for Ola

Answered 2 December 2026: Shopify is live; Nestuge and Selfany pay in USD; the same products are on Kindle; invoice payment is available.

Still open:
1. Which Kindle titles are enrolled in KDP Select? This workspace cannot sign in to KDP. Check KDP Bookshelf (the "KDP Select" column shows enrolment per title), or attach your computer to a session through Remote Control in the Claude desktop app so it can be checked in your logged-in browser.
2. Listing audit for Payhip, Gumroad, Nestuge, Selfany, Pinterest and LinkedIn. No computer is attached and none of these platforms is connected, so the best fit is a product or listings export (CSV) from Payhip and Gumroad, and screenshots of the Nestuge, Selfany, Pinterest and LinkedIn listings. Each will be checked against the pricing rule and the product-to-channel matrix.
