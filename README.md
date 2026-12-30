# SkillKwiz Website

A Next.js web application for **SkillKwiz** (*"How much do you know?"*), a skill assessment and recruitment platform.

- **Live deployment:** https://skillkwizz-website.vercel.app/
- **Reference site:** https://skillkwiz.com/ *(currently returns `NXDOMAIN` on DNS lookup; see [Change Log](#6-change-log) and [Known Limitations](#9-known-limitations))*

> **Note:** No Git repository (`.git`) is present in this workspace, so changes below are verified against the current files on disk and the screenshots/assets in `/reference`, not against commit history.

---

## 1. Overview

SkillKwiz presents information and front-end workflow demos for:

- Browsing SkillKwiz’s value propositions (Skill Library, Secure Testing, Flexible Pricing) and client testimonials.
- Learning about the company’s vision, mission, purpose, CEO, and overview video.
- Downloading sample blog resources as PDFs.
- Stepping through employee and employer portal demos (login, registration, assessment scheduling with confirmation popup, employer profile, assessment request form, and candidate list with downloadable sample PDF reports).

---

## 2. Tech Stack

Exact versions verified from `package.json` and installed `node_modules` (`Node.js v22.20.0`, `npm 10.9.3`).

| Category | Package | `package.json` Range | Installed Version |
|---|---|---|---|
| Framework | `next` | `15.2.4` | `15.2.4` |
| UI Runtime | `react` | `^19` | `19.1.0` |
| DOM Runtime | `react-dom` | `^19` | `19.1.0` |
| Language | `typescript` | `^5` | `5.8.3` |
| Styling | `tailwindcss` | `^3.4.17` | `3.4.17` |
| PostCSS / Autoprefixer | `postcss`, `autoprefixer` | `^8`, `^10.4.20` | — |
| Animations | `framer-motion` | `^12.6.3` | — |
| Icons | `lucide-react` | `^0.454.0` | — |
| CSS Utilities | `clsx`, `tailwind-merge`, `class-variance-authority`, `tailwindcss-animate` | `^2.1.1`, `^2.5.5`, `^0.7.1`, `^1.0.7` | — |
| UI Primitives | `@radix-ui/react-*` (27 packages), `cmdk`, `sonner`, `vaul`, `input-otp`, `next-themes` | see `package.json` | — |
| Forms & Validation | `react-hook-form`, `@hookform/resolvers`, `zod` | `^7.54.1`, `^3.9.1`, `^3.24.1` | — |
| Date & Picker | `date-fns`, `react-day-picker` | `4.1.0`, `8.10.1` | `4.1.0`, `8.10.1` |
| Carousels & Charts | `embla-carousel-react`, `react-slick`, `slick-carousel`, `recharts`, `react-resizable-panels` | `8.5.1`, `^0.30.3`, `^1.8.1`, `2.15.0`, `^2.1.7` | — |
| Fonts | `next/font/google` (`Inter`, `Abril Fatface`) | bundled with `next` | — |

### Build Configuration Notes (`next.config.mjs`)
- `eslint.ignoreDuringBuilds: true`
- `typescript.ignoreBuildErrors: true`
- `images.unoptimized: true`
- `experimental`: `webpackBuildWorker`, `parallelServerBuildTraces`, `parallelServerCompiles` enabled.

---

## 3. Folder Structure

