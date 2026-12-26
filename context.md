# Lahori Texas Halal Food — Project Context

> Complete handoff document for the redesign of **Lahori Texas Halal Food** (`https://lahoridesihalalfood.com/`). Last updated: **2026-12-26**.

---

## 1. Quick Links & Deployment Status

| Resource | Value |
|---|---|
| **Live Production URL** | https://lahori-texas-halal-food.vercel.app |
| **Sitemap** | https://lahori-texas-halal-food.vercel.app/sitemap.xml |
| **Public GitHub Repo** | https://github.com/Malikhanab1/lahori-texas-halal-food |
| **Default Branch** | `main` (auto-deploys to Vercel on push) |
| **Latest Pushed Commit** | `16b7d64` — *Optimize images to WebP (-82%), add SEO/OG/JSON-LD, code-split routes, clean legacy files* |
| **Vercel Team / Project** | `hanabs-projects` / `lahori-texas-halal-food` (`prj_KrLpaT0sKUAUrWgAS9VWwnMx2c4p`) |
| **Original Legacy Site** | https://lahoridesihalalfood.com/ (WordPress + WooCommerce + Astra + Elementor Pro) |
| **Local Workspace** | `/home/hanab/Projects/lahori` |

---

## 2. Tech Stack & Commands

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** `react-router-dom` with `BrowserRouter` + `vercel.json` SPA rewrites
- **Animation:** `framer-motion` (curtain reveal, scroll-linked parallax, `useScroll`/`useSpring`, `layoutId` shared-element tabs, `AnimatePresence` route/card transitions)
- **Icons:** `lucide-react`
- **State Persistence:** `localStorage` Order Bag (`lahori_texas_order_bag_v1`)

### Dev Commands
```bash
npm install        # install dependencies
npm run dev        # start local Vite dev server
npm run build      # type-check (tsc -b) + production bundle into dist/
npm run preview    # serve dist/ locally
```

### Latest Build Output (`16b7d64`)
- `dist/index.html` — `4.37 kB` (`1.58 kB` gzip)
- `dist/assets/index-l_q7gTlo.css` — `59.69 kB` (`10.40 kB` gzip)
- `dist/assets/index-D61ZlINS.js` — `473.14 kB` (`146.92 kB` gzip) — zero chunk-size warnings
- Lazy route chunks: `AboutPage` (`7.69 kB`), `ContactPage` (`8.36 kB`), `CateringPage` (`10.71 kB`), `MenuPage` (`13.42 kB`), `BuffetPage` (`13.82 kB`), `PageHeader` (`2.14 kB`)

---

## 3. Brand Identity & Design System

### Palette — Shalimar Night Emerald, Burnished Saffron & Badshahi Ruby
Defined in `src/index.css` via Tailwind `@theme`:
- **Deep Ground (`emerald-night`):** `#07130E`
- **Elevated Surface (`emerald-pine` / `emerald-surface`):** `#0C1D16` / `#11261D`
- **Light Editorial Contrast Band (`alabaster` / `alabaster-card`):** `#F3ECE0` / `#FAF6EF` (used for the 2-column printed menu sheet)
- **Primary Accent (`saffron` / `saffron-light`):** `#D4A24C` / `#E7C073`
- **Brand Accent (`ruby` / `ruby-bright`):** `#9C2F2B` / `#B83B36`
- **Text:** Ivory `#F2ECE1`, Sage muted `#9AA8A0`, Charcoal ink `#161B18` (on alabaster)

### Typography
Loaded from Google Fonts in `index.html`:
- **Display Serif:** `Cormorant Garamond` (weights 400–700, italic 400–600)
- **UI / Body Sans:** `Plus Jakarta Sans` (weights 300–700)
- **No Urdu text or Nastaliq font** (removed cleanly in commit `db784d2` per user request)

### Official Logo
- **File:** `/images/lahori-emblem.png` (`512×512` PNG downloaded directly from `lahoridesihalalfood.com/wp-content/uploads/2025/06/cropped-logo-512-512-1.png`)
- **Used in:** Browser favicon & Apple touch icon (`index.html`), glass navbar (`BrandCrest.tsx`), Weekend Buffet card header (`BuffetSection.tsx`), Order Bag drawer (`CartDrawer.tsx`), map fallback (`ContactPage.tsx`), and Footer (`Footer.tsx`).
- **Rule:** Keep logo usage restrained (never duplicated inside the hero eyebrow right under the navbar).

