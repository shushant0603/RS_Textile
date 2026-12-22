Build a modern, mobile-first B2B Progressive Web App (PWA) for an Indian Wholesale Cloth / Textile Business ("Shree Vastra Textiles" - placeholder name) using React + Vite + Tailwind CSS on the frontend and a lightweight Node.js + Express backend (currently powered by structured JSON dummy data so it can be easily swapped with a real database later).

### 1. Visual Theme & UI/UX Direction
- **Aesthetic:** Clean, trustworthy, modern B2B textile catalog feel — fast to scan, photo-focused, and built for shopkeepers/retailers placing bulk orders quickly.
- **Color Palette:**
  - Background: Soft Off-White / Ivory (`#F8F7F4`)
  - Card Surface: Pure White (`#FFFFFF`) with subtle borders (`#E8E4DC`)
  - Primary Accent: Royal Indigo / Deep Navy (`#1E3A5F`) with Warm Gold/Brass highlights (`#C28E36`)
  - WhatsApp / Order CTA: WhatsApp Green (`#25D366` / `#16A34A`)
  - Text: Dark Slate (`#1A1D20`) for headings, Muted Grey (`#64748B`) for specs/subtitles.
- **Typography:** Clean sans-serif (e.g., Inter or Plus Jakarta Sans) with crisp hierarchy for wholesale rates (₹/meter or ₹/piece), MOQ, and fabric specs.
- **Navigation:** Fixed bottom navigation bar on mobile (4 tabs: `Home`, `Catalog`, `Inquiry Bag`, `Orders`) and responsive layout centered cleanly on desktop.

---

### 2. Screens & Core Features (B2B Retailer/Buyer Side)

#### Screen 1: Home (Discovery & New Arrivals)
- **Header:** Brand logo + name ("Shree Vastra Textiles"), wholesale hub label (e.g., "Surat / Kolkata, India"), and a notification bell icon for new stock alerts.
- **Greeting & Search:** "Namaste, Partner" + Search bar ("Search cotton, silk, rayon, kurtis, sarees, SKU...").
- **Shop by Category (Icon/Image Row):** Selectable circular/rounded cards — `Cotton`, `Silk`, `Rayon`, `Linen`, `Sarees`, `Suit Sets`, `Shirtings`.
- **New Stock Highlights (Stories-style horizontal scroll):** Circular thumbnail cards for `Fresh Arrivals`, `Festive Stock`, `Clearance Lots`, `Trending Prints`, `Heavy Work`. Clicking opens a quick preview modal with product photos and fabric details.
- **Featured Wholesale Catalogs / Sets (Cards):** 2–3 curated lot cards (e.g., *Pure Cotton Kurti Set (8 pcs)*, *Festive Banarasi Silk Lot*) showing cover photo, MOQ badge (e.g., `MOQ: 1 Set / 8 pcs`), wholesale rate (e.g., `₹420/pc`), and stock status (`In Stock` / `Low Stock`).

#### Screen 2: Visual Catalog (Smart Bulk Browsing)
- **Header & Search:** Back button, "Wholesale Catalog" title, live search by name or design/SKU code.
- **Quick Filter Chips:** `In Stock`, `Low MOQ`, `New Arrival`, plus a Fabric/Price filter drawer.
- **Category Tabs (Scrollable Pills):** `All`, `Fabrics (Per Meter)`, `Kurtis`, `Sarees`, `Dress Material`, `Menswear`.
- **Product Grid (2-column mobile grid):**
  - Clean product photo with zoom-on-tap preview.
  - Badge showing `MOQ` (e.g., `Min 20m` or `Set of 6`).
  - Product name + Design/SKU code (e.g., `#SV-204`).
  - Fabric spec line (e.g., `100% Cotton • 140 GSM • 60" Width` or `4 Colors Available`).
  - Color swatch dots showing available color variants.
  - Wholesale price (e.g., `₹115/m` or `₹450/pc` + small `+ GST` label).
  - Toggle button: `+ Add Set` changes to quantity selector (`-  1  +` sets/lots) once added.
- **Sticky Bottom Bar:** Appears whenever ≥ 1 item is added, showing `X Designs Selected • View Inquiry Bag →`.

#### Screen 3: Product Detail Modal / View (On Card Click)
- Swipeable photo gallery (fabric close-up, drape view, color chart).
- **Color & Size/Cut Selector:** Pick specific color variants or full assorted set.
- **Tiered Wholesale Pricing Table:**
  - e.g., `1–4 Sets: ₹450/pc` | `5–9 Sets: ₹420/pc` | `10+ Sets: ₹395/pc`
