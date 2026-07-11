# Architecture

## Purpose and scope

This document defines the MVP architecture for Model Builder: a browser game that teaches Singapore primary-school model drawing. It deliberately optimises for a small, delightful first playable learning loop while preserving a clean path to more content, cloud saves, adaptive learning, and future game modes.

The MVP must support a data-defined problem, construction of a bar model, structural validation, partial feedback, local progress, and an accessible React interface. Authentication, multiplayer, AI, economies, and dashboards are out of scope until the core loop has been validated with children.

## Architectural principles

- **Domain first:** model, question, validation, scoring, and progression logic are framework-independent TypeScript.
- **Data-defined content:** levels and expected solution constraints are versioned data, never UI-specific hardcoded branches.
- **Semantic, not pixel validation:** geometry supports interaction and rendering; validation compares model relationships and constraints.
- **React owns application UI; Phaser owns the manipulation surface:** do not duplicate state between them.
- **Local first:** the game works without login. Cloud persistence is an additive synchronisation layer.
- **One vertical slice at a time:** infrastructure earns its place by enabling a playable teaching experience.

## High-level architecture

```text
React application shell
  ├─ routes, menus, problem text, tool palette, feedback, accessibility UI
  ├─ application/session state and persistence boundary
  └─ Phaser canvas host
       └─ Phaser scene: pointer/touch interaction, hit testing, animation, rendering
            ↕ typed commands/events
       domain core (pure TypeScript)
       ├─ model document and editing commands
       ├─ snapping/layout helpers
       ├─ level schema/content loader
       ├─ validator → evidence/partial-credit feedback
       └─ scoring/progression
            ↕
       storage adapter (localStorage in MVP → Supabase later)
```

The React shell creates the game session and is the single source of truth for the serialisable model document. Phaser receives a renderable view-model and emits typed user-intent commands such as `moveBar`, `resizeBar`, or `addDivider`; the domain reducer applies each command and returns the next document. React renders controls and feedback from the same session state.

## Proposed repository structure

```text
src/
  app/                 application bootstrap, routes, providers, global styles
  features/
    play/               level screen, session orchestration, feedback UI
    progression/        local progress and future account-facing views
    developer/          development-only diagnostics (excluded from production build)
  game/
    domain/             framework-free model types, commands, reducer, invariants
    rendering/          Phaser scene, display-object adapters, interaction controller
    validation/         solution constraints, evidence, feedback, scoring
    content/            schemas, loader, level packs
    layout/             snapping and geometry helpers
  components/           reusable accessible React components
  services/             persistence, analytics, configuration interfaces
  test/                 test helpers and fixtures
public/
  assets/               small, runtime-served assets only
content/
  levels/               human-reviewed JSON level packs
  schemas/              JSON schema only if non-developers edit content directly
docs/                   governing documents, decisions, roadmap, testing guide
tests/
  e2e/                  Playwright user journeys
```

Keep each feature’s UI close to its feature. `game/domain` must not import React, Phaser, Supabase, browser APIs, or content files. Avoid a generic `utils/` directory; place a helper with its owning module.

## Module responsibilities

| Module | Owns | Must not own |
| --- | --- | --- |
| React app/features | navigation, readable instructions, tool controls, feedback presentation | hit testing or validation rules |
| Phaser rendering | canvas lifecycle, drawing, pointer/touch gestures, visual animation | authoritative save state or scoring |
| Domain | serialisable model document, commands, invariants, undo-ready history | browser/engine APIs |
| Content | question copy, initial tools, solution constraints, hint steps, metadata | executable validation code per level |
| Validation | comparing a submitted document with semantic constraints and returning evidence | UI messaging/layout coordinates |
| Services | persistence and event interfaces; adapters for local/Supabase implementations | game rules |

## State management

Use React `useReducer` plus typed domain commands for the MVP. This is simpler than adding a global state library while keeping state transitions deterministic and testable. Maintain three state categories:

