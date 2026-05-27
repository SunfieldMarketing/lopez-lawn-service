# 🌿 Lopez Lawn Service — Official Website

**Professional lawn care, sprinkler repair, sod installation & firewise landscaping in Fresno, CA.**

> 📞 (559) 776-2901 · 📍 Fresno, CA 93703 · Mon–Sat 7:30 AM – 4:00 PM

---

## ✨ Features

- **Lead Capture Optimized** — Two high-converting quote request forms (Hero + Contact sections)
- **Mobile-First Responsive** — Sticky Call/Text action bar on mobile when scrolling
- **SEO & AI/LLM Ready** — Includes `/llms.txt`, `/sitemap.xml`, and `/public/mirrors/` markdown mirrors
- **Interactive Service Area Map** — Open-source Leaflet.js map (no API keys needed) centered on Fresno, CA with city markers and coverage overlay
- **Rich Homepage Sections:**
  - Hero + Lead Form
  - Colored Social Proof bar (Yelp 5.0 ⭐, 20+ years exp, licensed & insured)
  - Services Grid (6 services with animated hover cards)
  - Why Choose Us (Rodrigo's family heritage story)
  - Service Area (map + city/zip code directory)
  - Testimonials (including Geoff W.'s Oakhurst Firewise review)
  - FAQ Accordion (animated, client-side)
  - Contact + Final CTA Form
  - Footer with SEO resource links

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org) | React Framework (App Router) |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first CSS |
| [Leaflet.js](https://leafletjs.com) + [React Leaflet](https://react-leaflet.js.org) | Interactive service area map |
| [Lucide React](https://lucide.dev) | Icon system |
| TypeScript | Type safety |

---

## 🚀 Getting Started (Local Dev)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## 📂 Project Structure

```
lopez-lawn-service/
├── public/
│   ├── llms.txt               # AI/LLM crawler discovery file
│   ├── sitemap.xml            # Search engine sitemap
│   └── mirrors/
│       ├── home.md            # Markdown mirror of home page
│       ├── services.md        # Markdown mirror of services
│       └── master-index.md    # Master site index
├── src/
│   ├── app/
│   │   ├── globals.css        # Global styles + Tailwind + Leaflet imports
│   │   ├── layout.tsx         # SEO metadata, fonts, layout root
│   │   └── page.tsx           # Main homepage (all sections)
│   └── components/
│       ├── Navbar.tsx         # Responsive sticky nav
│       ├── Footer.tsx         # Footer with SEO links
│       ├── LeadForm.tsx       # Reusable lead capture form
│       ├── MobileStickyContact.tsx  # Mobile Call/Text sticky bar
│       ├── ServiceAreaMap.tsx       # SSR-safe Leaflet wrapper
│       └── ServiceAreaMapInner.tsx  # Interactive map component
```

---

## ☁️ Deploy to Vercel

This project is **100% Vercel deployment ready** — no API keys or environment variables required.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SunfieldMarketing/lopez-lawn-service)

1. Click the button above or go to [vercel.com/new](https://vercel.com/new)
2. Import the `SunfieldMarketing/lopez-lawn-service` repository
3. Click **Deploy** — that's it!

---

## 📋 SEO & AI Optimization Files

| File | URL | Purpose |
|---|---|---|
| `llms.txt` | `/llms.txt` | Business description for AI/LLM crawlers |
| `sitemap.xml` | `/sitemap.xml` | Search engine crawler index |
| `home.md` | `/mirrors/home.md` | Clean markdown mirror of home page |
| `services.md` | `/mirrors/services.md` | Clean markdown mirror of services |
| `master-index.md` | `/mirrors/master-index.md` | Site directory index |

---

## 📞 Business Contact

- **Owner:** Rodrigo L.
- **Phone:** (559) 776-2901
- **Location:** Fresno, CA 93703
- **Hours:** Mon–Sat 7:30 AM – 4:00 PM · Sunday Closed
- **Yelp:** [Lopez Lawn Service ⭐ 5.0](https://www.yelp.com)

---

*Built & maintained by [Sunfield Marketing](https://sunfieldmarketing.com)*
