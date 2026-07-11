# Testing Guide

## Automated checks

Run the complete quality gate before a commit:

```sh
npm run check
npm run test:e2e
```

`npm run check` runs formatting, linting, Vitest unit tests, TypeScript checks, and the production build. `npm run test:e2e` runs Playwright browser journeys. On a new machine, install the browser once:

```sh
npx playwright install chromium
```

## Test layers

- **Unit tests:** game-domain commands, invariants, validation, scoring, persistence migration, and level-schema parsing.
- **Component tests:** visible feedback, instructions, keyboard controls, and accessible roles.
- **End-to-end tests:** a player can open, construct, submit, get feedback, and resume a level at desktop and touch viewports.
- **Manual testing:** child-friendly comprehension, touch comfort, motion comfort, error recovery, and learning quality.

## Manual checklist for every playable slice

- Open the game at desktop and narrow mobile widths.
- Complete the expected path without developer tools.
- Try an incorrect and a partially correct action.
- Refresh during and after a level; verify the documented save behaviour.
- Use keyboard-only navigation and touch emulation.
- Check visible focus, readable text, contrast, and reduced-motion behaviour.
- Confirm that a hint advances understanding without disclosing the entire answer.
