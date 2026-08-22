# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Package manager is pnpm (see `pnpm-lock.yaml`); npm/yarn lockfiles are not present.

```bash
pnpm dev      # start dev server on http://localhost:3000
pnpm build    # production build
pnpm start    # run the production build
pnpm lint     # eslint (flat config, next/core-web-vitals + next/typescript)
```

There is no test suite configured (no jest/vitest/playwright config or `test` script).

Requires a `.env.local` (gitignored) with:

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_API_IMGBB_KEY=...   # optional, only needed for image uploads in the admin project form
```

These are the standard Firebase web config values (not secret — safe to expose client-side; access is controlled by Firestore security rules + Firebase Auth, not by hiding this config). `NEXT_PUBLIC_ADMIN_EMAIL` / `NEXT_PUBLIC_ADMIN_PASSWORD` / `NEXT_PUBLIC_API_BASE_URL` (used by earlier iterations of this app — localStorage-based fake auth, then the old Express backend) are no longer read anywhere.

`scripts/seed-firestore.mjs` is a one-off script (`node scripts/seed-firestore.mjs <admin-email> <admin-password>` — Firestore rules require auth for writes) that pushes the current default content/projects into Firestore. It was run once to initialize the project; re-run it only if you need to reset Firestore back to the code's defaults (it overwrites `content/profile`, `content/research`, and the `projects` collection). Its `defaultProfile.socialLinks` must stay in sync with `src/data/profile.ts`'s array-of-`{platform,url}` shape.

## Architecture

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4. Path alias `@/*` → `src/*`.

### Route groups

- `src/app/(main)/` — the public site: `page.tsx` composes the single-page portfolio (Banner, Research Experience, About/Service, Skills, Education/Experience, Awards & Leadership, Projects, Creative Work, Contact — all under `src/components/common/home/`), plus `demo/[id]/page.tsx` for a project detail/demo view.
- `src/app/(admin)/admin/` — the admin dashboard: overview (`page.tsx`, shows live Projects/Research counts + quick links), `content/` (site-content editor), `projects/`, `messages/`. Shares a layout (`(admin)/layout.tsx`) that renders `Sidebar` + `AdminHeader`. (There used to be an `orders/` page — leftover e-commerce-template content, unrelated to a personal portfolio — it was removed along with the "Softvisionix" placeholder branding in `Sidebar`/`AdminHeader`, which now render the real `profile.initials`/`firstName`/`lastName`.)
- `src/app/login/page.tsx` — the one non-grouped route, the admin login form.

### Auth model — Firebase Authentication

`login/page.tsx` calls `signInWithEmailAndPassword` (`firebase/auth`) against the project's Firebase Auth users (managed in the Firebase console, not in this codebase). `(admin)/layout.tsx` guards every admin route via `onAuthStateChanged`, redirecting to `/login` when there's no signed-in user. `AdminHeader`/`Sidebar` logout buttons call `signOut(auth)`. There is exactly one admin user expected (created manually in the Firebase console); Firestore rules (see below) key off "signed in at all," not a specific UID, so don't add more Firebase Auth users unless they should also have admin access.

### Content data — Firestore-backed, edited live from `/admin/content`

This site is frontend-only (no custom server), but content is **not** static — it's stored in Cloud Firestore and editable by the signed-in admin from any device, with changes visible to every visitor immediately (no rebuild/redeploy needed):

- `src/lib/firebase.ts` initializes the Firebase app/`auth`/`db` from `NEXT_PUBLIC_FIREBASE_*` env vars.
- `src/data/profile.ts` / `src/data/research.ts` / `src/data/projects.ts` now export **defaults only** (`defaultProfile`, `defaultResearch`, `defaultProjects`) plus their TS types — used as the Firestore fallback before data loads and as the seed script's source of truth. Nothing imports these as live data directly anymore (except `src/app/layout.tsx`, see below).
- `src/lib/contentStore.ts` — `getProfile`/`updateProfile` (Firestore doc `content/profile`) and `getResearch`/`updateResearch` (doc `content/research`, field `items`).
- `src/lib/projectsStore.ts` — CRUD against the `projects` Firestore collection (each project is a doc; doc id = `Project._id`).
- `src/hooks/useProfile.ts` / `useResearch.ts` — client hooks that start at the default value (SSR/hydration-safe) and swap in the Firestore value once it loads on mount. All public components (`Banner`, `Footer`, `Navbar`, `AboutService`, `EducationalAndExperience`, `ResearchExperience`, `ContactUs`) call these hooks instead of importing static data.
- `src/app/(admin)/admin/content/page.tsx` — the one admin page that edits *everything* profile/research-related (hero, about, education, experience, contact, social links, CV link, top skills, footer, research items) via one big form, saved with `updateProfile`/`updateResearch`.
- `profile.socialLinks` is `{ platform: string; url: string }[]`, not a fixed set of keys — the admin can add/remove any platform (Codeforces, LeetCode, Twitter, etc.) from `/admin/content`. `src/lib/socialIcons.tsx`'s `getSocialIcon(platform)` maps a platform name (case-insensitive) to an icon + Tailwind color, falling back to a generic `Globe` icon for unrecognized platforms — `Banner`/`Footer` both render via this instead of hardcoding specific platforms.
- **Known limitation:** `src/app/layout.tsx`'s page `<title>`/meta description come from `defaultProfile.metadata` (static, code-only) — Next.js resolves `<head>` metadata server-side before any client Firestore fetch runs, so this one field is not admin-editable without adding server-side data fetching. Don't wire the admin form to it without discussing the tradeoff (would need a server-rendered fetch, e.g. via the Firebase Admin SDK in a server component).
- The admin dashboard overview (`(admin)/admin/page.tsx`) and the orders/messages admin pages still render hardcoded arrays defined inline in each page (stats, recent orders, top products) — intentionally static/mock, not wired to Firestore.
- `uploadImageToImgbb` (`src/utils/imageUpload.ts`) uploads project images directly to the third-party imgbb API from the browser (`NEXT_PUBLIC_API_IMGBB_KEY`) — unrelated to Firestore, unchanged.

Firestore security rules (set in the Firebase console, not in this repo) allow public read and require `request.auth != null` for writes on both `content/*` and `projects/*`.

### Other notable pieces

- `src/provider/providers.tsx` — wraps the app in `next-themes` (`ThemeProvider`, class-based, light default, no system preference).
- UI primitives come from shadcn (`components.json` present) under `src/components/ui/`; icons from both `lucide-react` and `react-icons`; motion via `framer-motion`/`gsap`; carousels via `swiper`.
- Typography: `Inter` (body, via `next/font/google` in `src/app/layout.tsx`) paired with `Lora` (serif, `--font-lora` CSS variable) for all `h1`–`h4` elements sitewide (rule lives in `globals.css`'s `@layer base`, mapped through the `--font-heading` theme token) — a scholarly serif/sans pairing rather than one font everywhere. Base font size is bumped to `17px` on `html`/`body` (also in `globals.css`) since Tailwind's `text-*` utilities are rem-based and scale off that root size — don't reset it back to browser default without checking whether that was intentional.
- Global `cursor: pointer` on `button`/`a`/`[role=button]`/`select` lives in `globals.css`'s `@layer base` (browsers don't apply pointer to `<button>` by default). A few custom clickable non-button elements (e.g. the project-view modal backdrop in `admin/projects/page.tsx`) get `cursor-pointer` added explicitly. Invisible click-outside-to-close overlays (mobile nav/sidebar backdrops, the admin profile dropdown backdrop) intentionally do NOT get a pointer cursor — not a designed clickable affordance.
- Section order on the homepage is admin-editable: `profile.sectionOrder: string[]` (keys: `research`, `about`, `skills`, `experience`, `awards`, `projects`, `creative-work`, `contact`) drives `src/components/common/home/DynamicSections.tsx`, which looks each key up in `src/components/common/home/sectionRegistry.tsx` and renders in that order. `(main)/page.tsx` is just `<Banner /><DynamicSections />` — Hero always first, Footer always last (from `(main)/layout.tsx`), everything else reorderable. The admin drag-and-drop UI is `/admin/sections` (native HTML5 drag-and-drop, no library) saving via `updateProfile({ sectionOrder })`. Adding a new home section means registering it in `sectionRegistry.tsx` and `defaultSectionOrder`, not editing `page.tsx`.
- `src/components/common/ScrollToTop.tsx` — floating back-to-top button, mounted once in `(main)/layout.tsx` (not in admin). Appears after `window.scrollY > 400`.
- Creative Work has a video carousel (`src/components/common/home/VideoCarousel.tsx`) driven by `profile.creativeWork.videos: {title, youtubeUrl}[]`, admin-editable from `/admin/content`. `src/lib/youtube.ts`'s `getYouTubeEmbedUrl` normalizes `youtu.be`/`watch?v=`/`shorts` URLs into an embeddable `youtube.com/embed/...` URL; returns `null` for anything it can't parse, which the carousel renders as an "Invalid video link" placeholder rather than crashing.
- `src/components/common/SectionHeading.tsx` — the shared eyebrow/title/underline/subtitle header used by every home section (About, Skills, Education/Experience, Research, Awards, Creative Work, Contact). `ProjectSection` keeps its own custom title (the squiggle-underlined "Projects" word) but still uses the same eyebrow label style inline — don't reintroduce duplicated header JSX in new sections, use `SectionHeading`.
