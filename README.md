# Model Builder

An educational browser game for learning Singapore Primary School model drawing.

## Getting started

```sh
npm install
npx playwright install chromium
npm run dev
```

## Quality checks

```sh
npm run check
npm run test:e2e
```

`npm run check` runs formatting, linting, unit tests, TypeScript, and the production build.

## Documentation

### Governing documents

- [Project vision](docs/project.md)
- [Team workflow](docs/ai_team.md)
- [Project contract](docs/project_contract.md)

### Engineering

- [Architecture](docs/architecture.md)
- [Architecture decisions](docs/decisions.md)
- [Roadmap](docs/roadmap.md)
- [Testing guide](docs/testing.md)
- [Contributing](CONTRIBUTING.md)

### Kickoff (completed)

- [Project review](docs/kickoff/project_review.md)
- [Technology review](docs/kickoff/technology_review.md)
- [Risk assessment](docs/kickoff/risk_assessment.md)
- [Success criteria](docs/kickoff/success_criteria.md)
- [Repository foundation](docs/kickoff/repository_foundation.md)
- [Engineering workflow](docs/kickoff/engineering_workflow.md)
- [Final recommendations](docs/kickoff/recommendations.md)

## Current status

**Sprint 0 complete.** The repository has a deployable app shell, typed domain command/reducer contract, data-driven fixture level, CI pipeline, and kickoff documentation. Sprint 1 delivers the first playable equal-groups lesson.

## Deployment

Connect the repository to Vercel with build command `npm run build` and output directory `dist`. See `vercel.json` for SPA routing.
