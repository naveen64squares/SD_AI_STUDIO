# SD AI Studio — 3D Startup Website

Modern, interactive single-page website for **SD AI Studio** (founded by **Naveenkumar**, Coimbatore, India), built with **React**, **Tailwind CSS**, **Framer Motion**, and lightweight **Three.js** WebGL 3D effects.

## Features
- **Interactive 3D Hero Scene** — Lightweight Three.js neural network wireframe sphere with orbital rings and floating glowing geometric nodes that respond to pointer movement, drag rotation, and scroll parallax, with an automatic CSS 3D fallback if WebGL is unavailable.
- **3D Tilt Glassmorphism Cards** — Subtle perspective tilt, depth shadows, and cursor-tracked specular highlights across Services, Live Case Studies, and Founder credentials.
- **Bilingual Toggle (English / தமிழ்)** — Instant language switch in the sticky navigation bar.
- **WhatsApp-Integrated Project Inquiry Form** — Opens a pre-filled WhatsApp inquiry directly to `+91 85268 57215`.
- **Persistent Floating Action Buttons** — Quick WhatsApp chat and direct call buttons always reachable on mobile and desktop.
- **Performance & Deployment Ready** — Split vendor chunks (`three`, `motion`, `vendor`), reduced-motion support, mobile geometry scaling, SEO & Open Graph tags, and `vercel.json` included.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework Preset is automatically detected as **Vite** (`npm run build` → `dist`).
4. Click **Deploy**.
