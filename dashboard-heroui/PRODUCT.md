# COD HERO product context

COD HERO is an Arabic RTL frontend preview for merchants working with cash-on-delivery commerce. The user-selected identity and tagline, **لكل تاجر بطل**, apply across the platform. The current implementation is React, Vite, HeroUI and HashRouter; it has no connected production backend.

## Users and jobs

Merchants review order, shipment and financial summaries; inspect orders and shipments; prepare drafts; browse products; configure product offers and storefront landing pages; preview imports, account settings and integrations. Public visitors can view the home page, blog, and login/registration screens. Customer-facing landing-page previews include cart and checkout views.

## Current surfaces

Routes are defined in `src/App.jsx`; navigation lives in `src/config/navigation.js`. The merchant shell covers dashboard, products, orders/drafts/details, shipments/details, wallet, affiliate, offers, calculator, pricing, marketing fund, integrations, import orders, settings, help and landing-page tools. Public routes include `/home`, `/blog`, `/blog/:slug`, `/auth/login`, `/auth/register`, and the existing `/hala-land/preview/:pageId` family. Keep historical route names and redirects for compatibility.

## Evidence and limits

Recorded source data is under `src/data/`; account presentation is in `src/config/account.js`. Preserve recorded values, identifiers, SKUs and their meanings. Some datasets and imagery are explicitly illustrative; unavailable records stay unavailable. Local forms, filters, drafts and previews do not constitute real registration, payments, shipments, account provisioning or external order updates. Persistence varies by feature; inspect the relevant provider before changing behavior.

Affiliate UI derives a local registration-preview link on the current origin while preserving the referral code from `src/data/affiliate.json`. No production domain or live referral service is established. Service pricing reads `currentServicePrices` in `src/data/wallet.js`; do not invent missing tariffs or make guarantees. Generated packing/team/delivery photos illustrate the identity and do not verify actual facilities or staff. Legal/help learning content includes labeled drafts and previews.

The public homepage includes user-requested mascot illustrations based on the supplied COD HERO character sheet. The original team illustration remains in the top hero. The parcel pose has a controllable CSS animation beside the operating journey after services; a laptop pose remains static above the platform diagram. This implementation uses transparent 3D-rendered PNG artwork, not a downloadable or rigged 3D model. Asset-generation evidence is in `src/assets/mascot/PROVENANCE.json`.

## Durable constraints

Keep compact merchant workflows, Arabic RTL, accessible keyboard controls, honest states, reduced-motion support and existing data/route/storage compatibility. Customer-authored product/store content remains meaningful. Use the exact supplied COD HERO artwork, Arabic IBM Plex Sans Arabic and English Montserrat. Visual tokens and component rules live in `DESIGN.md`; historical archived releases remain immutable.
