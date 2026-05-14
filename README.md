# Greetings App – Classplus Assignment

A Next.js application that allows users to create and share personalized greeting cards with their name and profile photo overlaid on beautiful templates.  
**This project is submitted as part of the Classplus frontend assignment.**

## Features

- **Login / Onboarding** – Enter your name and upload a profile photo (or continue as Guest)
- **Home Page** – Browse templates by category with your name & photo live-previewed on each card
- **Free & Premium templates** – Premium cards trigger a subscription upsell popup
- **Download** – Save the card as a PNG using the Canvas API
- **Share** – Native Web Share API + WhatsApp deep-link

## Tech Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **Canvas API** for merging layers and generating the downloadable image
- **localStorage** for persisting the user profile

## Getting Started

```bash
npm install
npm run dev
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  page.tsx          # Login / onboarding page
  home/page.tsx     # Main home page with template grid
components/
  TemplateCard.tsx  # Single card with live name+photo overlay
  PreviewModal.tsx  # Full preview, download, and share
  PremiumModal.tsx  # Subscription upsell popup
lib/
  types.ts          # TypeScript interfaces
  templates.ts      # Template data + Canvas download utility
```

## How Image Overlay Works

1. **Live preview (CSS):** Each `TemplateCard` uses absolute-positioned `div` elements layered over a Tailwind gradient background. The user's name and circular profile photo are placed over the card in real time using CSS.

2. **Download (Canvas API):** When the user taps "Download" in the preview modal, `downloadCard()` in `lib/templates.ts` creates an off-screen `<canvas>` element, draws the gradient, clips a circle for the profile image (or renders an initial letter as fallback), draws the name and quote text with word-wrapping, and exports the canvas to a PNG blob for download.