### Motion & Visual Signature
- Non-blocking `0.9s` opening emerald silk curtain reveal (`Hero.tsx`)
- Scroll-linked saffron progress hairline along the bottom edge of the fixed glass navbar (`Navbar.tsx`)
- Full-bleed parallax hero with Ken Burns motion, hearth glow, steam wisps, saffron spice dust, staggered masked headline reveal, and **`Ambiance` pause/play toggle**
- `AnimatePresence` 3-card **Featured Selections** spotlight carousel (`SignatureShowcase.tsx`)
- Crossfading full-bleed **The Lahori Texas Experience** tabs with `layoutId` pill (`ExperienceShowcase.tsx`)
- Sliding `layoutId` active underline on Navbar links, Menu category tabs, and Weekly Menu day selector
- Smooth `PageTransition` fade/glide between all 6 routes

---

## 4. Routes & Folder Structure

### Routes (`src/App.tsx` + `vercel.json` SPA rewrites)
| Route | Page Component | Purpose |
|---|---|---|
| `/` | `src/pages/HomePage.tsx` | Curated landing page: Hero, ticker, manifesto, Featured carousel, Experience showcase, 3 dedicated portal cards (`Menu`, `Buffet & Deals`, `Catering`), verified Google review teaser |
| `/menu` | `src/pages/MenuPage.tsx` | Full catalog: hero with `Print Menu` & `Call to Order`, 6 clickable visual category cards, sticky frosted search & wrapped tabs for all 11 categories, signature dish spotlights (`Beef Nihari`, `Chicken Biryani`), 2-column alabaster editorial rows with thumbnails, floating bottom `VIEW ORDER BAG` pill |
| `/buffet` | `src/pages/BuffetPage.tsx` | Weekend Buffet (`$16.99`), interactive `MON`–`SUN` Weekly Food Menu (`$11.99`) with crossfading dish photos, One Box Iftaar Deal (`$12.99` / `$9.99`) with photo, and full 7-day photo grid (Sunday full-width banner) |
| `/catering` | `src/pages/CateringPage.tsx` | Hero, 3-step booking flow, interactive event occasion selector (Weddings, Nikah, Birthdays, Corporate, Aftari), 3 direct catering phone lines, WhatsApp quote builder |
| `/about` | `src/pages/AboutPage.tsx` | Heritage story, animated count-up metrics (`63`, `11`, `100%`, `6 Days`), 6 ingredient craft pillars, kitchen photo gallery, verified Google review card |
| `/contact` | `src/pages/ContactPage.tsx` | Quick call/email/address cards, live Columbus hours table (today highlighted), WhatsApp message form, isolated map card with `Get Directions` strip below iframe |

### File Tree
```text
vercel.json
index.html
public/
  favicon.svg
  robots.txt
  sitemap.xml
  images/                    # 2.2 MB total (15 .webp + lahori-emblem.png)
    lahori-emblem.png        # official 512x512 logo
    appetizers-chaat.webp
    bbq-platter.webp
    beef-nihari.webp
    beef-qorma.webp
    chai-desserts.webp
    chicken-biryani.webp
    chicken-qorma.webp
    hero-banquet.webp
    iftaar-box.webp
    karahi.webp
    lahori-chanay.webp
    lahori-paye.webp
    over-rice-crispy.webp
    palak-chicken.webp
    weekend-buffet.webp
src/
  App.tsx
  index.css
  main.tsx
  data/
    menu.ts                  # CartMap type, 11 categories, 63 verbatim menu items, SIGNATURE_DISHES
    restaurant.ts            # Contact, HOURS, open/closed helper, buffet/weekly/iftaar data, review
  components/
    BrandCrest.tsx           # BrandLogoMark, BrandCrest, SaffronRule
    BuffetSection.tsx        # Weekend Buffet + interactive Weekly Menu + One Box Iftaar Deal
    CartDrawer.tsx           # Slide-out Order Bag with Columbus 7.5% tax + WhatsApp order builder
    CateringSection.tsx      # Occasion selector, catering lines, WhatsApp quote form (.select-clean)
    ExperienceShowcase.tsx   # Crossfading 3-chapter showcase with layoutId tabs
    Footer.tsx               # Site directory, hours, WhatsApp/Facebook links, official logo
    Hero.tsx                 # Full-bleed parallax hero with curtain reveal & ambiance toggle
    IntroAndPillars.tsx      # Marquee ticker + editorial manifesto
    Navbar.tsx               # Frosted glass header, scroll progress hairline, layoutId underline, mobile drawer
    PageHeader.tsx           # Shared cinematic sub-page hero with breadcrumbs
    SignatureShowcase.tsx    # Animated 3-card Featured Selections carousel
  pages/
    AboutPage.tsx
    BuffetPage.tsx
    CateringPage.tsx
    ContactPage.tsx
    HomePage.tsx
    MenuPage.tsx
```

---

