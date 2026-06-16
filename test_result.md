## Seerial Apparel — B2B Wholesale Website (Next.js 14 + Firebase)

### Architecture
- Data layer is **Firebase (Auth + Firestore + Storage)** accessed entirely from the client. There is NO custom Next.js backend API; the template `/api/[[...path]]/route.js` is unused by the app.
- Firestore configured with `experimentalAutoDetectLongPolling` to work behind the Kubernetes ingress (streaming WebChannel is blocked there).
- Storefront renders **demo data with real apparel images immediately**, and overrides with Firestore data when present (admin uploads).

### Implemented
- Intro animation (fairy SVG, starburst, letter reveal, tagline) — once per session.
- Home: full-width hero carousel (real photos + parallax), pink marquee, image-filled category showcase, new-arrivals grid (3D tilt, price gating), journey teaser (counter), info strip.
- Auth: retailer register/login, admin login (phone→email mapping, bootstrap on first login), price gating for non-retailers.
- Collection page, product detail (photo mosaic, set selector, live total, add-to-inquiry, WhatsApp), inquiry cart (saves to Firestore + WhatsApp).
- Admin: dashboard, products (Storage image upload), categories (cover upload → wired to home), retailers, inquiries, journey, info pages, order-form.
- Floating WhatsApp button, animated submit button (paper plane).

### Credentials
- Admin login: phone `9987504050` (mapped to kevalsavla9945@gmail.com), password set by user. Bootstraps admin role in Firestore on first login.

---

## Testing Protocol
- MUST read and update this file before invoking any testing sub-agent.
- Test BACKEND first via `deep_testing_backend_nextjs`. NOTE: this app has no custom backend API (Firebase client-side), so backend testing is N/A.
- Ask user before frontend testing; only run `deep_testing_frontend_nextjs` with explicit permission.
- Do NOT edit this Testing Protocol section.

## Incorporate User Feedback
- User chose Firebase (provided config), admin login via phone number, and demo images seeded.

---

## Test Status
- [main agent] All 13 routes compile and return HTTP 200. Lint clean (no blocking).
- [main agent] Home hero verified rendering real product photo; category grid images present in DOM.
- Backend testing: N/A (no custom server API).
- Frontend testing: pending user permission.
