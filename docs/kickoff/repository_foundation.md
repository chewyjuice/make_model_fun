# Repository Foundation

Recommendations for repository structure, tooling, and workflow before gameplay development begins.

## Repository structure

The canonical layout is defined in `docs/architecture.md`. Sprint 0 establishes the skeleton:

```text
src/
  app/                  bootstrap, global styles
  features/
    play/               level screen and session UI
    progression/        progress display (stub in Sprint 0)
    developer/          dev-only tools (stub, excluded from production)
  game/
    domain/             types, commands, reducer
    content/            schema, loader
    rendering/          Phaser integration (stub until Sprint 1)
    validation/         semantic validators (stub until Sprint 1)
    layout/             snapping helpers (stub until Sprint 1)
  components/           shared accessible React components (stub)
  services/               persistence interfaces
  test/                   test helpers
content/
  levels/                 versioned JSON level packs
public/
  assets/                 runtime-served assets (empty initially)
docs/                     governing and kickoff documents
tests/
  e2e/                    Playwright journeys
```

## GitHub settings

| Setting | Recommendation |
| --- | --- |
| Default branch | `main`, protected |
| Branch protection | Require PR and passing CI before merge to `main` |
| Squash merge | Preferred — keeps history readable for a solo/small team |
| Delete head branches | Enable after merge to reduce clutter |
| Dependabot | Enable for npm security updates (weekly) |
| Secret scanning | Enable — even though MVP has no secrets in repo |

## Branching strategy

```
main          ← always deployable; protected
feature/*     ← sprint work (e.g. feature/sprint-1-playable-loop)
fix/*         ← bug fixes
docs/*        ← documentation-only changes
```

- One feature branch per sprint or significant feature.
- Open a PR when the sprint's definition of done is met.
- Use Vercel preview deployments for manual testing before merge.

## Linting and formatting

| Tool | Config | Policy |
| --- | --- | --- |
| ESLint 10 | `eslint.config.js` | Zero warnings (`--max-warnings=0`) |
| Prettier 3 | `.prettierrc.json` | Enforced in CI via `format:check` |
| TypeScript 6 | `tsconfig.app.json` | Strict mode, `noUnusedLocals`, `noUnusedParameters` |

## CI/CD

| Stage | Tool | Trigger |
| --- | --- | --- |
| Quality gate | GitHub Actions | Every push and PR to `main` |
| Checks | `npm run check` | Format, lint, unit tests, TypeScript, production build |
| E2E | `npm run test:e2e` | Local and CI when Playwright browsers are installed |
| Preview deploy | Vercel | Every PR |
| Production deploy | Vercel | Merge to `main` |

## Testing configuration

| Layer | Tool | Location |
| --- | --- | --- |
| Unit + component | Vitest + Testing Library | `src/**/*.test.ts(x)` |
| E2E | Playwright | `tests/e2e/` |
| Fixtures | Golden model documents | `src/test/fixtures/` (added as validators grow) |

## Development tooling

| Tool | Purpose |
| --- | --- |
| Vite 8 | Dev server and production bundler |
| `npm run dev` | Local development |
| `npm run check` | Full quality gate before commit |
| `npm run test:watch` | Iterative unit test development |
| `.env.example` | Documents future Supabase public config pattern |

## Environment and secrets

- Never commit `.env.local` or service-role keys.
- MVP requires no environment variables.
- When Supabase is introduced, only public anon keys go in client env; service-role keys stay server-side only.

## Deployment (Vercel)

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm ci`
- `vercel.json` included for SPA routing fallback

## Pre-gameplay checklist

Before starting Sprint 1:

- [x] Vite + React + TypeScript scaffold
- [x] ESLint + Prettier + strict TypeScript
- [x] Vitest + Playwright configured
- [x] GitHub Actions CI
- [x] Domain types, commands, and reducer contract
- [x] Content schema and one fixture level
- [x] Architecture, roadmap, decisions, testing, and kickoff docs
- [x] CONTRIBUTING.md
- [ ] Vercel project connected (manual step by Product Sponsor)
- [ ] Branch protection enabled on GitHub (manual step)
