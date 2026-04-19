# ⚡ NebulaForge — AI Automation Portfolio

> Premium, ultra-modern personal portfolio for a Python engineer specializing in AI automation, data scraping, and intelligent systems.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff69b4?logo=framer)

---

## ✨ Features

### 🎨 Design
- **Dark futuristic theme** — Deep black + neon cyan + electric purple
- **Heavy glassmorphism** — Frosted glass cards with blur and soft glows
- **Subtle grain texture** — Film-grain overlay for premium depth
- **Bento grid layout** — Modern card arrangements inspired by Linear.app
- **Custom cursor** — Neon ring cursor with magnetic hover effects
- **Scroll progress bar** — Gradient progress indicator

### 🎭 Sections
1. **Hero** — Animated terminal typing effect + interactive floating orb that reacts to mouse movement
2. **About Me** — Animated skill bars + 3D rotating tech stack icons + stats grid
3. **Featured Projects** — Gradient cards with live preview badges and key metrics
4. **AI Automation Demo** — Live simulated dashboard with real-time stats, charts, and activity feed
5. **Portfolio Grid** — 6 projects with 3D perspective tilt on hover
6. **Contact Form** — Magnetic submit button + confetti explosion on send

### ⚡ Interactions
- Mouse-reactive gradient blobs and floating orb
- 3D tilt perspective cards (portfolio grid)
- Magnetic button effect (contact form)
- Confetti particle burst on form submit
- Smooth scroll navigation
- Staggered reveal animations on scroll
- Dark/light mode toggle with smooth transition

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS v4** | Utility-first styling |
| **Framer Motion** | Animations & transitions |
| **Lucide React** | Icon library |
| **React Intersection Observer** | Scroll-triggered animations |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Design system + animations
│   ├── layout.tsx           # Root layout with fonts + SEO
│   └── page.tsx             # Main page assembling all sections
├── components/
│   ├── Navbar.tsx           # Glassmorphism navigation bar
│   ├── CustomCursor.tsx     # Custom neon cursor
│   ├── ScrollProgress.tsx   # Gradient scroll progress bar
│   ├── HeroSection.tsx      # Hero with terminal + orb
│   ├── AboutSection.tsx     # Skills, stats, tech stack
│   ├── FeaturedProjects.tsx # Featured project cards
│   ├── AIDemoSection.tsx    # Live AI dashboard demo
│   ├── PortfolioGrid.tsx    # 3D tilt project cards
│   ├── ContactSection.tsx   # Contact form with confetti
│   └── Footer.tsx           # Minimal footer
```

---

## 📄 License

MIT © NebulaForge
