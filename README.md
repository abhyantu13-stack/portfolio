# Abhy Antu — Personal Developer Portfolio

A custom-built personal portfolio website for **Abhy Antu** (Student Developer, IMCA 3rd Year at DiST, Kerala, India) using the **Obsidian × Crimson × Silver** editorial design system.

**Tagline:** *BEYOND THE LINES OF CODE.*

## Tech Stack
- **React 18 + TypeScript + Vite 6**
- **GSAP + ScrollTrigger** for scroll-triggered reveals & timelines
- **Three.js** for lightweight interactive 3D hero geometry (auto-simplified on mobile & respects `prefers-reduced-motion`)
- **Lenis** for smooth scrolling
- **Lucide React** for crisp minimal icons

## Quick Start
```bash
npm install
npm run dev
```

## Production Build & Preview
```bash
npm run build
npm run preview
```

## Contact Form Setup (Real Email Delivery)
The contact form **never silently fakes submissions**. It supports two zero-backend services via environment variables (no secrets committed in source code):

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Add **one** of the following:
   - **Web3Forms (Recommended):** Create a free key at [web3forms.com](https://web3forms.com) linked to `abhyantu13@gmail.com` and set:
     ```env
     VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here
     ```
   - **Formspree (Alternative):** Create a form at [formspree.io](https://formspree.io) pointing to `abhyantu13@gmail.com` and set:
     ```env
     VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId
     ```
3. For GitHub Pages deployment, add the chosen variable as a **Repository Secret** (`Settings → Secrets and variables → Actions`). The included workflow `.github/workflows/deploy.yml` injects it at build time.
4. Until an environment key is set, the form honestly displays a notice with a one-click **Open Email App (`mailto:`)** button pre-filled with the visitor's message.

## GitHub Pages Deployment
1. Push this repository to GitHub with `main` as the default branch.
2. In your GitHub repository, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Pushing to `main` automatically builds and deploys `dist/` via `.github/workflows/deploy.yml`.
4. `vite.config.ts` uses `base: './'` so all assets and scripts resolve correctly whether hosted at `username.github.io/` or `username.github.io/<repo-name>/`.

## Project Structure
- `src/data/portfolio.ts` — Single source of truth for profile text, stats, projects, skills, timeline, and process stages. Add future projects here without touching UI components.
- `src/styles/index.css` — Complete Obsidian × Crimson × Silver design tokens (dark default + light mode toggle).
- `src/assets/images/` — Web-ready personal portrait.
- `src/assets/projects/focusflow/` — Cropped, clean FocusFlow screenshots (browser tabs & scrollbars removed).
- `assets-originals/` — Original unmodified files (gitignored so private browser tabs in raw captures are never published).

## Assets Received vs. Pending
- **Received & Integrated:**
  - Personal portrait (`abhy-portrait.jpg`)
  - 9 FocusFlow screenshots (`Dashboard`, `Focus Engine`, `Deep Focus`, `Study Planner`, `Tasks & Calendar`, `Analytics`, `Onboarding`, `Preferences`, `Backup & Config`)
- **Still Pending (honestly marked as pending in the UI):**
  - FocusFlow GitHub repository URL
  - PC Health & Performance Analyzer screenshots & GitHub repository URL
  - GitHub repository links for projects (when public)
  - NPTEL Java certificate file (PDF/image)
  - 24-hour online hackathon certificate file (PDF/image)
  - Verified total completed project count
  - Optional: Resume PDF