```text
.
├── app/
│   ├── layout.tsx              # Root layout: Inter font, SiteHeader, main (pt-20), SiteFooter
│   ├── globals.css             # Tailwind layers, CSS variables, utility/component classes
│   ├── icon.svg                # Favicon extracted from the SkillKwiz SVG logo icon
│   ├── loading.tsx             # Empty loading fallback (returns null)
│   ├── page.tsx                # Home page (/)
│   ├── about/page.tsx          # About Us page (/about)
│   ├── blog/page.tsx           # Blog page (/blog)
│   └── services/page.tsx       # Employee & Employer portal demo (/services)
├── components/
│   ├── site-header.tsx         # Fixed light header (h-20), SVG logo, desktop/mobile nav
│   ├── site-footer.tsx         # Footer with About, Quick Links, and Contact Info
│   ├── hero-banner.tsx         # 4-slide Home hero carousel (Abril Fatface, #823030)
│   ├── authenticate-skills-section.tsx  # 4-image staggered showcase + copy
│   ├── why-choose-section.tsx  # 3 value-proposition cards (Skill Library, Secure Testing, Flexible Pricing)
│   ├── testimonials-section.tsx# Auto-rotating client testimonial carousel
│   ├── login-section.tsx       # Home Sign In / Sign Up card with /images/signin.jpg
│   ├── login-form.tsx          # Portal login form on /services (Employee / Employer toggle)
│   ├── employee-registeration.tsx       # Employee registration form (front-end demo)
│   ├── schedule-assessment.tsx # Assessment scheduler + Thank-You modal popup
│   ├── employer-registeration.tsx       # Employer registration form (front-end demo)
│   ├── employer-profile.tsx    # Static employer profile card
│   ├── employer-assessment-request.tsx  # Assessment request form (front-end demo)
│   ├── employer-candidate-list.tsx      # Candidate cards + View Report PDF downloads
│   ├── success-message.tsx     # Reusable registration confirmation panel
│   ├── banner.tsx              # Unused legacy banner component (contains placeholder.svg)
│   ├── letter-carousel.tsx     # Unused legacy carousel component
│   ├── theme-provider.tsx      # Theme wrapper component
│   └── ui/                     # 50 shadcn/ui (Radix) primitive components
├── hooks/                      # use-mobile.tsx, use-toast.ts
├── lib/                        # utils.ts (cn helper)
├── contexts/                   # Empty directory
├── styles/                     # Secondary globals.css
├── public/
│   ├── images/
│   │   ├── skillkwiz-logo.svg  # Tightly cropped vector logo (icon + wordmark + tagline)
│   │   ├── signin.jpg          # Exact copy of reference/signin.jpg (4076×2712)
│   │   ├── logo.png            # Legacy icon-only PNG
│   │   ├── homepage/           # Section assets, GIFs, video, optimized Carousel/*-opt.jpg
│   │   ├── aboutpage/          # about_video.mp4, about_video_poster.jpg, team & CEO images
│   │   ├── blogpage/           # Blog card images (1.png–8.png)
│   │   └── servicespage/       # Service page image assets
│   ├── pdfs/                   # 3 dummy blog PDFs + 4 dummy candidate report PDFs
│   └── placeholder*.{png,jpg,svg}
├── reference/                  # Reference screenshots (image.png–image (12).png), Logo Information.txt,
│                               # SVG File- logo.svg, and signin.jpg
├── package.json
├── package-lock.json           # Full npm lockfile
├── pnpm-lock.yaml              # Minimal 92-byte stub
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── postcss.config.mjs
```

---

## 4. Pages and Features

| Route | File | Features |
|---|---|---|
| `/` | `app/page.tsx` | 4-slide `HeroBanner` (arrows, dot indicators, hover-pausing autoplay), yellow tagline ribbon, `AuthenticateSkillsSection` (4 visible images + copy), `WhyChooseSection` (3 gently fanned cards on desktop, stacked on mobile), `TestimonialsSection` (5-item rotating carousel), `LoginSection` (Sign In / Sign Up tabs, validation, `/images/signin.jpg`, social buttons). |
| `/about` | `app/about/page.tsx` | Video hero (`banner_video.mp4`), Vision/Mission/Purpose hover cards, *"Who We Are ?"* section with 3 floating team images, CEO bio (`Venugopal.png`), and HTML5 video player (`about_video.mp4`, 1920×1080, 162.5s) with real frame poster (`about_video_poster.jpg`). |
| `/blog` | `app/blog/page.tsx` | 3 featured blog cards whose blue subtitle links download dummy PDFs from `/pdfs/`, plus 2 secondary cards and 6 knowledge article rows (static text). |
| `/services` | `app/services/page.tsx` | Front-end portal demo. Login screen toggles between **Employee** (`EmployeeRegistration` → `SuccessMessage` → `ScheduleAssessment` with Thank-You modal) and **Employer** (`EmployerRegistration` → `SuccessMessage` → tabbed `EmployerProfile`, `EmployerAssessmentRequest`, `EmployerCandidateList` with PDF downloads). |
| `/icon.svg` | `app/icon.svg` | SVG favicon generated from the SkillKwiz logo icon. |

---

## 5. Setup

### Prerequisites
- **Node.js** `22.x` (verified with `v22.20.0`)
- **npm** `10.x` (verified with `10.9.3`)

### Commands

