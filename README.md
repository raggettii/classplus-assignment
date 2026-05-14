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