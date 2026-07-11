# Project Review

Kickoff review of the governing documents: `docs/project.md`, `docs/ai_team.md`, and `docs/project_contract.md`.

## Overall assessment

The vision, educational philosophy, and engineering expectations are strong and aligned. The documents clearly describe an educational game—not a quiz app—and emphasise long-term quality over speed. The main gaps are operational: how daily 15-minute sessions map to sprints, which documentation files are canonical, and a few areas where scope could delay the first playable loop.

## Missing information

| Gap | Why it matters | Recommendation |
| --- | --- | --- |
| No `PRODUCT.md` | `docs/ai_team.md` references it for documentation updates, but it does not exist | Create a lightweight `docs/product.md` when curriculum sequencing or release scope needs a single product reference; defer until Sprint 2 |
| No browser/device support matrix | Touch, keyboard, and screen-reader requirements are stated but target browsers are not | Define MVP support as latest Chrome, Safari, and Edge on desktop and mobile; test Firefox periodically |
| No content authoring workflow | Levels must be data-driven, but the author/reviewer process is undefined | Add a level-authoring guide in Sprint 2 when multiple levels exist |
| No privacy/children's-data policy | Analytics, cloud save, and accounts are future features but involve minors | Defer implementation; document a privacy decision gate before Supabase auth or telemetry |
| No visual design system | UX expectations are described in words, not tokens or components | Start with CSS custom properties in the app shell; introduce a formal design system only after Sprint 1 playtesting |
| No explicit curriculum mapping | Learning progression is listed, but not mapped to Singapore syllabus outcomes | Validate the Sprint 1–3 sequence with an educator before Sprint 3 breadth |

## Contradictions

### 1. Daily 15-minute sessions vs sprint-based delivery

- `docs/project.md` optimises for one 15-minute task per session.
- The kickoff brief optimises for multi-session sprints that deliver vertical slices.

**Resolution:** Treat sprints as the planning unit and sessions as the execution unit. Each sprint spans multiple 15-minute sessions. Every session still produces something visible and testable, but "done" is defined at sprint level.

### 2. Documentation file names and locations

- `docs/project.md` says "document decisions in ARCHITECTURE.md".
- `docs/ai_team.md` lists `PROJECT.md`, `ARCHITECTURE.md`, `ROADMAP.md` at the root.
- The repository uses `docs/` with lowercase filenames.

**Resolution:** Standardise on `docs/` as the documentation home. Update references in governing docs during the next documentation pass. Do not duplicate files at the repository root.

### 3. "Never jump too far ahead" vs rich long-term vision

- `docs/project.md` warns against jumping ahead, while also describing rewards, AI, dashboards, and multiplayer.

**Resolution:** Keep the long-term vision in `docs/project.md` as motivation, but treat `docs/roadmap.md` as the enforcement mechanism. Classify every new idea as MVP, v1.1, future, or nice-to-have before work begins.

### 4. Developer Mode must never ship vs need for production debugging

- `docs/project.md` requires Developer Mode but excludes it from production builds.

**Resolution:** Gate developer features behind `import.meta.env.DEV` and a compile-time flag. Strip developer routes from production bundles via tree-shaking and separate entry boundaries.

## Risks (documentation-level)

These are process and scope risks identified during review. The top five engineering risks are documented separately in `docs/kickoff/risk_assessment.md`.

- Scope creep from reward systems, AI, and social features before the core loop is validated.
- Accessibility treated as a late polish item rather than a core construction requirement.
- Content quality becoming a bottleneck once multiple problem types exist.
- Validation complexity growing faster than the domain model can support.
- Documentation drift as the codebase grows faster than the docs folder.

## Opportunities to simplify

1. **Defer Supabase entirely until post-MVP** — already accepted in ADR-001; keep it that way.
2. **Start with one problem family** — equal groups / total only in Sprint 1; resist adding comparison or fractions early.
3. **Use Zod for content schema** — one library for runtime validation of level JSON; avoids maintaining parallel JSON Schema files initially.
4. **Skip a global state library** — `useReducer` plus domain commands is sufficient until proven otherwise.
5. **Primitive Phaser shapes first** — no custom art pipeline until gameplay feels good.
6. **Local-only progress for MVP** — simpler testing, no account friction for children.

## Long-term maintenance concerns

| Concern | Mitigation |
| --- | --- |
| Validation plugins per concept | Keep validators small, data-driven, and colocated with content types; maintain golden fixture corpus per level family |
| Phaser/React boundary drift | Enforce one-directional flow: Phaser emits intents, domain reducer mutates, React/Phaser receive view-model |
| Content schema evolution | Version level files; migrate or reject invalid content at load time with clear errors |
| Dependency upgrades | Pin major versions; run `npm run check` in CI on every PR |
| Educational accuracy | Review new level packs with a human before release; never rely solely on AI-generated questions in MVP |
| Bundle size growth | Lazy-load Phaser and level packs; audit dependencies when adding libraries |

## Recommended improvements before implementation

1. Adopt the sprint + session model described above and reflect it in session summaries.
2. Standardise documentation paths under `docs/` and link from `README.md`.
3. Add explicit success criteria (`docs/kickoff/success_criteria.md`) so "done" is measurable at each milestone.
4. Keep the first playable loop ruthlessly small: one lesson, bars only, one validator, local save.
5. Schedule the first child playtest as soon as Sprint 1 is stable—not after MVP hardening.
