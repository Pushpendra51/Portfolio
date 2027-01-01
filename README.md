# Pushpendra — Amber Premium Portfolio

A modern, responsive, framework-free personal developer portfolio showcasing full-stack web engineering, data analytics, business intelligence, and applied machine learning projects.

- **Live Portfolio:** [pushpendraportfolio.vercel.app](https://pushpendraportfolio.vercel.app/)
- **Repository:** [github.com/Pushpendra51/Portfolio](https://github.com/Pushpendra51/Portfolio)

---

## Features

- **Amber Premium Design** — Warm charcoal surfaces, amber lighting, editorial typography, subtle glass effects, and responsive layouts.
- **Dark & Light Themes** — Accessible dark and light palettes persisted via `localStorage` with zero flash on reload.
- **Premium Motion & Navigation** — Animated intro and hero reveal, floating navigation, scroll progress, pointer-following spotlight, smooth desktop cursor, magnetic buttons, and restrained project-card tilt. Pointer effects respect touch and reduced-motion preferences.
- **Keyboard Easter Egg** — Type `push` outside a form field to reveal a brief amber signal.
- **Education Timeline** — Academic history and LPU DSA training, updated to the current resume details (CGPA 7.63; expected graduation 2027).
- **Filterable Project Showcase** — Filter across *All*, *Data Analytics*, *AI / ML*, *Full Stack*, and *Python* with smooth transitions and live category counts.
- **Project Detail Modal** — Problem statements, methodology, key verified findings, metrics, screenshots, tech stack, GitHub repo, live links, and PDF report links.
- **Zippto Night Owl Case Study** — Highlights unit economics across 316,981 cleaned delivered orders (DuckDB SQL), city contribution margins, A/B experiment findings, CFO recommendations, and linked PDF report.
- **7-Domain Skills Matrix** — Organized across Programming Languages, Frontend, Backend, Data Analytics, Machine Learning & AI, Databases, and Developer Tools.
- **Coding Profiles** — Live GitHub stats via public GitHub API (with snapshot fallback), LeetCode and GeeksforGeeks snapshots, and a HackerRank placeholder awaiting link confirmation.
- **Verified Certifications & Lightbox** — All 12 certificate images with titles/dates and keyboard-navigable lightbox (`ArrowLeft` / `ArrowRight` / `Escape`).
- **Accessible Contact Form** — Client-side validated `mailto:` compose flow and one-click copy-email action; no backend submission is implied.
- **SEO & Performance** — Semantic HTML5, Open Graph & Twitter/X cards, JSON-LD `Person` schema, lazy-loaded project imagery, `prefers-reduced-motion` support, and clean modular CSS/JS.

---

## Featured Projects

| # | Project | Category | GitHub | Live / Report |
|---|---------|----------|--------|---------------|
| 01 | **DataVista** | Data Analytics / Full Stack | [Repo](https://github.com/Pushpendra51/DataVista) | [Live App](https://data-vista-rho.vercel.app) |
| 02 | **Traffic Sign Recognition** | AI / ML (CNN, 94.35% Acc.) | [Repo](https://github.com/Pushpendra51/Traffic-Signs-Recognition) | [Streamlit App](https://traffic-signs-rec0gnition.streamlit.app/) |
| 03 | **ShopSphere** | Full Stack / Analytics | [Repo](https://github.com/Pushpendra51/ShopSphere) | [Live App](https://shop-sphere-plum.vercel.app/) |
| 04 | **Zippto Night Owl** | Data Analytics Case Study | [Repo](https://github.com/Pushpendra51/zippto-night-owl) | [Dashboard](https://zippto-night-0wl.streamlit.app/) · [PDF Report](assets/projects/zippto-night-owl-report.pdf) |
| 05 | **ReelCraft AI** | AI / Python / Flask | [Repo](https://github.com/Pushpendra51/ReelCraft-AI) | [Live App](https://reelcraft-ai.onrender.com/) *(Render free tier)* |
| 06 | **CityZen** | Full Stack (MERN) | [Repo](https://github.com/Pushpendra51/CityZen) | [Live App](https://cityzen-3y6d.vercel.app/) |
| 07 | **BoAt Sales & Profit Analytics** | Data Analytics (Power BI) | [Repo](https://github.com/Pushpendra51/BoAt-Sales-and-Profit-Analytics-Dashboard) | [Power BI Dashboard](https://app.powerbi.com/view?r=eyJrIjoiZjM5NjRiZTQtZDAyZC00ZjM1LWI1YTItYmNkZWY2NTZhMmU4IiwidCI6ImUxNGU3M2ViLTUyNTEtNDM4OC04ZDY3LThmOWYyZTJkNWE0NiIsImMiOjEwfQ%3D%3D) |
| 08 | **IPL Cricket Analytics Dashboard** | Data Analytics (Excel) | [Repo](https://github.com/Pushpendra51/IPL-Cricket-Analytics-Dashboard) | [Excel Online](https://1drv.ms/x/c/65f7b432462e96bb/IQDYQrFomoQ0QoVM9iSr9xqfATBOc-GB98HVCcJJXvGIyxU) |
| 09 | **House Price Prediction System** | Machine Learning (Flask) | [Repo](https://github.com/Pushpendra51/House-Price-Prediction-System) | — |
| 10 | **Superstore Sales Analysis** | Python / EDA | [Repo](https://github.com/Pushpendra51/SuperstoreSalesAnalysis-Python-project) | — |

---

## Tech Stack

- **Markup:** Semantic HTML5 + JSON-LD structured data
- **Styling:** Modular CSS3 (`styles.css` — custom properties, Grid, Flexbox, responsive breakpoints, `prefers-reduced-motion`)
- **Logic:** Vanilla ES6+ JavaScript (`global.js` — data-driven rendering, filters, modal, lightbox, live GitHub API hydration)
- **Hosting:** Vercel (zero build step required)

---

## Project Structure

```text
Portfolio/
├── index.html              # Semantic page structure & SEO metadata
├── styles.css              # Design system, themes & responsive layout
├── global.js               # Verified project/skills/cert data & interactions
├── PushpendraCV.pdf        # Resume PDF
├── assets/
│   ├── profile.jpeg        # Original profile photo used as-is
│   ├── pushpendra-portrait.webp # Previously processed portrait (not used)
│   └── projects/           # Screenshots & Zippto Night Owl PDF report
├── *.png                   # Existing certificate & project screenshots
└── README.md
```

---

## Running Locally

No build step or package installation is needed. Serve the folder with any static server:

```bash
git clone https://github.com/Pushpendra51/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

---

## Contact

- **Email:** this.pushpendra@gmail.com
- **LinkedIn:** [linkedin.com/in/pushpendra61](https://www.linkedin.com/in/pushpendra61/)
- **GitHub:** [github.com/Pushpendra51](https://github.com/Pushpendra51)
- **X / Twitter:** [@pxshpendra](https://x.com/pxshpendra)
- **LeetCode:** [leetcode.com/u/pushpendracse](https://leetcode.com/u/pushpendracse/)
- **GeeksforGeeks:** [geeksforgeeks.org/profile/thispushrwjv](https://www.geeksforgeeks.org/profile/thispushrwjv)

---

© Pushpendra. All rights reserved.
