<div align="center">

# 🌱 KisanLink

### Pakistan's Smart Agriculture Marketplace

*Connecting Pakistani farmers directly with mills, exporters, and wholesale buyers — with transparent PKR offers, net transport calculations, and a bilingual English/Urdu AI agriculture assistant.*

[![Built for GDG Cloud Islamabad Buildathon](https://img.shields.io/badge/GDG%20Cloud%20Islamabad-DevFest%20Buildathon-102B22?style=for-the-badge)](https://github.com/huzaifa-devpk/KisanLink)
[![React 19](https://img.shields.io/badge/React-19-176B45?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-176B45?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-102B22?style=for-the-badge&logo=tailwindcss&logoColor=C5F36A)](https://tailwindcss.com/)
[![Gemini API](https://img.shields.io/badge/Google%20Gemini-Interactions%20API-C5F36A?style=for-the-badge&logo=googlegemini&logoColor=102B22)](https://ai.google.dev/)
[![Express](https://img.shields.io/badge/Express-Server%20Proxy-18231E?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-176B45?style=for-the-badge)](./LICENSE)

**Demo Prototype** · **Currency: PKR** · **Bilingual: English & اردو (RTL)** · **Persistent Browser Storage**

</div>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Our Solution](#our-solution)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [How It Works](#how-it-works)
- [AI Integration](#ai-integration)
- [Screenshots](#screenshots)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Future Improvements](#future-improvements)
- [Buildathon Information](#buildathon-information)
- [Acknowledgements](#acknowledgements)
- [License](#license)

---

## Project Overview

**KisanLink** is a full-stack web prototype built for the **GDG Cloud Islamabad Buildathon (DevFest)**. It models a transparent agricultural marketplace tailored to practical Pakistani farming and grain-trading workflows across **Lahore, Multan, Faisalabad, Bahawalpur, Sahiwal, and Rawalpindi**.

Instead of relying on scattered phone calls and opaque commission layers, KisanLink gives growers and commercial buyers a single workspace to list harvest lots in **PKR**, compare direct offers, estimate net farm-gate returns after haulage and mandi costs, and draft clear crop descriptions using a responsible bilingual **English / Urdu AI assistant** backed by Google Gemini.

> **Prototype Data Notice:** All farmer profiles, crop listings, offers, valuations, and sales history shipped in the app are clearly labeled fictional sample data designed for demonstration. All edits, new listings, offers, favorites, and inquiries persist locally in your browser via `localStorage`.

---

## Problem Statement

Farmers across Pakistan regularly produce high-quality wheat, basmati rice, cotton, maize, sugarcane, fruits, and vegetables, yet face persistent friction when bringing their harvests to market:

- **Opaque middleman pricing:** Growers often lack visibility into direct buyer demand and competing offers before committing a lot.
- **Hidden logistics costs:** Comparing a Lahore offer against a local mandi rate is difficult without calculating actual truck freight, bag handling, and weighing expenses in PKR.
- **Unit & grading confusion:** Agricultural trade mixes metric units (`kg`, `tonnes`) with traditional weights (`40 kg Maund / Mann`) and commercial grades (`Export Grade`, `Grade A+`, `Grade A`, `Standard FAQ`).
- **Language & listing barriers:** Writing structured, buyer-ready crop descriptions in English can be slow for farm teams who prefer working in Urdu.
- **Fragmented buyer sourcing:** Flour mills, ginning factories, exporters, and wholesalers spend significant time calling district contacts just to confirm crop availability, harvest date, and city.

---

## Our Solution

KisanLink brings both sides of the trade into one cohesive interface styled around a calm, agricultural palette (`#102B22` Forest, `#176B45` Rich Emerald, `#C5F36A` Electric Lime, and `#F5F1E6` Cream):

- **Direct crop-to-offer workflow** linking sample farmer accounts directly with commercial buyers — no hidden intermediaries.
- **PKR-first financial clarity** with automatic per-kg and 40 kg Maund conversions alongside a visual transport & expense net calculator.
- **Live local persistence** so every crop added, offer submitted, status updated, favorite bookmarked, or inquiry sent immediately reflects across the Marketplace, Farmer Dashboard, and Buyer Portal.
- **Responsible bilingual AI support** in English and Urdu (with full RTL layout) that helps write listing descriptions, explain mandi terminology, and share post-harvest storage guidance — without inventing live mandi prices or making unverified disease diagnoses.

---

## Key Features

### Farmer Dashboard
- Switch between **6 regional demo farmer accounts** across Punjab and Potohar to inspect each grower's workspace.
- Live KPI cards showing **Active Crop Listings**, **Total Offers Received**, **Completed Sales (Demo)**, and **Estimated Sales & Stock Value (PKR)** — dynamically recalculated as listings change or offers are accepted.
- Interactive **Monthly Sales Trajectory** bar chart (Jul–Dec 2026 sample trend, with December incorporating newly accepted deals) and a **Stock Value Split by Category** breakdown.
- **Recent Buyer Activity** panel to **Accept** or **Decline** pending purchase offers, with immediate status updates in the Buyer Portal.
- Full inventory management table with inline **Edit**, two-step **Delete** confirmation, and one-click **Reset Demo Data**.

### Crop Marketplace
- Browse **8 initial sample harvest lots** across **7 categories** (`Wheat`, `Rice`, `Cotton`, `Maize`, `Sugarcane`, `Vegetables`, `Fruits`).
- Each card displays category & quality badges, city, harvest date, available quantity, asking rate per tonne/kg, approximate `PKR/kg` price, farmer link, and favorite toggle.
- Click any listing to open the **Crop Detail & Buyer Offer Modal** with full lot description, direct link to the farmer's profile, one-click pre-fill into the Transport Calculator, and an inline purchase offer form.

### Crop Listing and Management
- Publish new harvest lots or edit existing ones with full form validation (crop name & variety, category, city/district, quantity & unit in `kg` or `tonnes`, asking price in PKR, harvest date, quality grade, and description).
- **Auto-Draft Structured Description** button fills a clean, buyer-ready description template from the current form values.
- **Client-side photo upload** with automatic HTML5 Canvas resizing/compression (max width `900px`, JPEG quality `0.78`), or default category stock photos with graceful inline SVG fallbacks if external images fail to load.
- **Live Marketplace Card Preview** and real-time estimated lot gross value while typing.

### Buyer Portal and Offer Management
- Three organized tabs: **Submitted Offers**, **Browse Lots**, and **Saved Crops**.
- Summary counters tracking **Pending**, **Accepted**, and **Rejected** offers in real time.
- Filter submitted offers by status, inspect linked crop lots and farmer profiles, or **Withdraw** pending offers.
- Quick lot search and city/category filtering directly inside the portal.

### Bilingual AI Agriculture Assistant (English / Urdu)
- Seamless toggle between **English** and **اردو (Urdu)** with automatic **RTL (`dir="rtl"`)** text layout and **Noto Sans Arabic** typography.
- Quick guidance prompts in both languages for drafting crop descriptions, understanding mandi terminology (`Maund`, `F.A.Q.`, grading), organizing listing checklists, and learning general post-harvest storage practices.
- Prominent **Responsible AI Guardrails** banner stating that the assistant does not invent live mandi prices, guarantee crop disease diagnoses, or state unverified agricultural advice as fact.
- Powered by a server-side **Google Gemini** route with transparent status badges (`Gemini Live` vs. `Sample Fallback (API Unavailable)`) and bilingual offline fallback responses if the API is unavailable.

### Price and Transport Cost Calculator
- Pre-fill directly from any marketplace crop lot (including directly from the Crop Detail Modal) or enter custom figures.
- Supports both `kg` and `tonnes`, automatically displaying total weight in **kg and 40 kg Maunds**.
- One-click regional route presets (`Multan → Lahore`, `Sahiwal → Faisalabad`, `Bahawalpur → Multan`, `Local Mandi Delivery`).
- Calculates **Gross Crop Value**, **Transport & Other Expenses**, **Estimated Net Amount**, **Net Margin %**, **Effective Net Rate (PKR/kg)**, and **Effective Net per 40 kg Maund**, displayed with a stacked progress bar and SVG donut chart.

### Farmer Profiles
- Dedicated modal profiles showing farm size, experience, irrigation setup, bio, active crop listings (clickable to open the lot), and sample completed sales history.
- Built-in **Direct Inquiry** form that persists messages per farmer inside `localStorage` (`kisanlink_v1_inquiries`) and displays recent sent inquiries.

### Search, Filters, and Favorites
- Real-time search across crop names, varieties, categories, cities, and farmer names.
- Filter by **6 Pakistani cities**, **7 crop categories**, or **Saved favorites only**.
- Sort by **Newest Harvest**, **Price: Low to High (PKR/kg)**, or **Price: High to Low (PKR/kg)** — normalizing `tonnes` and `kg` prices automatically for accurate comparison.
- Persistent **Saved** shortlist accessible from the top navigation bar, Marketplace, Crop Detail Modal, and Buyer Portal.

---

## Technology Stack

Only technologies actively used in this repository are listed below:

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Frontend UI** | React 19 (`react`, `react-dom`) | Component-based single-page application |
| **Language** | TypeScript | Strict typing across frontend modules and Express server |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | Utility-first styling with custom `@theme` tokens, animations, and scrollbars |
| **Typography** | Google Fonts (`Inter`, `Manrope`, `Noto Sans Arabic`) | Clean Latin UI/display fonts and Urdu script support |
| **Icons & Charts** | Custom inline SVG (`Icon.tsx`, dashboard bars, donut SVG, fallback media) | Zero-dependency vector icons, data visualizations, and fallback artwork |
| **Build & Dev Tooling** | Vite 8 (`@vitejs/plugin-react`), `tsx` | Fast bundling, middleware dev server, and TypeScript server execution |
| **Backend Server** | Express 4, `dotenv` | Serves Vite middleware / production `dist/` and `/api/ai-assistant` proxy |
| **AI Integration** | Google Gen AI SDK (`@google/genai`) | Server-side Gemini Interactions API (`gemini-helium`) |
| **Persistence** | Browser `localStorage` | Persists crops, offers, favorites, inquiries, and active demo farmer |

> **Persisted `localStorage` Keys:** `kisanlink_v1_crops`, `kisanlink_v1_offers`, `kisanlink_v1_favs`, `kisanlink_v1_inquiries`, and `kisanlink_v1_active_farmer`.

---

## How It Works

### Farmer Workflow

```text
Select Demo Farmer Account
        │
        ▼
Publish Crop Lot (List Crop) ──► Optionally Auto-Draft Description / Use AI Assistant
        │
        ▼
Lot Appears Live in Marketplace ◄── Edit or Delete Anytime in Farmer Dashboard
        │
        ▼
Receive Buyer Purchase Offers ──► Evaluate Net Return in Transport Calculator
        │
        ▼
Accept or Decline Offer ──► Dashboard KPIs, Chart & Buyer Portal Update Immediately
```

### Buyer Workflow

```text
Open Marketplace or Buyer Portal
        │
        ▼
Search, Filter by City / Category, Sort by PKR/kg, Save Favorites
        │
        ▼
Inspect Lot Details & Farmer Profile ──► Send Direct Inquiry (Optional)
        │
        ▼
Check Haulage Impact via Transport Calculator
        │
        ▼
Submit Purchase Offer in PKR ──► Track Pending / Accepted / Rejected Status (or Withdraw)
```

---

## AI Integration

KisanLink integrates **Google Gemini** using the official `@google/genai` SDK via the **Interactions API** (`ai.interactions.create`).

- **Server-Side API Handling:** All Gemini requests go through the Express endpoint `POST /api/ai-assistant` in `server.ts`. The browser never imports `@google/genai` and never receives or stores an API key.
- **Model & Configuration:** Calls `gemini-helium` with `generation_config: { thinking_level: 'low' }` for responsive bilingual chat, `store: false` so user prompts are not retained server-side, and a strict `system_instruction` enforcing responsible agricultural guardrails.
- **Input Validation:** Validates that `prompt` is a non-empty string up to `2000` characters and restricts `lang` to `'en'` or `'ur'`.
- **Transparent Offline Fallback:** If `GEMINI_API_KEY` is missing or the upstream request fails, the server returns an HTTP error JSON (`503` or `502`). The frontend notifies the user with a toast alert and serves a structured, clearly labeled **`Sample Fallback (API Unavailable)`** response in either English or Urdu so the assistant stays usable during demos without pretending fallback text came from the live model.
- **Built-in Guardrails:** The assistant is instructed never to invent live mandi prices, guarantee crop disease diagnoses, or present unverified advice as fact — directing users to local market committees and certified Agriculture Extension officers instead.

---

## Screenshots

No screenshot image files are currently committed to this repository, so broken image references have been replaced with clean placeholders below.

| View | Planned File Path | Status | What to Capture |
| --- | --- | --- | --- |
| **Landing Page & Platform Snapshot** | `docs/screenshots/landing-page.png` | _Placeholder — add screenshot_ | Hero section, navigation bar, CTAs, and animated platform counters |
| **Crop Marketplace & Filters** | `docs/screenshots/marketplace.png` | _Placeholder — add screenshot_ | Search bar, city/category filters, sort dropdown, and crop cards |
| **Farmer Operations Dashboard** | `docs/screenshots/farmer-dashboard.png` | _Placeholder — add screenshot_ | KPI cards, monthly sales chart, offer activity panel, and inventory table |
| **List Your Crop & Live Preview** | `docs/screenshots/list-crop.png` | _Placeholder — add screenshot_ | Crop publishing form beside the live marketplace card preview |
| **Buyer Portal & Offer Tracking** | `docs/screenshots/buyer-portal.png` | _Placeholder — add screenshot_ | Submitted offers with status badges, tabs, and offer actions |
| **Price & Transport Calculator** | `docs/screenshots/calculator.png` | _Placeholder — add screenshot_ | Route presets, Maund/kg conversion, net margin, and SVG donut breakdown |
| **AI Assistant (English)** | `docs/screenshots/ai-assistant-en.png` | _Placeholder — add screenshot_ | Responsible AI guardrails banner, quick prompts, and live reply |
| **AI Assistant (اردو RTL)** | `docs/screenshots/ai-assistant-ur.png` | _Placeholder — add screenshot_ | Right-to-left Urdu prompt layout and response typography |

### How to Add Real Screenshots

1. Run the app locally with `npm run dev` (or open the live preview) and capture clean screenshots of each view.
2. Save the PNG files inside a `docs/screenshots/` folder at the root of the repository using the filenames listed above.
3. Replace the table rows with GitHub-relative Markdown image links, for example:
   ```markdown
   ![Landing Page](docs/screenshots/landing-page.png)
   ![Crop Marketplace](docs/screenshots/marketplace.png)
   ```
4. Commit and push the `docs/screenshots/` folder along with the updated `README.md`.

---

## Installation and Setup

### Prerequisites

- **Node.js** `v22+` recommended (`node server.ts` uses native TypeScript execution for production `npm start`)
- **npm**
- A **Google Gemini API key** (optional for local offline fallback testing, required for live AI replies)

### Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/huzaifa-devpk/KisanLink.git
   cd KisanLink
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env` and add your Gemini API key:
   ```bash
   cp .env.example .env
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Runs `tsx server.ts` with Express + Vite middleware on port `3000` |
| `npm run build` | Builds the production frontend bundle into `dist/` via Vite |
| `npm start` | Runs `node server.ts` serving `dist/` and `/api/ai-assistant` |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run preview` | Previews the built Vite bundle locally (frontend only) |
| `npm run clean` | Removes `dist` and `server.js` |

---

## Environment Variables

Define these variables in a local `.env` file (never commit real secrets) or in **Settings > Secrets** when running in Google AI Studio:

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | For live AI replies | Server-side Google Gemini API key read by `server.ts` in `/api/ai-assistant`. Never exposed to the browser. If unset, the endpoint returns `503` and the UI falls back to labeled sample guidance. |
| `APP_URL` | Optional / Runtime | Hosted URL where the application runs (used for runtime deployment environments). |
| `PORT` | Optional | Server port override (defaults to `3000`). |
| `NODE_ENV` | Optional | Set to `production` to serve the static `dist/` build instead of Vite dev middleware. |

---

## Project Structure

```text
KisanLink/
├── .env.example                        # Environment variable template (no real secrets)
├── .gitignore
├── index.html                          # HTML entry point, metadata & Google Fonts
├── LICENSE                             # MIT License (Copyright © 2026 Huzaifa Bin Tariq)
├── metadata.json                       # App metadata & server-side Gemini capability flag
├── package.json                        # Scripts and dependencies
├── server.ts                           # Express server, Vite middleware & /api/ai-assistant route
├── tsconfig.json                       # TypeScript configuration
├── vite.config.ts                      # Vite 8 + React + Tailwind v4 configuration
└── src/
    ├── App.tsx                         # Main app shell, navigation, state & localStorage sync
    ├── index.css                       # Tailwind v4 @theme tokens, fonts & base styles
    ├── main.tsx                        # React 19 root mount
    ├── types.ts                        # Shared TypeScript interfaces and union types
    ├── data/
    │   └── demoData.ts                 # Sample farmers, crops, offers, chart data & AI fallback
    ├── utils/
    │   └── helpers.ts                  # PKR formatting, unit math, localStorage & image compression
    └── components/
        ├── AiAssistantView.tsx         # Bilingual English/Urdu AI chat UI
        ├── BuyerPortalView.tsx         # Offer tracking, lot browsing & saved crops
        ├── CropDetailModal.tsx         # Crop detail view & purchase offer submission
        ├── FarmerDashboardView.tsx     # KPIs, monthly sales chart, offer actions & inventory table
        ├── FarmerProfileModal.tsx      # Farmer profile, sales history & direct inquiry log
        ├── Icon.tsx                    # Custom crisp SVG icon system
        ├── LandingPage.tsx             # Hero section, platform snapshot, workflow & highlights
        ├── ListCropView.tsx            # Create/edit crop form, photo upload & live preview
        ├── MarketplaceView.tsx         # Searchable, filterable & sortable crop marketplace
        ├── PriceTransportCalculatorView.tsx  # Gross/freight/net PKR calculator & SVG charts
        └── SharedUI.tsx                # SmartImage, AnimatedStat, ToastBanner, StatusBadge & CropCard
```

---

## Future Improvements

- **Persistent Backend Database & Authentication:** Replace browser `localStorage` demo persistence with real farmer/buyer accounts, verified CNIC/business onboarding, and cloud database storage.
- **Real-Time Offers & Notifications:** Push notifications or SMS/WhatsApp alerts when buyers submit offers or farmers accept/decline bids.
- **Verified Mandi Reference Rates:** Integrate official provincial market committee feeds (e.g., AMIS Punjab) so users can compare offers against published reference ranges.
- **In-App Logistics & Cold-Chain Booking:** Partner with regional freight providers to generate real dispatch quotes and digital bilty tracking.
- **Expanded Language Support:** Add regional languages alongside English and Urdu, plus voice-assisted crop listing creation for lower-literacy workflows.
- **Automated Quality Documentation:** Support lab moisture certificates, grading photos, and lot batch verification tags.

---

## Buildathon Information

- **Event:** GDG Cloud Islamabad Buildathon (DevFest)
- **Project:** KisanLink — Pakistan's Smart Agriculture Marketplace
- **Repository:** [github.com/huzaifa-devpk/KisanLink](https://github.com/huzaifa-devpk/KisanLink)
- **Scope:** Working full-stack web prototype with end-to-end farmer/buyer workflows, PKR financial tools, and responsible bilingual Gemini integration.

---

## Acknowledgements

- **GDG Cloud Islamabad** and the **DevFest** organizer & mentor community for hosting the buildathon.
- **Google Gemini (`@google/genai`)** for powering the responsible bilingual English/Urdu agriculture assistant.
- **Google Fonts** (`Inter`, `Manrope`, and `Noto Sans Arabic`) for clean Latin and Urdu typography.
- **Unsplash** for sample agricultural photography used in the demonstration listings (with built-in SVG fallback rendering).

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for the full text.

Copyright © 2026 **Huzaifa Bin Tariq**.

