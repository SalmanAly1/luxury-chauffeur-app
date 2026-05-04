# CURSOR_CONTEXT.md

## Project

Ultra-premium luxury chauffeur website with a dark, cinematic visual identity and polished motion interactions.

---

## Vision

Deliver a high-conversion, editorial-quality luxury brand experience that communicates trust, exclusivity, discretion, and comfort.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **3D:** React Three Fiber
- **Animation:** GSAP, Framer Motion
- **Smooth Scroll:** Lenis
- **Deployment:** Vercel (recommended)
- **Package Manager:** npm (or pnpm if preferred)

---

## Design System

### Colors

- **Background:** `#0a0a0a`
- **Surface:** `#111111`
- **Gold Accent:** `#C9A84C`
- **Text:** `#f5f5f5`

### Typography

- **Headings:** Cormorant Garamond
- **Body:** Inter

### Visual Direction

- Dark, cinematic, premium
- High-contrast gold accents
- Subtle motion, no gimmicks
- Spacious layouts, elegant typography
- Smooth and immersive transitions

---

## Core Website Sections (Planned)

- Define brand style and stack
- Hero section (cinematic intro + premium CTA)
- Fleet showcase (luxury vehicles with visuals/specs)
- Services section (airport, corporate, events, hourly)
- Why choose us (trust signals, quality proof)
- Booking flow UI (multi-step luxury form)
- Testimonials / social proof
- About / brand story
- Contact + WhatsApp / phone CTA
- Footer with legal + quick links

---

## Animation & Interaction Plan

- Global smooth scrolling with Lenis
- Hero entrance timeline with GSAP
- Scroll-triggered section reveals
- Premium hover effects (gold glow, subtle lift)
- Framer Motion micro-interactions for cards/buttons
- Optional Three.js luxury background scene (`use client`)

---

## Technical Checklist

- Install core animation/3D/UI dependencies (`@react-three/fiber`, `@react-three/drei`, `three`, `gsap`, `@gsap/react`, `lenis`, `framer-motion`, `lucide-react`)
- Set up global styles, luxury color variables, and base dark theme defaults
- Font setup (Cormorant Garamond + Inter)
- Next.js 14 project structure finalized
- Tailwind theme tokens for luxury palette
- Reusable layout components (Navbar, Section, Footer)
- Navbar component (responsive, animated) implemented
- SEO metadata per route
- Responsive optimization (mobile/tablet/desktop)
- Performance pass (LCP, CLS, image optimization)
- Accessibility pass (contrast, focus, aria labels)
- Analytics + conversion event tracking
- Final QA and launch prep

---

## Progress Log

### Completed

- Project direction established (luxury chauffeur)
- Core stack selected
- Visual palette and typography defined
- Installed required 3D/motion/icon dependencies
- Added Google Fonts and global luxury color tokens
- Built premium responsive navbar with GSAP + Framer Motion
- Built cinematic fullscreen hero with video background and GSAP reveals
- Built scrollable fleet cards section with GSAP ScrollTrigger
- Built premium services grid with icon cards and GSAP scroll reveal
- Built split-layout About section with animated trust stats
- Built booking reservation form with GSAP scroll reveal animation
- Built premium multi-column footer with links, services, and contact info
- Fixed footer lucide icon import compatibility issue
- Verified lucide icon exports and updated footer social icons
- Implemented global Lenis smooth scrolling via provider hooked to GSAP ticker
- Added 3D car showcase section (React Three Fiber + Drei + environment lighting)
- Built testimonials section with Framer Motion staggered reveal
- Added hero gold particle canvas background
- Added gold section dividers across homepage
- Added scroll-to-top button (Framer Motion)
- Added cinematic 3s page loading screen (Framer Motion)
- Refined cinematic loader (car positioning, headlight beams, vignette, text layout)
- Fixed loader car visibility (object-contain, bottom-center) and replaced beams with subtle glow
- Added loader car dark overlays + 40/60 text-image layout split (no overlap)
- Updated fleet lineup + booking vehicle options to Australian Mercedes/BMW/Audi models

### In Progress

- Building foundational layout components

### Pending

- Section-by-section implementation
- Interaction and animation polish
- Optimization and launch checklist

---

## Current Status

**Phase:** Foundation & UI Architecture

---

## NEXT STEP

Build foundational homepage components:

1. Contact CTA section
2. Why choose us / trust signals block
3. Mobile polish and spacing refinement
4. Final homepage section transitions
5. Performance + image/model optimization pass

Then connect motion baseline:

- Initialize Lenis smooth scrolling globally
- Add first GSAP/Framer section reveal animations