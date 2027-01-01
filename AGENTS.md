# AGENTS.md

This file provides guidance to AI coding agents working with code in this repository.

## Overview

Personal portfolio site for Justin Barr Young (jbarr.co). Static single-page site built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. Deployed to GitHub Pages via static export.

## Commands

- `npm run dev` — Start dev server (requires `npm install` first)
- `npm run build` — Static export build (outputs to `out/`)
- `npm run lint` — Run ESLint (uses `next/core-web-vitals` and `next/typescript` configs)

No test framework is configured.

## Architecture

**Static export site** — `next.config.ts` sets `output: "export"` with unoptimized images, generating a fully static site for GitHub Pages hosting (CNAME: jbarr.co).

**Single page** — `src/app/page.tsx` composes the home page in order. All components are in `src/components/`:

| Section | Component | Anchor |
|---|---|---|
| Header (site name, theme toggle, nav) | `Header.tsx` | |
| Hero (the page's only `<h1>`) | `Hero.tsx` | |
| Teams I've worked with | `Teams.tsx` | `#teams` |
| What I offer | `Services.tsx` | `#services` |
| Work I've led | `CaseStudies.tsx`, `CaseStudy.tsx` | `#work` |
| How it works | `Process.tsx` | |
| About me | `About.tsx` | `#about` |
| Let's work together | `Contact.tsx` | `#contact` |
| Footer | `Footer.tsx` | |

Repeated content (teams, services, steps) lives in an array at the top of its component. `About.tsx` shows `public/images/justin.jpg` if that file exists at build time, and a single text column if not. `Header.tsx` has a `portfolio` variant with the Resumé link instead of the nav. The resumé URL lives in `src/lib/links.ts` and is shared with the footer. `CTA.tsx` and `Footnotes.tsx` are currently unused, but `/portfolio` uses the `section.cta` styles.

**Styling** — Hand-written CSS using custom properties in `src/app/globals.css` (not Tailwind utility classes). Includes a Meyer reset, semantic color variables for light/dark themes, and responsive breakpoints at 889px (home page case studies stack, header toggle shows only its icon), 767px and 580px. The home page is wrapped in `.home`, and its styles override the global element rules (`section`, `h2`, `p`, `li`, `a`, `img`) without changing them, because `/portfolio` depends on those rules. Tailwind is imported but only used for its base layer — all visual styling is done with vanilla CSS.

**Dark mode** — Two-part system:
1. An inline blocking script in `layout.tsx` applies `.dark` class to `<html>` before first paint to prevent flash.
2. `ThemeToggle.tsx` manages toggle state with `localStorage` and `classList.toggle("dark", ...)`.

Theme colors use semantic CSS custom properties defined in `:root` (light) and `:root.dark` (dark). Element selectors reference these variables once — no per-element dark overrides needed. To change a color in dark mode, edit only the `:root.dark` block.

**Fonts** — Noto Serif (body) and Lato (headings/UI) loaded via Google Fonts stylesheet link in `layout.tsx`.

**Path alias** — `@/*` maps to `./src/*`.

## Case study media

Case studies support images (png/jpg), videos (mp4), and multi-item carousels with fade transitions.

**Data model** — `src/lib/case-studies.ts` exports a `MediaItem` interface (`{ src: string; type: "image" | "video"; display?: "scroll" }`). Each `CaseStudyData` has a `media: MediaItem[]` field, plus optional `result` and `alt` strings. Type is auto-detected from file extension. The parser also supports the legacy `image: string` frontmatter field as a fallback.

**Frontmatter format** — The body is one paragraph. `result` renders as a bold line after it, and `alt` describes the media (falls back to the title). Bullets (`- `) after the paragraph are still supported, and the list is only rendered if there are any. Use `display: scroll` for tall screenshots that should pan:
```yaml
title: "Fixing a homepage people had complained about for years"
employer: "GitHub"
order: 5
visible: true
result: "More than 90% of the feedback was positive."
alt: "GitHub homepage showing tasks, pull requests and issues"
media:
  - src: /images/case-studies/dashboard.png
    display: scroll
```

**Components:**
- `CaseStudyMedia.tsx` (client component) — Renders one of four modes:
  - **Single video** → `<video>` with hover-to-play (`mouseenter` plays, `mouseleave` pauses + resets to start). Attributes: `muted`, `playsInline`, `loop`, `preload="metadata"`.
  - **Single image** → plain `<img>`.
  - **Single image with `display: scroll`** → Tall image that slowly pans up and down inside its frame. Only the one nearest the middle of the viewport moves. At 767px and below it is a plain full-height image.
  - **Multiple items** → Fade carousel (0.6s opacity transition, 4s auto-advance) with clickable dot indicators.
- `CaseStudy.tsx` — Uses `<CaseStudyMedia>` when `study.media.length > 0`, otherwise renders a placeholder div.

**CSS** — `.case-study--media` has `padding: 32px` which governs media inset (`.case-study--scroll-container` offsets match it). Background uses `--case-study-media-bg` variable (light: `--light-blue`, dark: `--white`). When the card stacks, text comes before media. Carousel styles use `data-active` attributes for fade state.

**Assets go in** `public/images/case-studies/`. Served at `/images/case-studies/<filename>`.

### Current media assignments

| Order | Case study slug | Media |
|---|---|---|
| 1 | `nissan-car-sharing` | `nissan-1.png`, `nissan-2.png` (carousel) |
| 2 | `github-navigation` | `github-global-navigation.png`, `github-global-navigation-closeup.png` (carousel) |
| 3 | `github-signup-flow` | `github-sign-up.png` |
| 4 | `signal-sciences-navigation` | `signal-sciences-dashboard.png` (scroll) |
| 5 | `github-home-dashboard` | `dashboard.png` (scroll) |
| 6 | `github-onboarding` | `github-new-user-dashboard.png` (scroll) |
| 7 | `primer-design-system` | `primer-1.png`, `primer-2.png` (carousel) |

`github-pr-dashboard` and `signal-sciences-attack-timeline` are hidden (`visible: false`).

## Portfolio section

A standalone `/portfolio` route — not linked from the main site, not publicly discoverable. It's a separate presentation layer for detailed case studies, intended for sharing directly with specific people (recruiters, hiring managers, etc).

**Structure:**
- `src/app/portfolio/` — Next.js route group with its own layout (left sidebar nav + scrollable content)
- `src/app/portfolio/[slug]/page.tsx` — Dynamic route rendering each case study
- `content/portfolio/*.md` — Case study content (markdown with frontmatter)
- `public/images/portfolio/<slug>/` — Assets per case study
- `src/lib/portfolio.ts` — Parses markdown into structured sections
- `src/components/PortfolioNav.tsx` — Left-hand nav (client component, uses pathname for active state)
- `src/components/PortfolioSection.tsx` — Renders a section (heading, body, media with captions)

**Content format:**
Each portfolio markdown file has YAML frontmatter (`title`, `slug`, `employer`, `order`) and body content split by `---` into sections. Sections have `## Heading`, body text (rendered as simple HTML), and media:

```markdown
## Section heading

Body text with **bold** and lists.

![alt text](/images/portfolio/slug/image.png)
*Optional caption in italics directly under the image*

<video src="/images/portfolio/slug/video.mp4"></video>
*Optional video caption*
```

**Current case studies:**
1. `pulls-inbox` — GitHub global pull requests dashboard (full, 8 sections)
2. `global-navigation` — GitHub global navigation redesign (full, 4 sections)
3. `sigsci-attack-timeline` — Signal Sciences attack timeline visualization (full, 5 sections)
4. `sigsci-dashboard` — Signal Sciences dashboard redesign (full, 3 sections)
5. `sigsci-navigation` — Signal Sciences navigation scaling (full, 5 sections)

**Key details:**
- Uses the same global CSS, theme tokens, fonts, and dark mode as the main site
- `robots: noindex` meta tag to prevent search indexing
- No links from the main site to `/portfolio`
- Responsive: sidebar collapses to horizontal nav on mobile (767px breakpoint)
- Sections with media render images/videos stacked vertically at full width

## Key conventions

- All color values used by elements should reference semantic variables (`--color-*`, `--cta-*`, `--services-*`, `--service-*`, `--contact-*`, `--footer-*`, `--case-study-*`), never raw hex values. Raw palette tokens (`--blue`, `--orange`, etc.) are only used inside variable definitions.
- The `.dark` class is applied to the `<html>` element. The CSS selector is `:root.dark`.
- Three client components exist: `ThemeToggle.tsx` (theme switching), `CaseStudyMedia.tsx` (video hover-play, panning images and carousel) and `PortfolioNav.tsx` (active nav state). Everything else is a server component.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the static export and deploys `out/` to GitHub Pages at the root of jbarr.co. `public/` contains `.nojekyll` and a `CNAME` file. Legacy files (`index.html`, `main.css`) exist at the repo root from a previous version of the site.

### basePath

The site is served from the domain root, so the workflow does **not** set `NEXT_PUBLIC_BASE_PATH`. Support for a subpath is still in place if it is ever needed:

- `next.config.ts` reads `NEXT_PUBLIC_BASE_PATH` and sets both `basePath` and `assetPrefix`. Unset means no prefix.
- The helper `src/lib/assetPath.ts` prefixes root-relative asset paths (`/images/…`) with the base path, and is a no-op when it is unset. Keep running root-relative image paths through it.

To host under a subpath, set `NEXT_PUBLIC_BASE_PATH` (for example `/jbarr-v5-migrated`) in the build step of the workflow.
