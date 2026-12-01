# Shivam Kumar Pandey — React Portfolio

A Vite + React portfolio starter built from the supplied specification:

- Three.js animated 3D `PORTFOLIO` hero (four-sided twisting text prism and coral center bar)
- React Bits `GooeyNav` navigation (JavaScript + CSS, WebGL2 with CSS fallback)
- React Bits `FlexCarousel` project gallery (OGL liquid-glass distortion)
- About, skills, selected work and contact sections

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Customize

- Replace the example email and social-link placeholders in `src/App.jsx`.
- Replace project images and captions in `src/data/projects.js`.
- Edit the skills list in `src/App.jsx`.
- Hero identity text is in `src/components/PortfolioHero.jsx`.

## Dependencies

React, React DOM, Vite, Three.js and OGL. `FlexCarousel` uses OGL; the portfolio hero uses Three.js.
