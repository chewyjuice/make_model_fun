# Architecture Decision Records

## ADR-001: Local-first persistence for the MVP

**Status:** Accepted

**Context:** The first playable learning loop must work before accounts, cloud sync, and children’s-data policies are settled.

**Decision:** Save progress locally behind a `ProgressRepository` interface. Add Supabase only as a later adapter after an explicit privacy and account decision.

**Consequences:** The prototype works offline and is easier to test. Cross-device progress is deferred, and a migration will be needed when cloud save is introduced.

## ADR-002: React shell with a Phaser board

**Status:** Accepted

**Context:** Model construction needs rich pointer/touch interaction, while instructions and feedback need accessible application UI.

**Decision:** React owns application UI and serialisable session state; Phaser will own board rendering and transient gestures. The pure domain layer remains independent of both.

**Consequences:** The boundary requires typed commands and scene adapters, but prevents duplicated game state and supports unit testing without a browser canvas.

## ADR-003: Semantic validation over pixel comparison

**Status:** Accepted

**Context:** Children can draw logically correct models in many valid visual arrangements.

**Decision:** Validate normalised model relationships and constraints, not absolute positions or a screenshot-like expected drawing.

**Consequences:** Each concept needs an explicit validation rubric and fixtures. Feedback can recognise partial understanding and remains resilient to layout changes.

## ADR-004: Typed command/reducer for session state

**Status:** Accepted

**Context:** Model construction actions must be deterministic, testable, and shared between React controls and the future Phaser board.

**Decision:** Represent all model edits as typed `ModelCommand` values applied through a pure `applyModelCommand` reducer on `ModelDocument`.

**Consequences:** Every interaction path funnels through one mutation pipeline. Undo/redo and validation can reuse the same command history without coupling to Phaser or React.

