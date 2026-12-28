# Esmael Ahmed Abdu — Engineering & Research Portfolio

[![Live Site](https://img.shields.io/badge/Live-esmaelahmed.appfactoryacademy.edu.et-0F172A?style=flat-square)](https://esmaelahmed.appfactoryacademy.edu.et)
[![Next.js](https://img.shields.io/badge/Next.js_16-Static_Export-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

Executive-grade personal portfolio and research hub for **Esmael Ahmed Abdu** — Full-Stack Software Engineer, AI/ML Researcher, Lecturer at **Wollo University (KIoT)**, and Head of **App Factory Academy** (powered by **DEMERA**).

Built with **Next.js 16 (App Router + Turbopack)**, **TypeScript**, **Tailwind CSS**, and **Motion**, configured as a zero-maintenance **Static Export (`output: "export"`)** for instant loading on cPanel / Apache / CDN hosting.

---

### Live Deployment

* **Primary URL:** [https://esmaelahmed.appfactoryacademy.edu.et](https://esmaelahmed.appfactoryacademy.edu.et)
* **Auto-Compiled LaTeX CV:** [Download Latest PDF ↗](https://github.com/Esmael-Ahmed12/cv/releases/latest/download/Esmael_Ahmed_Abdu_CV.pdf)

---

### Key Features

* **Locked Architectural Light Theme:** Swiss-editorial design system (`#FFFFFF` canvas, `#0F172A` ink, `#E2E8F0` hairlines) with `Inter` and `JetBrains Mono` typography.
* **Command Palette (`⌘K` / `Ctrl+K`):** Keyboard-first navigation to jump across sections, open deployed systems, download the latest CV, or copy contact details.
* **Interactive Case-Study Drawers (Private-Repo Showcase):** Slide-over architecture drawers with clickable SVG system-flow diagrams explaining the engineering behind live production platforms whose source repositories remain private.
* **Publications Explorer + One-Click BibTeX:** Filterable, deduplicated academic record (`526+` Google Scholar citations, `ACL 2027`, `PLOS Digital Health`, `Lasers in Medical Science`, `Dermatologic Therapy`, `Stem Cell Reviews and Reports`) with instant BibTeX clipboard copy.
* **Live Telemetry & Dynamic OpenGraph Card:** Hydration-safe `EAT (UTC+3)` clock, production status indicators, and build-time `1200×630` social preview card (`opengraph-image.png`).

---

### Project Structure

```text
portfolio/
├── app/
│   ├── globals.css          # Locked light theme & print rules
│   ├── icon.svg             # Custom geometric EA monogram favicon
│   ├── layout.tsx           # SEO metadata, fonts & JSON-LD Person schema
│   ├── opengraph-image.tsx  # Build-time static OpenGraph preview card
│   └── page.tsx             # Main portfolio layout
├── components/
│   ├── ArchitectureDiagram.tsx
│   ├── CommandPalette.tsx
│   ├── Navbar.tsx
│   ├── ProjectDrawer.tsx
│   ├── ResearchBento.tsx
│   └── Toast.tsx
├── data/
│   └── portfolio.ts         # Projects, publications, BibTeX & stack data
├── public/
│   └── .htaccess            # HTTPS enforcement & clean static routing for cPanel
└── next.config.ts           # Static export configuration (output: "export")
