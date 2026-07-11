# Model Builder Roadmap

## Planning approach

Each sprint is a complete vertical slice, but is delivered through short, focused sessions compatible with the project’s 15-minute working window. A sprint ends only when its slice is stable, documented, and manually testable. Complexity is relative: **S** (small), **M** (medium), **L** (large).

Current milestone: **Technical foundation**. Overall product progress: **Sprint 0 complete; gameplay begins Sprint 1**.

## Sprint 0 — Foundation and playable-board contract ✅

**Status:** Complete

**Goal:** Establish a deployable React/TypeScript application shell and the typed game-domain boundary without introducing gameplay rules.

**Deliverables**

- Vite React TypeScript project, strict checks, formatting, linting, test harness, and deployment preview.
- App shell and accessible empty board screen.
- Typed model document, command/reducer contract, content schema, and one fixture level (not yet playable).
- Architecture, decisions, testing, contribution, and README documentation.

**Dependencies:** Product decision on initial browser support; GitHub repository access.

**Risks:** Tooling setup can become a distraction; keep the board non-interactive and defer Supabase.

**Complexity:** M

**Definition of done:** A clean clone installs, type-checks, lints, tests, builds, and deploys a preview; the board loads at desktop and mobile widths; domain/content fixtures have unit tests.

## Sprint 1 — First playable learning loop: equal groups

**Goal:** A child can solve one equal-groups/total model-drawing problem by creating and arranging bars, submit it, and receive constructive feedback.

**Deliverables**

- One polished, data-authored lesson and instructions.
- Add, drag, resize, duplicate, delete, and basic snap interactions for bars.
- Semantic validation with at least one partial-credit state and one next-step hint.
- Clear success/retry feedback, local draft persistence, and basic accessibility alternatives.
- Unit, component, E2E, and manual test checklist.

**Dependencies:** Sprint 0.

**Risks:** Canvas interaction and structural validation can expand quickly; constrain the problem family and required tools.

**Complexity:** L

**Definition of done:** An unfamiliar adult can complete the lesson on mouse and touch emulation without explanation; invalid and partial models receive accurate non-punitive feedback; all automated checks pass.

## Sprint 2 — Guided practice and progression

**Goal:** Turn the single lesson into a replayable mini-learning path.

**Deliverables**

- Three to five content-authored equal-groups levels with varied wording/numbers.
- Ordered unlock/progression, completion persistence, replay, and progress display.
- Ghost Builder’s single next-step scaffold for this problem family.
- Content validation and a level-authoring guide.

**Dependencies:** Sprint 1 and initial educational review of the question set.

**Risks:** Content quality and misleading hints; validate with an educator/child before adding volume.

**Complexity:** M

**Definition of done:** Players can start, resume, replay, and complete the mini-path; all level files validate; hints never reveal the full model.

## Sprint 3 — Part-whole and comparison models

**Goal:** Demonstrate that the architecture supports a second learning concept without rewriting the first.

**Deliverables**

- Part-whole and simple comparison level packs.
- Dividers, brackets, labels, and semantic validators for the new relations.
- Misconception-aware partial feedback and model visual clarity improvements.
- Regression suite covering every released level type.

**Dependencies:** Sprint 2; product decision on exact primary-level curriculum sequence.

**Risks:** Tool clutter and a generic validator too early; unlock tools progressively and use narrow validator plugins.

**Complexity:** L

**Definition of done:** Both prior and new level families work through the same domain/persistence pipeline; no concept relies on pixel-perfect positioning.

## Sprint 4 — MVP hardening and child playtest

**Goal:** Make the core learning experience reliably usable and ready for a limited MVP release.

**Deliverables**

- Mobile/touch, keyboard, reduced-motion, colour-contrast, and error-recovery improvements.
- Loading/error/offline behaviour and production performance pass.
- Playtest protocol, observation capture template, and resolution of highest-severity findings.
- Privacy/analytics decision, basic approved event adapter if appropriate, and release checklist.

**Dependencies:** Sprint 3 and real child/adult playtest access.

**Risks:** Late usability findings may require rework; schedule the first playtest as soon as Sprint 1 is stable.

**Complexity:** M

**Definition of done:** The released learning path meets its accessibility and performance targets, has no known critical defects, and child-playtest findings have documented responses.

## Sprint 5 — Version 1 learning breadth

**Goal:** Expand the validated core into a coherent Primary 3–6 curriculum experience.

**Deliverables**

- Before/after, transfer, fraction, and selected multi-step problem families.
- Carefully earned tool unlocks, richer feedback, achievements/themes only where they reinforce learning.
- Content QA process and teacher/parent-facing progress summary exploration.

**Dependencies:** MVP retention/usability evidence and an educational content plan.

**Risks:** Curriculum breadth can outrun content QA; sequence releases by concept and measure understanding.

**Complexity:** L

**Definition of done:** Version 1 success criteria are met, and every introduced concept has validated content, hints, feedback, and regression coverage.

## Beyond Version 1 (intentionally deferred)

Cloud accounts and sync, dashboards, adaptive difficulty, AI-generated content/hints, Model Detective, daily challenges, social features, seasonal events, and multiplayer. Each needs a separate product, privacy, moderation, and operational decision before work begins.

## Sprint health gates

Before closing every sprint: production build and tests pass; a short manual checklist is completed; docs and ADRs are updated; no new critical accessibility or touch regression exists; scope additions are classified as MVP, v1.1, future, or nice-to-have; and the next sprint remains independently deployable.
