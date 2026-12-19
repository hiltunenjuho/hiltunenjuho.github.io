# Juho Hiltunen Portfolio

A concise React and TypeScript portfolio presenting selected software projects,
skills, background, and contact links.

## Live Site and Status

Published at **[hiltunenjuho.github.io](https://hiltunenjuho.github.io/)**.

## Screenshots

<div align="center" style="display: flex; flex-wrap: wrap; width: 100%; align-items: flex-start; justify-content: center; gap: 2rem; box-sizing: border-box;">
  <figure style="display: flex; flex: 1 1 480px; width: 480px; max-width: 100%; flex-direction: column; margin: 0;">
    <img src="./public/assets/images/portfolio-laptop-device.png" alt="Portfolio home page in a laptop display" style="display: block; width: 100%; height: auto; aspect-ratio: 10 / 7;">
    <figcaption><i>"Home" page (desktop view)</i></figcaption>
  </figure>
  <figure style="display: flex; flex: 1 1 480px; width: 480px; max-width: 100%; flex-direction: column; margin: 0;">
    <img src="./public/assets/images/portfolio-phone-device.png" alt="Portfolio About page on a mobile device" style="display: block; width: 100%; height: auto; aspect-ratio: 10 / 7;">
    <figcaption><i>"About" page (mobile view)</i></figcaption>
  </figure>
</div>

## Key Features

- Dark portfolio presentation with reusable navigation, project cards, content
  panels, and carousels
- English and Finnish content, with initial language based on the browser
- Responsive project carousel with buttons, position indicators, keyboard
  arrows, and touch swipes
- Project links to Shifty, Pharmacy Finder, and Knowdium demos and repositories
- SEO metadata, structured person data, social preview images, and a noscript
  fallback

## Selected Work

- **[Shifty](https://shifty-demo.onrender.com/):** full-stack shift-planning
  demo with employee requests, time tracking, insights, and an AI suggestion
  validation and approval workflow
  ([source](https://github.com/hiltunenjuho/shifty-demo)). Its card lists React,
  TypeScript, Vite, Tailwind CSS and PWA on the frontend; .NET, ASP.NET Core,
  C#, JWT, Groq and REST APIs on the backend; and Entity Framework Core,
  PostgreSQL, Neon, Playwright, Docker and Render for data, testing and
  deployment.
- **[Pharmacy Finder](https://hiltunenjuho.github.io/nearest-pharmacy-web/):**
  companion web and SwiftUI apps for nearby pharmacy searches
  ([web source](https://github.com/hiltunenjuho/nearest-pharmacy-web),
  [iOS source](https://github.com/hiltunenjuho/nearest-pharmacy-ios))
- **[Knowdium](https://hiltunenjuho.github.io/knowdium/):** multilingual browser
  trivia game ([source](https://github.com/hiltunenjuho/knowdium))
- **[Monitor Color Calibration Tool](https://github.io):** calibrates Windows
  display colors and Intel Graphics Command Center settings using a smartphone
  camera, wireless QR/WebRTC pairing, and WebRTC and Canvas API browser features
- **[Portfolio source](https://github.com/hiltunenjuho/hiltunenjuho.github.io)**

## Technology Stack

- React 19 and TypeScript
- Vite 6
- GitHub Pages and GitHub Actions

## Architecture and Code Layout

```text
public/assets/   Static images, branding, icons, and manifest assets
src/components/  Reusable interface and project presentation components
src/pages/       Portfolio page-level content
styles/          Global styling
index.html       SEO, icon, analytics, and application document metadata
```

## Requirements and Local Setup

Use Node.js 22 and npm, matching the deployment workflow.

```bash
npm ci
npm run dev
```

No application secrets or environment variables are required. Google Fonts and
the configured Umami analytics script are loaded by the browser; local content
and credentials must not be added to frontend files.

## Type-check and Build

```bash
npm run typecheck
npm run build
npm run preview
```

There is no automated test or lint script in this repository.

## GitHub Actions and Deployment

`.github/workflows/deploy.yml` runs on `main` pushes or manual dispatch. It
uses Node.js 22, installs with `npm ci`, builds the application, uploads
`dist`, and deploys it to GitHub Pages. Configure the repository's Pages source
as **GitHub Actions**.

## License

The website source is licensed under the [MIT License](./LICENSE). Personal
content and branding remain the owner's intellectual property.
