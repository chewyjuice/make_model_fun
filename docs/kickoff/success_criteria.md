# Success Criteria

Measurable definitions of "done" for each project phase.

## Prototype (Sprint 1 complete)

The smallest loop that proves the concept works.

| Criterion | Measure |
| --- | --- |
| Playable in browser | Opens at desktop and mobile widths without errors |
| One complete lesson | A child can read a word problem, build a bar model, and submit |
| Core interactions | Add, drag, resize, duplicate, delete bars with basic snapping |
| Feedback | Receives constructive feedback for correct, partial, and incorrect submissions |
| No answer typing | The child never types a numeric answer |
| Data-driven level | Problem loaded from JSON, not hardcoded in UI |
| Automated checks | Unit tests for reducer and validator; one E2E happy path passes |
| Adult usability | An unfamiliar adult completes the lesson on mouse and touch without explanation |

**Not required for prototype:** accounts, progression, multiple levels, rewards, sound, custom art.

## MVP (Sprint 4 complete)

A limited release suitable for real children and parents.

| Criterion | Measure |
| --- | --- |
| Learning path | Three to five levels across at least two concepts (equal groups + part-whole or comparison) |
| Progression | Local save, level unlock, replay, and resume after refresh |
| Guidance | Ghost Builder reveals one next step at a time; never the full solution |
| Accessibility | Keyboard path for core actions; visible focus; readable contrast; reduced-motion respected |
| Touch quality | Usable on a tablet viewport; touch targets ≥ 44×44 px |
| Performance | First meaningful paint < 3 s on a mid-range mobile device over 4G |
| Stability | No known critical defects; production build passes all CI checks |
| Playtest evidence | At least one child playtest session documented with findings and responses |
| Privacy | No undeclared telemetry; analytics adapter is no-op or explicitly approved |

**Not required for MVP:** cloud accounts, parent dashboard, rewards economy, AI features.

## Version 1 (Sprint 5 complete)

A coherent curriculum experience for Primary 3–6 model drawing.

| Criterion | Measure |
| --- | --- |
| Curriculum breadth | Problem families cover single bar, part-whole, equal groups, comparison, difference, before/after, transfer, fractions, and selected multi-step problems |
| Content QA | Every released level has validated content, hints, feedback, and regression fixtures |
| Tool unlocks | New tools earned through progression; no tool clutter on first levels |
| Partial credit | Scoring recognises grouping, equal units, unknown placement, and relationships independently |
| Model Detective | At least one level type where the child identifies a correct model from options |
| Regression suite | Automated tests cover every released level family |
| Educator confidence | A tutor or teacher can recommend the app without caveats about accuracy |
| Retention signal | Children voluntarily replay at least one level (observed in playtest or analytics) |

**Not required for Version 1:** cloud sync, leaderboards, seasonal events, multiplayer.

## Future expansion

Criteria that gate work beyond Version 1. Each requires a separate product, privacy, and operational decision.

| Area | Gate criteria before starting |
| --- | --- |
| Cloud accounts + sync | MVP retention proven; children's-data policy written; parent consent flow designed |
| Parent/teacher dashboard | Cloud accounts live; progress schema stable; privacy review complete |
| Adaptive difficulty | Sufficient play data or structured playtest observations to calibrate |
| AI-generated questions | Human review workflow established; accuracy benchmarks defined |
| AI-powered hints | Core hint scaffolding validated without AI; API cost and latency acceptable |
| Leaderboards + social | Moderation policy; COPPA/GDPR compliance; abuse prevention |
| Seasonal events + economy | Core retention proven; economy does not undermine learning incentives |
| Classroom mode | Teacher onboarding flow; bulk account management; curriculum alignment |

## How to use this document

At the end of each sprint, check which criteria are newly satisfied. Do not advance to the next phase until the current phase criteria are met or explicitly waived by the Product Sponsor with documented reasoning.
