# Final Recommendations

Kickoff recommendations that challenge assumptions and favour long-term product quality over speed.

## 1. The game is the validator, not the canvas

The hardest part of this project is semantic validation with partial credit—not rendering bars on a screen. Invest testing and design effort in the domain layer and validator plugins before polishing animations or reward systems.

**Assumption challenged:** "We need Phaser working first."
**Recommendation:** Domain reducer and validator fixtures should lead; Phaser follows in Sprint 1.

## 2. Local-first is correct—do not add Supabase early

Cloud save feels like a standard feature, but it introduces children's-data obligations, account friction, and testing complexity before we know if children enjoy building models.

**Assumption challenged:** "Supabase is in the stack, so we should wire it up in Sprint 0."
**Recommendation:** Keep the `ProgressRepository` interface; implement localStorage in Sprint 2 when progression exists.

## 3. One problem family until playtest confirms the loop

Equal groups / total is the right first concept: it requires bars, snapping, and grouping—enough to stress the architecture without needing dividers, brackets, or fractions.

**Assumption challenged:** "We should support multiple model types early to prove flexibility."
**Recommendation:** Prove the full loop with one family. Add part-whole in Sprint 3 only after Sprint 1–2 are stable.

## 4. Keyboard accessibility is not optional polish

Model drawing is inherently visual, but children with motor difficulties and screen-reader users need React-side controls for every core action (add bar, resize, move, delete, submit).

**Assumption challenged:** "Canvas drag is the primary interaction; keyboard can come later."
**Recommendation:** Ship keyboard alternatives in Sprint 1 alongside mouse/touch.

## 5. Hints must scaffold, never answer

Ghost Builder is a signature mechanic, but a hint that reveals the full model teaches nothing. The hint system should select the earliest unmet prerequisite constraint and reveal one construction step.

**Assumption challenged:** "Show the correct model when the child is stuck."
**Recommendation:** One next step only; child must recreate it. Developer Mode can show the full model for debugging.

## 6. Data-driven content from day one

Hardcoding the first problem in React will tempt us to hardcode the second, third, and tenth. Every level must be JSON from the first playable lesson.

**Assumption challenged:** "We'll extract to data later."
**Recommendation:** Fixture level in `content/levels/` from Sprint 0; UI loads it through the content loader.

## 7. Defer the reward economy entirely

XP, stars, coins, and leaderboards are motivating but distract from the core question: do children understand model drawing better after playing?

**Assumption challenged:** "Kids need rewards to stay engaged."
**Recommendation:** Measure engagement through replay and playtest observation first. Add rewards in Version 1 only if retention data supports it.

## 8. Sprint 0 should not pretend to be playable

The empty board is intentional. Sprint 0 establishes contracts and tooling. Gameplay begins in Sprint 1. Mixing the two creates false progress.

**Assumption challenged:** "We should show something interactive immediately."
**Recommendation:** Display the fixture level's problem text on the board screen; interactions arrive in Sprint 1.

## 9. Documentation lives in `docs/`, not the root

Multiple governing documents reference root-level filenames (`PROJECT.md`, `ARCHITECTURE.md`). The `docs/` folder is cleaner and already in use.

**Recommendation:** Treat `docs/` as canonical. Update governing doc references over time; do not duplicate files.

## 10. Child playtest early, not late

The roadmap schedules hardening in Sprint 4, but the first child observation should happen as soon as Sprint 1 is stable. Late playtests risk expensive rework.

**Recommendation:** Run an informal child observation after Sprint 1. Document findings even if informal.

## Decisions difficult to change later

Lock these in now:

- Domain-first TypeScript architecture
- React shell + Phaser board boundary
- Semantic validation (not pixel comparison)
- Data-driven level JSON with Zod validation
- `ProgressRepository` interface
- Strict TypeScript + CI quality gate

## Decisions safe to defer

- Global state library (Zustand/Redux)
- Supabase schema and auth
- Visual level editor
- Custom art and audio pipeline
- Analytics SDK
- Reward economy
- AI features

## First implementation sprint

**Sprint 1 — First playable learning loop: equal groups** (see `docs/roadmap.md`).

Sprint 0 must be complete first. Its definition of done:

> A clean clone installs, type-checks, lints, tests, builds, and deploys a preview; the board loads at desktop and mobile widths; domain/content fixtures have unit tests.

Once Sprint 0 is green, Sprint 1 delivers the first vertical slice a child can actually play.
