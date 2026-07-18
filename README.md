# ✨ Lucente Studio — High-Impact Creative Agency & Talent Platform

[![Live App](https://img.shields.io/badge/Live_Website-Launch_Lucente_Studio-FF8DF2?style=for-the-badge&logo=firefox&logoColor=white)](https://bhanu-teja-vce.github.io/the-lucente-final-webite/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GSAP](https://img.shields.io/badge/Animation_Engine-GSAP_3.14-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://gsap.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini AI](https://img.shields.io/badge/AI_Engine-Gemini_2.0-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Motion](https://img.shields.io/badge/Motion-Framer_Motion-F24E1E?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg?style=for-the-badge)](LICENSE)

> **Great work happens when you have the right support.** A production-grade creative agency web application for **Lucente Studio** — pairing businesses with top 5% creative talent for video editing, motion graphics, graphic design, and brand identity.

---

## 🌐 Live Website Preview

Experience the interactive creative platform live in your browser:

👉 **[Launch Lucente Studio Website](https://bhanu-teja-vce.github.io/the-lucente-final-webite/)** 👈

---

## 📌 Project Overview & Value Proposition

**Lucente Studio** bridges the gap between high-growth businesses and elite creative freelancers. Finding, vetting, and managing creative talent is painful for startups, restaurants, gyms, and creators.

Lucente delivers **the freelance advantage without the freelance risk**:
- **Top 5% Vetted Talent**: Specialized creative execution in Video Editing (After Effects, DaVinci Resolve, Final Cut Pro), Motion Graphics, UI/UX, and Brand Systems.
- **Single Point of Contact**: One unified communication line for full-spectrum creative delivery.
- **48-Hour Turnaround Guarantee**: Fast execution backed by seamless freelancer replacement policies.
- **AI Talent & Project Scoping Engine**: Integrated `@google/genai` (Gemini 2.0) for automated project brief scoping and creative talent matching.

---

## 🎨 Interactive Animation Systems & Code Innovations

### 1. GSAP ScrollTrigger Concave Bar Wave (`ParallaxBars` Component)
- Custom GSAP `ScrollTrigger` animation calculating parabolic offsets across 17 vertical gradient bars (`#a5d8ff` $\rightarrow$ `#ffadea` $\rightarrow$ `#ffb347`).
- As the user scrolls, the bars deform dynamically into a smooth 3D concave wave based on distance from center index.

### 2. Bioluminescent Cursor Light Orb & Dynamic SVG Curve (`About` Component)
- Interactive cursor-following light orb with dynamic SVG quadratic curve interpolation (`M x y Q ctrlX ctrlY pos.x pos.y`).
- Calculates real-time Euclidean distance between mouse cursor and text center, dynamically adjusting text opacity and atmosphere washes.

### 3. Video Vignette Hover Cards (`WhoWeServe` Component)
- Interactive industry grid featuring contextual video previews (Gyms, Cafes, Restaurants, Startups, Creators, Real Estate).
- On hover, cards trigger smooth scale transforms, iridescent bloom gradients, and active video playback inside rounded vignettes.

### 4. Before / After Visual Project Comparison Cards (`ba-card`)
- Custom CSS comparison sliders allowing users to inspect raw vs. retouched video frames, graphic posters, and brand assets.

---

## 🛠 Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend Framework** | **React 19** | Modern component-driven UI architecture with hooks and custom state |
| **Language** | **TypeScript 5.8** | Full static type safety across components and animation properties |
| **Animation Engine** | **GSAP 3.14 (GreenSock)** | ScrollTrigger physics, parabolic bar wave math, and mouse tracking |
| **Micro-Interactions** | **Motion (Framer Motion 12)** | Page entry transitions, glassmorphic card reveals, and layout morphing |
| **Styling** | **TailwindCSS v4** | Utility-first styling with custom iridescent mesh gradients and frosted glass panels |
| **AI Integration** | **@google/genai (Gemini API)** | Automated creative brief scoping and talent allocation engine |
| **Icons & Media** | **Lucide React** | Modern vector icon suite |

---

## 🏗 Component Architecture & Project Structure

```text
the-lucente-final-webite/
├── index.html                # Entry HTML with preloaded DM Sans & Newsreader typography
├── package.json              # Project dependencies & script configuration
├── vite.config.ts            # Vite 6 bundler configuration
└── src/
    ├── main.tsx              # React 19 root entry
    ├── index.css             # Custom glassmorphism classes, ripple effects, & mesh gradients
    └── App.tsx               # Main application container featuring:
        ├── Navbar            # Glassmorphic header with mobile drawer
        ├── Hero              # Hero section with animated software marquees & video overlay
        ├── WhoWeServe        # 6 Industry verticals with video vignette hover previews
        ├── Services          # Specialized talent grid (Design, Media, Motion Graphics)
        ├── Stats             # 48hr turnaround & 100% satisfaction metrics
        ├── WhyUs             # GSAP ParallaxBars & 3 core agency guarantees
        ├── HowItWorks        # 3-step interactive project brief breakdown
        ├── Work              # Before/After project comparison cards
        ├── About             # Bioluminescent cursor-following light orb & SVG string
        └── Footer            # Consultation CTAs & studio footer
```

---

## 🚀 Quick Start & Local Setup

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **yarn**

### 2. Installation
```bash
git clone https://github.com/Bhanu-teja-VCE/the-lucente-final-webite.git
cd the-lucente-final-webite
npm install
```

### 3. Environment Setup (Optional for AI Scoping Features)
Create a `.env.local` file in the project root:
```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production
```bash
npm run build
```

---

## 💼 Resume & Portfolio Showcase

If you are reviewing this repository for technical roles, here are key engineering accomplishments demonstrated in this project:

- **Advanced GSAP 3.14 & Canvas Animations**: Engineered custom GSAP ScrollTrigger parabolic wave physics and dynamic SVG quadratic curve interpolation for interactive cursor lighting.
- **React 19 & High-Performance UI**: Built a 60fps creative studio platform combining React 19, TypeScript, and Framer Motion micro-interactions with sub-400kB production bundle optimization.
- **AI Scoping Integration (`@google/genai`)**: Integrated Google Gemini AI to automate creative project brief analysis and talent matching.
- **Complex CSS & Media UX**: Developed interactive Before/After image comparison sliders and hover-triggered video vignette previews.

---

## 📄 License & Credits

Designed & Engineered with ✨ by **Bhanu Teja** for **Lucente Studio**.  
Released under the [Apache 2.0 License](LICENSE).