```bash
# Install dependencies (required due to peer dependency conflict; see Troubleshooting)
npm install --legacy-peer-deps

# Start local development server (uses Turbopack)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run lint
npm run lint
```

> **Tip:** If you switch between `npm run dev` (which uses `--turbopack`) and `npm run start`, delete `.next` and re-run `npm run build` first so stale Turbopack chunks do not cause `MODULE_NOT_FOUND` errors for `_document.js`.

---

## 6. Change Log

Statuses reflect only what is verified in the current workspace files and local production build checks:

| Area | Problem Before | Change Made | Files | Status |
|---|---|---|---|---|
| Logo and tagline missing from header | Dark-blue floating pill header showed icon-only `/images/logo.png` without wordmark or tagline. | Replaced with a full-width light fixed header (`h-20`, white background) displaying the cropped vector SVG logo (`icon` + `#69226F` `SkillKwiz` + black `How much do you know?`) and readable nav links; added SVG favicon. | `components/site-header.tsx`, `public/images/skillkwiz-logo.svg`, `app/icon.svg` | **Fixed** |
| Banner images hidden behind header | Fixed header overlapped the top of page content (`image (9)/(11)/(12).png`). | Added `pt-20` to `<main>` in root layout and placed `HeroBanner` below the header (`headerBottom: 80px`, `bannerTop: 80px`). | `app/layout.tsx`, `app/page.tsx`, `components/hero-banner.tsx` | **Fixed** |
| Banner text, font & 4 aligned slides | Local homepage had a video hero + `LetterCarousel` (`SKILL`/`QUIZ`/`LEARN`/`HIRE`) with cropped artwork; initial banner draft used sans-serif. | Built a 4-slide `HeroBanner` with `object-contain` uncropped `-opt.jpg` images, centered headlines, arrows, dots, and autoplay. Applied `Abril Fatface` (`400`) and `#823030` via `next/font/google`, using verbatim headlines extracted from the March 15, 2025 Wayback Machine archive of `skillkwiz.com` (`uag-css-11.css`). | `components/hero-banner.tsx`, `app/page.tsx`, `public/images/homepage/Carousel/*-opt.jpg` | **Partly fixed** *(live `skillkwiz.com` returns `NXDOMAIN`, so text/styling could only be matched against the 2025-03-15 archive, not a live site)* |
| "Authenticate Skills" animation clipping images | Overlapping absolute-positioned cards hid rear images; invalid Tailwind `rotate-9` class. | Replaced with a responsive 2-image / center-text / 2-image grid using Framer Motion scroll and hover animations so all 4 images are visible without clipping. | `components/authenticate-skills-section.tsx` | **Fixed** |
| Value proposition cards overlapping & unreadable | `-25deg` / `+25deg` absolute cards overlapped behind `Secure Testing` and were clipped. | Replaced with a responsive 3-column grid (gently fanned on desktop, straight on hover/focus, stacked on mobile) so `Skill Library`, `Secure Testing`, and `Flexible Pricing` are readable in full. Added `whitespace-nowrap` on `SkillKwiz ?`. | `components/why-choose-section.tsx` | **Fixed** |
| Video showing placeholder instead of real thumbnail | `<video poster>` pointed to faded screenshot `/images/aboutpage/about_video.png` with a baked-in play icon. | Verified `about_video.mp4` plays cleanly (`1920×1080`, `162.5s`), extracted a real frame to `about_video_poster.jpg`, updated `poster` and `preload="metadata"`, and added `playsInline`. | `app/about/page.tsx`, `public/images/aboutpage/about_video_poster.jpg` | **Fixed** |
| No Sign Up option & side image replaced with `signin.jpg` | Only Sign In existed on the home login card, alongside the "SKILL ASSESSMENT LIBRARY" icon panel. | Added a Sign In / Sign Up tab toggle with Full Name, Email, Password, and Confirm Password fields plus client-side validation; copied `reference/signin.jpg` verbatim to `public/images/signin.jpg` and displayed it in the left panel. | `components/login-section.tsx`, `public/images/signin.jpg` | **Fixed** *(front-end only; see Known Limitations)* |
| Image ratio differing between Sign In and Sign Up | Taller Sign Up form stretched the image column when switching tabs. | Locked desktop card height (`md:h-[488px]`) and set `aspect-square md:aspect-auto md:h-full` with `object-cover object-center` on both tabs; tightened Sign Up spacing and enabled `overflow-y-auto` + `my-auto` on the form column only. Verified `488 × 488` at `1366` and `1920` px and `328 × 328` at `360` px on both tabs (including when validation errors appear). | `components/login-section.tsx` | **Fixed** |
| Social login icons & "Forget Password?" wording | Broken inline Google `+` icon, typo `"Forget Password?"`, and `"Sign in to Skill Kwiz"` spacing. | Replaced Google and Apple icons with clean inline SVGs, changed `"Forget Password?"` to `"Forgot Password?"` with an inline notice, and fixed `"Sign in to SkillKwiz"`. | `components/login-section.tsx` | **Fixed** |
| Large gaps around "Who We Are" | Excessive vertical padding around *"Who We Are ?"* and oversized uncontained floating images (which also overflowed at `768px`). | Reduced padding to `py-6 sm:py-8`, reduced Features card height, and constrained the 3 team images in a responsive `grid-cols-3` container. | `app/about/page.tsx` | **Fixed** |
| Blue blog links not downloading a file | Blue subtitles on the 3 featured blog cards were non-clickable `<p>` tags. | Generated 3 dummy PDFs in `public/pdfs/` and converted the 3 blue subtitle labels into `<a download>` links (verified HTTP `200`, `application/pdf`). | `app/blog/page.tsx`, `public/pdfs/why-upskilling-matters-2025.pdf`, `public/pdfs/psychology-behind-gamification.pdf`, `public/pdfs/soft-skills-vs-hard-skills.pdf` | **Fixed** |
| Blank thank-you popup | Reference live popup showed only a `Close` button; local `ScheduleAssessment` had no submit handler or popup. | Added an accessible modal (`role="dialog"`, Escape & backdrop dismiss) showing a check icon, **Thank You!** heading, confirmation message naming the selected employer, and a working **Close** button. Fixed `"SkillKwizz"` → `"SkillKwiz"` and `"skin"` → `"skill"` in the intro copy. | `components/schedule-assessment.tsx` | **Fixed** |
| "View Report" not downloading a file (& brand typo) | Candidate cards used `"SkillKwizz"` (double `z`) and `View Report` buttons had no action. | Fixed `"SkillKwizz"` → `"SkillKwiz"` on all 4 cards, generated 4 dummy PDF reports in `public/pdfs/`, wired `View Report` to `<a download>` (HTTP `200`, `application/pdf`), and made the search/filter layout mobile-responsive. | `components/employer-candidate-list.tsx`, `public/pdfs/*-report.pdf` | **Fixed** |