## 5. Verified Restaurant Data (Keep Accurate)

- **Name:** Lahori Texas Halal Food (`Restaurant & Catering Services`)
- **Address:** `2432 Sullivant Ave, Columbus, OH 43204, United States`
- **Google Maps:** https://maps.app.goo.gl/U4oAUpenDZqbUJiXA
- **Phones:**
  - Primary & Booking: `+1 (614) 670-7868`
  - Catering Line: `(614) 701-7191`
  - Events Desk: `(614) 462-0400`
- **Email:** `lahorihalal@gmail.com`
- **Opening Hours (`America/New_York`):**
  - Monday: **Closed**
  - Tuesday – Friday: **11:00 AM – 10:00 PM**
  - Saturday – Sunday: **11:00 AM – 11:00 PM**
- **Links:**
  - WhatsApp Booking: `https://wa.me/16146707868?text=...`
  - WhatsApp Community: `https://chat.whatsapp.com/FqilnHFPwWgK7QbOAu3zgW?mode=r_t`
  - Facebook: `https://www.facebook.com/lahoritexashalalfood`
- **Verified Google Review (only real review included — never fabricate fake reviews):**
  - **Abdullah Siddiqi** (5/5, Google Review): praising golden crispy fried chicken, generous portions, hot & fresh food, fries/coleslaw, value, and friendly staff.
- **Estimated Pickup Sales Tax (Order Bag):** `7.5%` (Columbus, OH / Franklin County)

---

## 6. Verbatim Menu & Buffet Data Invariants

**Critical rule from user:** *Keep their menu, categories, prices, and buffet flyer copy as-is — do not rename, invent descriptions, or add unverified badges.*

### Exact 11 Categories (`src/data/menu.ts` — 63 unique items / 69 category listings)
1. **Appetizer** (7): Fish Pakora (6pcs) `$7.99`, Gol Guppy Plate `$8.99`, Papri Chaat `$8.99`, Samosa Chaat `$7.99`, Shami Kabab (2pcs) `$9.99`, Vegetable Pakora (6pcs) `$6.99`, Vegetable Samosa (2pcs) `$4.99`
2. **BBQ** (6): Beef Kabab [2Pcs] `$7.99`, Chicken Boti [6Pcs] `$10.99`, Chicken Kabab [2Pcs] `$6.99`, Chicken Tandoori Chest Piece `$9.99`, Chicken Tandoori Leg Piece `$9.99`, Malai Boti [6Pcs] `$11.99`
3. **Cultural Dishes** (10): Aalu Palak `$12.99`, CHICKEN KABAB MASALA `$14.99`, Chicken Palak `$14.99`, CHICKEN TIKKA MASALA `$16.99`, Daal Chana `$11.99`, Daal Mash `$11.99` *(Out of stock)*, Lahori Chanay `$13.99`, Lahori Murgh Channay `$15.99`, Mutton Palak `$17.99`, SPECIAL KARI PAKORA `$14.99`
4. **Desi Dishes** (5): Butter Chicken – 1 lb `$14.99`, Chicken Haleem – 1 lb `$14.99`, Chicken Qorma – 1 lb `$15.99`, Mutton Qorma – 1 lb `$17.99`, Special Lahori Chai `$4.99` *(cross-listed)*
5. **Karahi** (3): Beef Karahi – 1 lb `$17.99`, Chicken Karahi – 1 lb `$15.99`, Goat (Mutton) Karahi – 1 lb `$19.99`
6. **Lahori Khabay** (3): Beef Nihari `$21.99` (`"Beef Stew made with special spices."`), Beef Paye `$16.99`, Goat Paye `$19.99`
7. **Naan Menu** (7): Aalu Wala Naan `$7.99`, Beef Qeema Naan `$9.99`, Butter Naan `$2.49`, Chicken Qeema Naan `$9.99`, Garlic Naan `$3.49`, Plain Naan `$2.49`, Sesame Naan `$2.99`
8. **Roti and Paratha** (2): Plain Roti `$2.99`, Tandoori Paratha Lachewala `$3.99`
9. **Rice & Biryani** (6): Chicken Biryani `$14.99` (`"Chicken prepared with Special Spices then steamed in Rice."`), Chicken Over Rice `$9.99` *(cross-listed)*, Goat (Mutton) Biryani `$17.99`, Lamb Over Rice `$9.99` *(cross-listed)*, Plain Rice `$4.49`, Vegetable Biryani `$11.99`
10. **Fast Food Menu** (8): Chicken hot Wings `$8.99`, Chicken Over Rice `$9.99`, Chicken Sandwich `$9.49`, Fries and Drink (Add-on) with Sandwich `$7.99`, Lamb Over Rice `$9.99`, Pepsi `$0.99`, Sprite `$0.99`, Water `$0.99`
11. **Drinks and Desserts** (12): Falooda `$9.99`, Gulab Jaman – 2 pcs `$4.99`, Kheer `$4.99`, Kulfi `$3.99`, Lassi – Mango `$4.99`, Lassi – Salty `$4.99`, Lassi – Sweet `$3.99`, Pepsi `$0.99`, Ras Malai – 2pcs `$5.99`, Special Lahori Chai `$4.99`, Sprite `$0.99`, Water `$0.99`

