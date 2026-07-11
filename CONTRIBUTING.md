# Contributing to Model Builder

## Prerequisites

- Node.js 22+
- npm 10+

## Setup

```sh
git clone <repository-url>
cd make_model_fun
npm install
npx playwright install chromium
npm run dev
```

## Quality gate

Run before every commit:

```sh
npm run check
npm run test:e2e
```

`npm run check` runs formatting, linting, unit tests, TypeScript, and the production build.

## Project structure

See `docs/architecture.md` for module responsibilities and `docs/kickoff/repository_foundation.md` for branching and CI conventions.

## Branching

- `main` — always deployable
- `feature/*` — sprint or feature work
- `fix/*` — bug fixes
- `docs/*` — documentation-only changes

Open a pull request when your branch meets the sprint definition of done in `docs/roadmap.md`.

## Code standards

- TypeScript strict mode
- React functional components
- Framework-independent domain logic in `src/game/domain/`
- No Phaser or React imports in domain code
- Small files; prefer composition over inheritance
- Meaningful names; comments only for non-obvious logic

## Testing

| Layer     | Tool                     | When to add                                              |
| --------- | ------------------------ | -------------------------------------------------------- |
| Unit      | Vitest                   | Domain reducer, validators, content parsing, persistence |
| Component | Vitest + Testing Library | UI feedback, keyboard controls, accessibility            |
| E2E       | Playwright               | User journeys across the playable loop                   |

See `docs/testing.md` for the manual checklist.

## Documentation

Update docs when you change architecture, add a dependency, or make a hard-to-reverse decision:

- `docs/architecture.md` — structural changes
- `docs/decisions.md` — ADR for significant choices
- `docs/roadmap.md` — sprint status changes
- `docs/testing.md` — new test patterns

## Content authoring

Levels live in `content/levels/` as JSON files validated by `src/game/content/levelSchema.ts`. Do not hardcode problems in React components.

## Commit messages

Use clear, imperative messages:

```
feat(play): add bar resize interaction
fix(validation): recognise equal groups with three units
docs(roadmap): mark sprint 0 complete
test(domain): cover duplicate bar command
```

## Getting help

Refer to the governing documents:

- [Project vision](project.md)
- [Team workflow](ai_team.md)
- [Project contract](project_contract.md)