*Additional 404 fixes verified locally:* replaced missing `/images/background.png` in `app/services/page.tsx` with `/images/homepage/why_choose_banner_2.png`, and missing `/images/profile-pic.png` in `components/employer-profile.tsx` with `/placeholder-user.jpg`.

---

## 7. Troubleshooting

### `npm install` fails with `ERESOLVE`

Running plain `npm install` fails because `react-day-picker@8.10.1` declares peer dependencies incompatible with `date-fns@4.1.0` and `react@^19`:

```text
npm error code ERESOLVE
npm error ERESOLVE could not resolve
npm error
npm error While resolving: react-day-picker@8.10.1
npm error Found: date-fns@4.1.0
npm error Could not resolve dependency:
npm error peer date-fns@"^2.28.0 || ^3.0.0" from react-day-picker@8.10.1
npm error Conflicting peer dependency: date-fns@3.6.0
```

`node_modules/react-day-picker/package.json` also specifies:

```json
"peerDependencies": {
  "date-fns": "^2.28.0 || ^3.0.0",
  "react": "^16.8.0 || ^17.0.0 || ^18.0.0"
}
```

- **Local workaround:** run `npm install --legacy-peer-deps`.
- **`.npmrc` status:** **No `.npmrc` file exists** in the project root, so `legacy-peer-deps=true` is **not** set automatically. Fresh environments (including CI/Vercel) must either pass `--legacy-peer-deps` in the install command or add an `.npmrc` file with `legacy-peer-deps=true` (or upgrade `react-day-picker` / align `date-fns` and `react`).

---

## 8. Deployment (Vercel)

No deployment was run from this workspace. To deploy to Vercel:

