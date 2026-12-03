# Macrame Design Maroc — Made-to-Order Brand Website

A warm, editorial multi-page website built for **Macrame Design Maroc** (Sidi Maarouf, Casablanca, Morocco), an independent handmade macramé brand operating strictly **sur commande** (Made to Order).

## Official Brand & Business Details Configured

- **Brand:** Macrame Design Maroc
- **Location:** Sidi Maarouf, Casablanca, Morocco
- **WhatsApp:** `+212604920195` (`https://wa.me/212604920195`)
- **Email:** `macramedesignmaroc@gmail.com` (`mailto:macramedesignmaroc@gmail.com`)
- **Instagram:** `@macrame_loubna` (`https://www.instagram.com/macrame_loubna/`)
- **TikTok:** `@mac_lou` (`https://www.tiktok.com/@mac_lou?lang=en`)
- **Business Model:** 100% Made to Order (`Made to Order` / `Handcrafted on Request` / `Réalisé sur commande`) — no ready-made stock; production and delivery timelines are confirmed directly with each customer when ordering.

## Project Structure

```text
website/
├── index.html                  # Editorial Home, "Every Piece Begins With Your Order.", & "Follow Our Handmade Journey"
├── shop.html                   # Sur-commande collections & category filters
├── product.html                # Product detail page (?slug=...) with "Order This Creation" WhatsApp prefill
├── our-story.html              # Handmade philosophy & editable founder profile
├── custom-orders.html          # Custom order form (dimensions, colors, details, optional reference image)
├── contact.html                # Official Casablanca location, WhatsApp, Email, Instagram, TikTok & form
├── assets/
│   ├── images/
│   │   ├── brand/              # Optimized brand emblem & artisan seal
│   │   └── products/           # Web-optimized product photography
│   └── media/
│       └── atelier-process.mp4 # Studio texture reel
└── src/
    ├── config/brand.js         # Central brand, contact, social & founder config
    ├── data/categories.js      # Product categories
    ├── data/products.js        # Central example catalog (clearly marked sample items & MAD prices)
    ├── data/testimonials.js    # Client testimonials (marked sample placeholders)
    ├── lib/order.js            # WhatsApp order builder ("Order This Creation" prefill)
    ├── lib/dom.js              # Formatting & DOM helpers
    ├── lib/form-utils.js       # Form validation & feedback helpers
    ├── components/             # Shared header, footer, social icons & reusable product card
    ├── pages/                  # Page-specific ES module controllers
    └── styles/                 # Design tokens, base styles, and component layouts
```

## Running Locally

Serve over any local HTTP server (no Node.js build step required):

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Updating Products & Founder Bio

- **Products & Prices (`src/data/products.js`)**: Replace sample items and example MAD prices with your final catalog pieces; keep `availability` set to `'Made to Order'`, `'Handcrafted on Request'`, or `'Réalisé sur commande'`.
- **Founder Bio (`src/config/brand.js`)**: Update `founderPlaceholder` (`name`, `quote`, `bioParagraphs`) for the **Our Story** page.
- **Testimonials (`src/data/testimonials.js`)**: Replace sample client testimonials with verified client feedback.