### Verbatim `/catering-2/` Buffet & Deals Flyer (`src/data/restaurant.ts`)
- **Weekend Buffet** (`$16.99` per person, `From 11 AM to 3 PM · Every Saturday & Sunday`, `"Pakistani food cooked in desi ghee"`): `Lahori Payye`, `Lahori Channa`, `Beef Nihari`, `Halwa Puri`, `Chicken Haleem`, `Naan`
- **Employees Food Menu / Weekly Food Menu** (`$11.99` per meal, `"Our Food is not so spicy so everyone can have it"`, `"Every Meal is served with two Naans Chutney and Sauces"`):
  - Mon: `Chicken Qorma` (`/images/chicken-qorma.webp`)
  - Tue: `Chicken Biryani` (`/images/chicken-biryani.webp`)
  - Wed: `Qorma` (`/images/beef-qorma.webp`)
  - Thu: `Palak Chicken` (`/images/palak-chicken.webp`)
  - Fri: `Lahori Chanay` (`/images/lahori-chanay.webp`)
  - Sat: `Lahori Nihari` (`/images/beef-nihari.webp`)
  - Sun: `Lahori Paye` (`/images/lahori-paye.webp`)
- **One Box Iftaar Deal** (`$12.99` single serving / `$9.99` bulk order, `/images/iftaar-box.webp`): `Samosa`, `Pakora`, `One dish`, `Channa palaoo or mutter palaoo`, `Khajoor`, `Piece of Naan`

---

## 7. SEO & Media Optimization

- **WebP Optimization (`16b7d64`):** All 15 food photos converted via ImageMagick (`1600px` max hero/buffet, `1080px` max dish cards, quality `82`, metadata stripped) — reduced `public/images/` from **`12 MB` → `2.2 MB` (-82%)**.
- **SEO (`index.html`):** Canonical URL, Open Graph (`og:image` pointing to `hero-banquet.webp`), Twitter Card (`summary_large_image`), and `Restaurant` **JSON-LD** structured data (address, phone, email, cuisines, `hasMenu`, exact opening hours, social links).
- **Crawl Files:** `public/robots.txt` and `public/sitemap.xml` covering all 6 routes.

---

## 8. Key Decisions & User Preferences

1. **Do not clone Dera Khyber (`restaurant-demo-kappa-wine.vercel.app`).** Take animation/craft inspiration (curtain reveal, ambiance motion, smooth tabs, transitions), but keep Lahori Texas's own premium Shalimar emerald, saffron, ruby & alabaster palette.
2. **Keep it modern & premium** — avoid bright yellow/red 2000s flyer styling or duplicating the circular logo in the same viewport.
3. **Keep menu & buffet verbatim** — exact names, categories, prices, `Daal Mash` out of stock, and exact `/catering-2/` flyer items/wording.
4. **Separate dedicated pages** — do not cram everything onto `/`.
5. **Tempting exact dish photos** — every Weekly Menu dish and One Box Iftaar Deal item has its own visually verified photo.
6. **No Urdu text** — English only throughout the UI.
7. **Honest reviews only** — never invent fake customer testimonials.

---

## 9. Recommended Next Improvements

- **Online card checkout:** Add Stripe Checkout / Square / Clover (or third-party ordering links if the restaurant adds DoorDash/UberEats/Toast) — the only area where the old WooCommerce site had an edge (`WhatsApp` pickup is currently used).
- **More real Google reviews:** Copy 3–5 additional verified reviews from their Google Business Profile onto Home & `/about`.
- **Remaining `/menu` dish photos:** Generate cohesive WebP shots for the remaining ~43 menu items (BBQ items, Naans, Chaat, `Chicken Sandwich`, `Chicken hot Wings`, `Falooda`, `Gulab Jaman`, `Ras Malai`, `Lassi`, etc.).
- **Interactive map upgrade:** Optionally replace the Google Maps iframe on `/contact` with a styled Leaflet map (avoids rare Chromium webview iframe compositing glitches over the sticky header).
- **Custom domain & analytics:** Point `lahoridesihalalfood.com` to Vercel and enable Vercel Web Analytics when retiring WordPress.
