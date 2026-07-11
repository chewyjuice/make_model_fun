# Technology Review

Assessment of the proposed stack for Model Builder and recommended additions for the MVP.

## Stack verdict

**React + TypeScript + Phaser + Supabase + Vercel remains the right choice**, with two timing adjustments:

- **Supabase:** correct long-term, but deferred until after local-first MVP validation (ADR-001).
- **Phaser:** correct for the manipulation surface, but added as a dependency in Sprint 0 and integrated in Sprint 1.

## Core stack

### React 19

| | |
| --- | --- |
| **Why useful** | Accessible application UI, routing, forms, feedback panels, and keyboard alternatives to canvas interactions |
| **Alternatives** | Vue 3, Svelte, Solid |
| **Trade-offs** | React has the largest ecosystem and hiring familiarity; slightly more boilerplate than Svelte for small apps |
| **Recommendation** | **Keep React.** The app shell is mostly UI; React + Testing Library is the best-tested path for accessible component tests |

### TypeScript (strict)

| | |
| --- | --- |
| **Why useful** | Catches domain modelling errors early; essential for command/reducer contracts and content schemas |
| **Alternatives** | JavaScript with JSDoc, ReScript |
| **Trade-offs** | Slightly slower initial setup; pays off immediately in validation and content typing |
| **Recommendation** | **Keep strict TypeScript.** The domain layer must be framework-independent and strongly typed |

### Phaser 3

| | |
| --- | --- |
| **Why useful** | Purpose-built for pointer/touch drag, resize, snap previews, and animation on a canvas |
| **Alternatives** | PixiJS + custom interaction layer, pure React/SVG, Konva.js, native Canvas API |
| **Trade-offs** | Phaser adds ~1 MB gzipped; pure SVG/React struggles with performant multi-touch gestures and game-feel animation |
| **Recommendation** | **Keep Phaser for the board only.** React owns the shell; Phaser owns the manipulation surface. Do not render the full app in Phaser |

### Supabase (deferred)

| | |
| --- | --- |
| **Why useful** | Auth, PostgreSQL, row-level security, and realtime for cloud save, dashboards, and analytics later |
| **Alternatives** | Firebase, custom Node API + Postgres, Clerk + PlanetScale |
| **Trade-offs** | Supabase is excellent for a small team but introduces children's-data and privacy obligations when accounts are added |
| **Recommendation** | **Keep on the roadmap, defer integration.** Use a `ProgressRepository` interface with localStorage first |

### Vercel

| | |
| --- | --- |
| **Why useful** | Zero-config deployment for Vite SPAs, preview URLs per PR, edge CDN |
| **Alternatives** | Netlify, Cloudflare Pages, GitHub Pages |
| **Trade-offs** | Vercel free tier is sufficient for MVP; vendor coupling is low because the app is a static SPA |
| **Recommendation** | **Keep Vercel.** Connect after Sprint 0 CI is green |

## Testing stack

### Vitest

| | |
| --- | --- |
| **Why useful** | Fast unit and component tests; native Vite integration |
| **Alternatives** | Jest, Node test runner |
| **Trade-offs** | Jest has more plugins but slower cold starts with Vite |
| **Recommendation** | **Keep Vitest.** Primary investment: domain reducer, validators, content parsing |

### Playwright

| | |
| --- | --- |
| **Why useful** | Reliable E2E for drag, resize, touch emulation, and cross-browser checks |
| **Alternatives** | Cypress, WebDriverIO |
| **Trade-offs** | Playwright has excellent touch/viewport support; slightly heavier CI setup |
| **Recommendation** | **Keep Playwright.** Use stable board commands where raw drag automation is brittle |

## Recommended additions

### Zod (content schema)

| | |
| --- | --- |
| **Why useful** | Runtime validation of level JSON at load time; TypeScript type inference from schema |
| **Alternatives** | JSON Schema + Ajv, Valibot, hand-rolled guards |
| **Trade-offs** | Zod adds a small dependency; JSON Schema is better if non-developers edit schemas in isolation |
| **Recommendation** | **Adopt Zod now.** Already in use for `levelSchema`; extend as level structure grows |

### ESLint + Prettier

| | |
| --- | --- |
| **Why useful** | Consistent style and early bug detection across a long-running project |
| **Alternatives** | Biome (combined linter/formatter) |
| **Trade-offs** | Two tools vs one; ESLint+Prettier is the most familiar and well-documented |
| **Recommendation** | **Keep both.** Already configured; zero warnings policy in CI |

### GitHub Actions

| | |
| --- | --- |
| **Why useful** | Run `npm run check` on every PR; prevents broken main |
| **Alternatives** | Vercel CI only, CircleCI |
| **Trade-offs** | Minimal config needed for a SPA; Vercel alone does not run unit tests |
| **Recommendation** | **Keep GitHub Actions.** Add Playwright in CI when E2E suite is stable enough |

## Explicitly not recommended yet

| Tool | Why defer |
| --- | --- |
| Redux / Zustand | No demonstrated state-coordination pain; `useReducer` is sufficient |
| Tailwind CSS | Current CSS is small; introduce only if component volume justifies utility classes |
| JSON Schema files | Zod covers MVP; add separate schema files when non-developers author content |
| Storybook | One app shell and one board; add when component library grows |
| Sentry / analytics SDK | Privacy decisions unset; use typed no-op adapter first |
| Turborepo / monorepo | Single app; unnecessary complexity |

## Future considerations (post-MVP)

- **Supabase Auth** — when cloud save and parent dashboard are approved
- **OpenAI / local LLM API** — for adaptive hints and question generation, behind explicit consent
- **PWA service worker** — offline play after local-first save is proven
- **axe-core in CI** — automated accessibility regression checks after Sprint 4 hardening
