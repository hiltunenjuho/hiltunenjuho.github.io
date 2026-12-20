# Portfolio Design & Engineering Instructions

## Protected Files (NEVER MODIFY)
- `src/components/AppSwitcher.tsx` and `src/components/AppSwitcher.css` are shared verbatim across multiple apps. Never read, edit, or restyle them.
- Keep `#mainHeader .juhoh-app-switcher-root` positioning in `styles/index.css` intact.
- Do not modify `src/components/Hero.tsx` or `src/components/Header.tsx` unless explicitly requested.

## Visual Direction (Modern Dark Startup Aesthetic)
- **Aesthetic:** Linear / Vercel / Raycast inspired dark-mode startup portfolio — high contrast, generous whitespace, oversized tight-tracked display headings, bento grids, and glassmorphic surfaces with subtle top-edge specular borders (`shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]`).
- **Header:** `src/components/Header.tsx` is explicitly upgraded to a startup-style sticky header with a constant `rounded-[24px]` shell, preserved scroll morphing and symmetrical AppSwitcher spacing, luminous dark-charcoal glass when scrolled, crisp pill tabs with always-visible labels and gold active indicators, and a refined specular EN/FI pill toggle. Preserve this design unless explicitly requested.
- **Color Palette:**
  - Primary Gold: `#FFD700` (`text-primary`, `bg-primary`, `border-primary`)
  - Secondary Accent Violet: `#B026FF` (`text-(--accent)`)
  - Canvas Background: `#1F1F1F` (`bg-background`)
  - Elevated Card Surfaces: `#171717` (`bg-surface`) and `#222222` (`bg-surface-raised`)
  - Text: `#f3f4f6` (`text-text-primary`) and `#b2b8c2` (`text-text-muted`)
- **Typography:**
  - Oversized Display Headings: `"Plus Jakarta Sans", "DM Sans", sans-serif`, `font-extrabold`, `tracking-[-0.035em]`, `leading-[1.08]`.
  - Body / UI: `font-clarity` (`"DM Sans", sans-serif`).
  - Technical / Eyebrows / Code: `font-code` (`"IBM Plex Mono", monospace`).
- **Content Integrity:** Preserve all existing Finnish (`fi`) and English (`en`) copy verbatim unless instructed otherwise. Always honor `prefers-reduced-motion`.

## Tailwind CSS v4 Rules (Zero Lint Warnings)
- Always use canonical Tailwind CSS v4 class syntax so `tailwindcss(suggestCanonicalClasses)` stays at 0 warnings:
  - Use `@theme` tokens directly (`bg-surface`, `bg-surface-raised`, `text-primary`, `text-text-primary`, `text-text-muted`, `font-code`, `font-clarity`).
  - Use parenthesized CSS variables (`border-(--border-subtle)`, `text-(--accent)`) instead of `border-[var(--border-subtle)]`.
  - Use canonical shorthands (`size-*`, `shrink-0`, `text-balance`, `text-shadow-none`, `aria-current:*`).
- Always run `npm run build` after changes to verify TypeScript and Vite compilation.
