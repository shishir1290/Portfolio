# MD Sadmanur Islam Shishir — 3D Developer Portfolio

An immersive, responsive 3D personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js**, **React Three Fiber**, **Drei**, and **Framer Motion**.

## Features

- **3D Developer Workspace Hero** with mouse-parallax camera, animated holographic core, particle field, real profile portrait, and working CV download (`/documents/CV.pdf`).
- **Interactive 3D Technology Globe** with category filtering (`Frontend`, `Backend`, `Programming Languages`, `Database`, `Development Tools`) and `simple-icons` vector logos.
- **3D Career & Education Timeline** connecting Pakiza Software Limited (September 2024 – Present) and academic milestones (AIUB, Milestone College, Sristy Academic School).
- **3D Project Universe** with interactive procedural 3D previews, category filters, and detailed project modals.
- **Contact Form API** (`/api/contact`) with `react-hook-form` validation, optional Resend email delivery, and direct `mailto:` fallback.
- **SEO & Accessibility**: Metadata, Open Graph, Twitter Card, `sitemap.xml`, `robots.txt`, JSON-LD (`Person` & `WebSite`), Dark/Light theme toggle, and `prefers-reduced-motion` support.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables (Optional)

Create `.env.local` to enable server-side email delivery via [Resend](https://resend.com):

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=shishir1290@gmail.com
NEXT_PUBLIC_SITE_URL=https://shishir1290.netlify.app
```

## Production Build

```bash
npm run build
npm start
```

