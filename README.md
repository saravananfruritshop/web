# Saravanan Fruit (React)

React 18 + Vite + React Router. Plain CSS (`src/styles/main.css`), no UI library.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/ (host with SPA fallback to index.html)
```

## Deploy to GitHub Pages

Push to the `main` branch to build and deploy automatically. The site will be
published at https://saravananfruritshop.github.io/web/ once GitHub Pages is
enabled for the repository with **GitHub Actions** as its build and deployment
source. Direct page links are supported through the generated `404.html` route
fallback.

## Structure
```
src/
  main.jsx, App.jsx          entry + routes
  pages/                     Home, About, Bananas, Mangoes, FreshFruits, Journey, Wholesale, Contact, NotFound
  components/
    layout/                  Layout, Header, Footer, ScrollToTop
    ui/                      SectionHead, PageBanner, DetailBody
    home/                    Hero (parallax), AboutOrbit (rotating arc)
    catalogue/               VarietyGrid, VarietyCard, FruitGrid
    journey/                 JourneyList
    sections/                full page sections (BananaCatalogue, FruitRange, MangoFeature, ...)
  data/                      site.js (contact, nav, WhatsApp number), varieties.js, fruits.js, journey.js
  hooks/                     useInView, useReducedMotion
  lib/                       images.js (file name -> URL), whatsapp.js
  assets/images/             all photos
```

## Common edits
- WhatsApp number, phone, email, address: `src/data/site.js`
- Add a banana: `src/data/varieties.js` + image in `src/assets/images`
- Add a fruit (with photo): `src/data/fruits.js`
- Journey stages: `src/data/journey.js`
