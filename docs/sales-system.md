# OlaDigitalHub — Connected Sales System

**Owner:** Ola Medunoye · **Status:** Working draft for decision · **Last updated:** 2 December 2026

## The problem this solves

Nine platforms run as nine small businesses will produce nine sets of prices, nine sets of reviews, nine reporting exports and no clear view of what is actually selling. The time cost lands on one person.

The fix is to give every platform **one job**. Each platform either *creates demand*, *converts demand* or *delivers a specific audience*. No platform does all three, and every product has one canonical checkout.

> Note: the original brief refers to eight platforms but lists nine (Shopify, Payhip, Gumroad, Fiverr, Amazon Kindle, Nestuge, Selfany, Pinterest, LinkedIn). This document covers all nine.

---

## 1. Operating model

```
DEMAND                       DECISION                       CONVERSION
Pinterest  ─┐                                               ┌─ Canonical checkout (Payhip today)
LinkedIn   ─┼──►  Website (product pages, For Teams page) ──┼─ Calendly → proposal → invoice (B2B)
Kindle     ─┘     – one source of truth for price & scope   └─ Fiverr gigs (services, on-platform)

AUDIENCE-SPECIFIC MARKETPLACES (sell, but do not send traffic to)
Gumroad · Nestuge · Selfany · Amazon Kindle
```

The website is the hub. Owned channels (Pinterest, LinkedIn) point to the website, not to a checkout, so that every visit is measured in GA4 before the visitor leaves.

## 2. Role of each platform

| Platform | Job | Sends traffic to | Primary metric | Rule that keeps it in its lane |
|---|---|---|---|---|
| **Website** | Hub: price, scope, credibility | Canonical checkout, Calendly | Product-page visits → `product_link_click` | Only place where full catalogue and B2B offer live |
| **Payhip** | Canonical checkout for individual products and bundles | — | Confirmed orders, net revenue, refunds | Every website buy button points here until the Shopify decision below is made |
| **Shopify** | Branded storefront — *conditional* (see Decision 1) | — | Same as Payhip | Do not run as a second full store for the same products |
| **Gumroad** | Marketplace discovery among creator/analyst buyers; tiered licence versions | — | Marketplace-originated orders | Same price as Payhip; list a curated subset, not the full catalogue |
| **Fiverr** | Productised services: dashboard builds, customisation, consultations | — (stays on Fiverr) | Orders, average order value, repeat buyers | Fiverr's terms prohibit moving buyers off-platform; never pitch the website inside Fiverr messages |
| **Amazon Kindle** | Organic search discovery and authority | Website free resource (via back matter) | Units, page reads, website visits from book links | Kindle edition is a *book*, not a template; check KDP Select exclusivity before enrolling (see Decision 2) |
| **Nestuge** | Local-currency distribution and affiliate reach *(assumed — confirm)* | — | Orders, affiliate-driven orders | Naira price set from GBP price using one documented exchange rate, reviewed quarterly |
| **Selfany** | Additional local-currency distribution *(assumed — confirm)* | — | Orders | Same rule as Nestuge; drop after 90 days if it duplicates Nestuge buyers without adding volume |
| **Pinterest** | Organic acquisition for templates and checklists | Website product and free-resource pages | Outbound clicks → website sessions → free downloads | Pins link to the website with UTM tags, never directly to Payhip |
| **LinkedIn** | Professional and corporate acquisition | For Teams page, Book a Call | Profile visits, enquiries, discovery calls booked | Educational posts; the offer sits in the profile, Featured section and comments, not in every post |

## 3. Decisions required

**Decision 1 — Shopify or Payhip as the canonical checkout.**
Running both as full stores duplicates fees, splits reviews and customer lists, and doubles catalogue maintenance.

| Option | When it is right | Cost |
|---|---|---|
| A. Keep Payhip canonical; Shopify not yet live *(recommended now)* | Catalogue is small, checkout already works and is measured | Less brand control at checkout |
| B. Move canonical checkout to Shopify; retire Payhip store | You need customer accounts, richer email marketing, B2B quote/invoice flows or a branded catalogue that Payhip cannot provide | Monthly subscription, migration of links, README and GA4 events |

Recommendation: stay on Payhip until one of the Option B needs is real, then migrate in one move rather than running both.

**Decision 2 — Kindle Select or wide distribution.**
KDP Select enrolment requires the e-book to be exclusive to Amazon in digital form for each 90-day term. That conflicts with selling the same PDF on Payhip, Gumroad or Nestuge.
Recommendation: publish a *distinct* book (for example, a narrative guide built from the HR KPI Dictionary content) for Kindle, and keep the templates and PDF toolkits on the direct channels. Confirm the current KDP terms before enrolling.

**Decision 3 — Nestuge and Selfany.**
Their audience, fees and payout terms need confirming before listing. Start with one; add the second only if the first shows orders that would not otherwise have happened.

## 4. Product-to-channel matrix

Current live products (prices as listed on the website):

| Product | Price | Website | Payhip | Gumroad | Nestuge / Selfany | Kindle | Fiverr | Pinterest | LinkedIn |
|---|---|---|---|---|---|---|---|---|---|
| Executive HR Dashboard | £79 | ● | ● checkout | ● | ● | — | Upsell: customisation gig | ● | ● B2B |
| HR KPI Dictionary | £49 | ● | ● checkout | ● | ● | Book edition (Decision 2) | — | ● | ● |
| Executive HR Report Template | £29 | ● | ● checkout | ● | ● | — | Upsell: board-pack gig | ● | ● |
| HR Analytics Fundamentals | £20 | ● | ● checkout | ● | ● | Candidate book edition | — | ● | ● |
| HR Dashboard Launch Checklist | Free | ● | ● delivery | — | — | Back-matter lead magnet | — | ● lead magnet | ● lead magnet |
| HR KPI Cheat Sheet | Free | ● | ● delivery | — | — | Back-matter lead magnet | — | ● lead magnet | ● lead magnet |
| Team / organisation licences | On scope | ● For Teams page | — | Optional versions | — | — | — | — | ● primary |
| Customised dashboard builds | £799 – £2,500 | ● Services | — | — | — | — | ● entry gig | — | ● primary |

**Pricing rule:** one GBP list price per product, identical on every GBP platform. Local-currency platforms convert from that price. Marketplace-only discounts are not used; promotions run everywhere at once or nowhere.

## 5. The corporate opportunity

Individual buyers pay £20–£79 once. An HR team buying for several users, or a business that wants the dashboard adapted to its own data, is a different purchase: higher value, planned, and often paid by invoice. The existing catalogue already supports three B2B offers without building new products:

| Offer | What the buyer gets | How it is sold | Price |
|---|---|---|---|
| **Team licence** | Use of a product or bundle across a named team | For Teams page → call → written licence → payment | To be set — see hypothesis below |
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
| 1–3 | Foundations | Decisions 1–3 made; pricing rule applied; UTM convention live; For Teams page published; licence terms drafted | Every live listing matches the website price |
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

1. Is Shopify already live with products, or still planned?
2. Confirm Nestuge and Selfany: target audience, fees and payout currency.
3. Which product would you most like to see as a Kindle book?
4. Are you able to accept invoice payments from organisations today, and in which currencies?