- **Specs Block:** Fabric, GSM/Weight, Width/Length, Care, Dispatch Time (e.g., "Dispatches in 24–48 hrs").
- Add to Inquiry Bag button.

#### Screen 4: Inquiry Bag & Estimate ("Order Summary")
- **Buyer Details Card:** Shop/Business Name, Contact Person, City/Pincode, Transport preference (e.g., "Any local transport / Courier"), and optional GSTIN field.
- **Selected Items List:** Shows thumbnails, SKU codes, selected sets/meters quantity stepper, applied bulk slab rate, and subtotal per item.
- **Dynamic Estimate Card:**
  - `Approx. Goods Value` (formatted in Indian numbering system, e.g., `₹48,500`).
  - `Est. GST` (e.g., 5% indicative calculation based on textile category).
  - `Total Estimated Amount`.
  - Disclaimer: *"Final invoice & freight charges confirmed after stock check."*
- **Primary Action Button (WhatsApp Order):**
  - Prominent green button: **"Send Order on WhatsApp"**.
  - Dynamically builds a clean, formatted B2B message containing: Shop Name, City, GSTIN (if entered), SKU codes, item names, quantities (sets/meters), and approximate total value.
  - Opens `https://wa.me/91XXXXXXXXXX?text=<encodeURIComponent(message)>`.
  - Saves a copy of the inquiry to `localStorage` so it appears inside the `Orders` tab.

#### Screen 5: Orders / Saved Inquiries
- Lists all past WhatsApp order inquiries from `localStorage` with date, item count, estimated total, and a **1-click "Reorder / Resend on WhatsApp"** button.

---

### 3. Dummy Data & Node.js Backend Structure
- Create a clean `backend/` folder with Express (`server.js`):
  - `GET /api/catalog` → returns wholesale products (`id`, `sku`, `name`, `category`, `fabric`, `gsm`, `width`, `moq`, `unit`, `basePrice`, `slabPricing`, `colors`, `images`, `inStock`, `gstPercent`) from `data/catalog.json`.
  - `GET /api/highlights` → returns new stock/collection stories from `data/highlights.json`.
  - `GET /api/categories` → returns category cards from `data/categories.json`.
  - `POST /api/inquiries` → optional endpoint to log B2B inquiry requests (in-memory or JSON file for now).
- Frontend fetches from these APIs with a graceful fallback to local dummy JSON data if the backend isn't running during preview.

---

### 4. Native PWA Setup (No heavy third-party PWA plugins)
Implement a lightweight, native PWA setup in Vite + React so retailers can install the catalog on their phones:
1. **`public/manifest.json`:**
   - `name`: "Shree Vastra Textiles"
   - `short_name`: "Vastra B2B"
   - `start_url`: "/"
   - `display`: "standalone"
   - `background_color`: "#F8F7F4"
   - `theme_color`: "#1E3A5F"
   - Standard `192x192` and `512x512` PNG icon placeholders in `public/icons/`.
2. **`public/sw.js` (Service Worker):**
   - Cache core app shell (`index.html`, CSS/JS assets, manifest) on `install`.
   - Network-first strategy for API calls (so stock/prices stay fresh) and cache-first fallback for static assets/images (so the catalog works fast even on slow shop networks).
   - Clean up old caches on `activate`.
3. **Registration in `src/main.jsx`:**
   - Register `/sw.js` inside `window.addEventListener('load', ...)` only when `'serviceWorker' in navigator`.
4. **`index.html`:**
   - Link `<link rel="manifest" href="/manifest.json" />`, set `<meta name="theme-color" content="#1E3A5F" />`, and add Apple mobile web app meta tags (`apple-mobile-web-app-capable`, `apple-touch-icon`).
5. **Custom Install Prompt Banner:**
   - Capture the `beforeinstallprompt` event in React and show a subtle, dismissible "Install Catalog App" banner on the Home screen when installable.

---

### 5. Deliverables & Code Quality
- Clean, modular React components (`Navbar`, `CategoryRow`, `HighlightsModal`, `ProductCard`, `ProductDetailModal`, `SlabPricingTable`, `InquiryBag`, `WhatsAppOrderButton`).
- Use Lucide React icons for crisp UI icons.
- Smooth transitions, zero console errors, proper image aspect ratios (`object-cover`), and full mobile touch responsiveness.