1. Push the project to a Git repository (GitHub, GitLab, or Bitbucket) — note there is currently no `.git` folder in this directory.
2. Import the repository in the Vercel dashboard (Framework Preset: **Next.js**).
3. Under **Build & Development Settings**, override **Install Command** to:
   ```bash
   npm install --legacy-peer-deps
   ```
   *(required while no `.npmrc` file exists and `react-day-picker@8.10.1` conflicts with `date-fns@4.1.0` / React 19).*
4. Keep **Build Command** as `npm run build` and **Output Directory** as default (`.next`).
5. Deploy and verify `/`, `/about`, `/blog`, `/services`, and `/pdfs/*.pdf`.

---

## 9. Known Limitations

- **Dummy PDF downloads:** All 3 blog PDFs and all 4 candidate report PDFs in `public/pdfs/` are auto-generated sample PDFs for demonstration, not real editorial content or live assessment reports.
- **Front-end-only authentication & forms:**
  - `components/login-section.tsx` (Sign In, Sign Up, Forgot Password, Google, and Apple buttons) performs client-side validation and shows demo status text only — no backend API, database, or OAuth is connected.
  - `components/login-form.tsx` on `/services` accepts any email/password and switches client state; its `Forgot Password?` and `Sign Up` links are `href="#"`.
  - Registration (`employee-registeration.tsx`, `employer-registeration.tsx`), OTP buttons, file uploads, `employer-assessment-request.tsx`, and `schedule-assessment.tsx` do not persist or submit data to a server.
- **Static employer data:** `employer-profile.tsx` and `employer-candidate-list.tsx` use hardcoded sample data; the candidate search bar and filter checkboxes are not wired to filter the list.
- **Hardcoded / duplicate UI labels in `schedule-assessment.tsx`:** Two employer buttons are labelled `"Facebook"`, two dropdown labels read `"Select Testing Centre"`, and the info box always displays the `"Microsoft has authorized you..."` message regardless of which employer is selected.
- **Dead footer links:** `components/site-footer.tsx` links to `/contact`, `/sales`, `/resources`, and `/investors`, which have no matching routes in `app/`.
- **Live reference site unavailable:** `https://skillkwiz.com/` and `https://www.skillkwiz.com/` currently return `NXDOMAIN`; banner copy and styling were matched against the March 15, 2025 Wayback Machine snapshot.
- **Build checks suppressed:** `next.config.mjs` skips TypeScript and ESLint errors during `next build`.
- **Unused legacy files:** `components/banner.tsx`, `components/letter-carousel.tsx`, `public/images/homepage/login-panel.jpg`, `public/images/aboutpage/about_video.png`, original unoptimized Carousel images (alongside `*-opt.jpg`), and `public/images/logo.png` remain on disk.

---

## 10. Security

### Installed Core Versions
- **`next`:** `15.2.4`
- **`react`:** `19.1.0`
- **`react-dom`:** `19.1.0`

### Critical Alert: Next.js `15.2.4`
> **WARNING:** This project still has **`next@15.2.4`** installed. `npm audit` flags `next` as **critical**, including **unauthenticated Remote Code Execution (RCE)** advisories (such as React Flight protocol RCE `GHSA-9qr9-h5gf-34mp`, Windows-hosted server RCE `GHSA-p293-qw3h-jr36`, and Image Optimization API RCE advisories `GHSA-2xp9-vwfh-vxw4` / `GHSA-2464-fhr4-w9xw`), plus SSRF, cache poisoning, XSS, and DoS advisories.
>
> `npm audit` reports a fix available via upgrading `next` to **`15.5.31`** (or newer patched release) using `npm audit fix --force` or explicitly updating `package.json`. Test thoroughly before deploying to production.

### `npm audit` Summary
From `npm audit --json` against the current `package-lock.json` / `node_modules`:

| Severity | Count |
|---|---|
| Critical | **2** |
| High | **11** |
| Moderate | **3** |
| Low | `0` |
| Info | `0` |
| **Total** | **16** |

Affected packages reported by `npm audit`:
- **Critical (2):** `next` (fix reported as `next@15.5.31`), `cross-spawn` (`7.0.0 - 7.1.0`, Windows command/argument injection)
- **High (11):** `brace-expansion`, `browserslist`, `glob`, `lodash`, `minimatch`, `nanoid`, `picomatch`, `postcss`, `sharp`, `source-map-js`, `zod`
- **Moderate (3):** `postcss-selector-parser`, `semver`, `yaml`

*(This README intentionally omits any passwords, API keys, tokens, or account login identifiers.)*