- **Session state:** selected level, model document, selected tool/object, undo/redo history, submission feedback. In memory, serialisable except transient selection.
- **Persistent player state:** completed levels, best result, settings, schema version. Saved through a `ProgressRepository` interface.
- **Ephemeral rendering state:** active pointer, drag preview, hover, tween state. Phaser-owned and never persisted.

Add Zustand only if multiple distant React surfaces need coordinated live state and reducer/context becomes demonstrably cumbersome. Redux Toolkit is more structured but unnecessary for this MVP.

## Rendering and interaction architecture

Use one Phaser scene for the play board in the first prototype. Render bars, dividers, brackets, labels, guides, and previews from a domain-derived scene model. Gesture handling converts screen coordinates to board coordinates, calculates candidate snap relations, displays a preview, then dispatches an intent on release. Keyboard and screen-reader accessible equivalents must exist in React controls for core construction actions; canvas-only interactions are not sufficient.

Phaser is recommended because it is purpose-built for responsive pointer interaction, animation, and a future game feel. React should not render hundreds of moving canvas elements. Conversely, Phaser should not render the entire application UI, forms, modals, or navigation.

## Validation engine concept

Levels define a canonical **solution specification** as constraints, not stored drawing coordinates. The submitted model is normalised into a semantic graph:

- entities: bars, units/segments, labels, brackets;
- relations: aligned-with, equal-unit-group, contains, comparison/difference, represents-unknown;
- quantities: optional values where the lesson permits them.

Validators evaluate constraints in learning order and emit evidence such as `equal-groups-correct`, `whole-missing`, or `comparison-bracket-missing`. A scorer maps evidence to partial credit and a hint system selects the earliest unmet prerequisite. The initial MVP supports only one carefully bounded problem family (equal groups / total) and its required relations. Each new concept adds a small validator plugin and fixtures before it adds gameplay tools.

## Save-game and analytics strategy

MVP uses a versioned localStorage record behind `ProgressRepository`, with validation on read and safe migration/reset on schema mismatch. Store only player progress and settings—not raw Phaser state. Persist after meaningful events (level completion, settings change) and debounce in-progress drafts.

Define typed `AnalyticsEvent` names now, but use a no-op development adapter until consent, privacy policy, retention, and parent/child data decisions are approved. Supabase later implements authenticated profiles, cloud save, and approved telemetry; it must not become a dependency for playing the MVP offline.

## Asset strategy

Start with a deliberately small asset set: CSS/vector UI, Phaser primitive shapes, and licensed/generated audio only when it improves feedback. Put immutable assets under `public/assets` by category (`audio`, `images`, `fonts`) and reference them through an asset manifest. Never embed unexplained magic paths in scenes. Record licence/source/attribution in `docs/assets.md` before adding third-party assets. Optimise and fingerprint larger files during builds.

## Testing architecture

- **Unit (Vitest):** domain reducer/invariants, snapping math, validators, scoring, content-schema parsing, persistence migrations. These are the primary test investment.
- **Component (Vitest + Testing Library):** instructions, feedback, keyboard controls, error states, accessibility roles.
- **End-to-end (Playwright):** open a level, construct the MVP solution through supported controls, receive feedback, reload retained progress, and check a touch viewport.
- **Manual child-focused checks:** clarity of first action, touch target size, error recovery, wording, motion comfort, and whether hints scaffold rather than answer.

Use deterministic test fixtures, no real Supabase calls, and a test-only Phaser adapter or stable board commands where pointer-drag automation is brittle. Maintain a small golden corpus of valid, partially valid, and invalid model documents per level type.

## Key decisions to defer

- Authentication and Supabase schema until local progression and the first level loop are validated.
- A global state library until real coordination pressure appears.
- A visual level editor until several hand-authored level files prove what authoring needs.
- Rewards, stores, leaderboards, AI hints, and adaptive generation until learning efficacy and core usability are evidenced.

## Decision records

Significant, hard-to-reverse choices belong in `docs/decisions.md` using a short ADR format: context, decision, alternatives, consequences, and revisit trigger.
