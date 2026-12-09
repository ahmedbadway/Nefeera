# Project: Nefeera

> Project brief for this client. Filled from the code and page content on 2026-12-09.
> Empty fields = not known yet. Do not guess them; ask Ahmed.
> Claude reads this after CLAUDE.md. Anything written here wins over CLAUDE.md for this project.

---

## 👤 Client
- **Name (Arabic / English):** نفيرة / Nefeera, by Yomna El Hadad (يمنى الحداد)
- **Field:** Wedding planning and design (full planning, design direction, day-of production)
- **City:** Cairo, works across Egypt (site copy: "Based in Cairo, working nationwide")
- **Years of experience:**
- **Target audience:** Couples planning a wedding in Egypt (from site copy)
- **What makes them different:** Takes a small number of weddings each season; Yomna plans and designs each one personally, end to end, with one design direction set early

---

## 📱 Contact & Social
- **WhatsApp (international, digits only, e.g. 201001234567):** 201278765948 (shown as +20 127 876 5948)
- **Phone:**
- **Email:** (code holds `EMAIL_PLACEHOLDER`; the email row is hidden until a real address is set)
- **Instagram:** https://www.instagram.com/byyomnaelhadad (@byyomnaelhadad)
- **TikTok:**
- **Facebook:**
- **Google Maps link / address:**
- **Old website:**

---

## 🎨 Brand
- **Logo:** provided as `public/image/logo.png` (no SVG yet; site also has a drawn Latin wordmark fallback in `Logo.jsx`)
- **Brand colors (current palette, light only):**
  - warm white `#FAF9F4` (base)
  - sage mist `#E7EDE2`, sage `#C7D4C0` (decorative), sage deep `#4E5F52` (accent text)
  - ink `#252E28` (text, dark panels), ink muted `#5A665C`
  - champagne `#D9C69C` (hairlines, decoration), champagne deep `#7A683F` (text-grade)
- **Vibe:** Not stated by the client. Current build: calm, editorial, glass panels over a full-page wedding film
- **Design direction:** Not chosen by the client. Current build reads as Soft (glass, large radii)
- **Motion level:** Not stated. Current build: background hero film + Motion reveals
- **Default language on first visit:** Not stated. Code follows the browser (Arabic browser → ar, else en)
- **Default theme on first visit:** Not stated (site has no dark mode yet)
- **Fonts (current):** Latin: Italiana (display) + Outfit (body). Arabic: Reem Kufi (display) + Tajawal (body). Loaded from Google Fonts, not self-hosted
- **Reference sites he likes:**
- **Things he does NOT want:**

> Fixed by CLAUDE.md for every site, no need to write here: Arabic + English, RTL, light + dark mode, client image system, auto WebP.

---

## 📄 Pages & Content
- **Pages:** One page. Sections: Hero, About (Yomna), Featured wedding, Process (4 steps), Gallery (+ lightbox), Testimonials, Contact, Footer
- **Main CTA:** "Start a conversation" / "ابدأ الحديث" → WhatsApp (prefilled message, Arabic or English per language)
- **Contact method:** WhatsApp button (+ floating WhatsApp button, Instagram link)
- **Services or products:** Full wedding planning, design direction, day-of production. No prices on the site
- **Copy (text):** English written; Arabic is a first-pass draft flagged for Ahmed/Yomna to review
- **Testimonials:** None yet. 3 visible "to be added" placeholders; must be real, permissioned quotes before launch
- **Featured wedding details (couple, venue, date):** None yet. Section shows "details to be added"
- **Gallery / portfolio items:** 7 gallery images + 4 featured-wedding images

---

## 🖼️ Images & Media
- **Photos:** Real files present for every slot (about portrait, 4 case images, 7 gallery, hero poster, share image `hero-share.jpg`)
- **Videos:** Hero background film `public/assets/video/hero.mp4`
- **Who uploads images later:** Client via GitHub web UI (Arabic guide in `public/image/README.md`; build converts to WebP)
- **Client's GitHub username (if he uploads):**

---

## 🚀 Delivery
- **Platform:** GitHub Pages (GitHub Actions workflow)
- **Domain:** https://ahmedbadway.github.io/Nefeera/ for now (no CNAME)
- **EmailJS:** no
- **Deadline:**

---

## 💬 Notes
- Open before launch: real email, real testimonials, featured-wedding details, Arabic copy review by Yomna
- The site uses its own asset system (`assetSpecs` in `src/data/Content.js`, generated SVG placeholders, `scripts/VerifyAssets.mjs` zero-layout-shift test in CI). See the audit PR for the plan to merge it with the Client Image System
