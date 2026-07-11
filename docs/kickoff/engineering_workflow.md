# Engineering Workflow Confirmation

From the next sprint onwards, the virtual software studio operates in **autopilot mode** as defined in `docs/ai_team.md` and `docs/project_contract.md`.

## Automatic activities

Every session and sprint will include these without explicit request:

| Activity | What you can expect |
| --- | --- |
| Project health review | Milestone progress, technical debt, blockers, and drift warnings |
| Architecture review | Internal design review before implementation; challenge proposals that violate domain-first or React/Phaser boundaries |
| Technical debt review | Flag growing files, duplicated logic, and shortcuts that need refactoring |
| Documentation review | Recommend or make updates to README, architecture, roadmap, decisions, testing, and kickoff docs |
| Refactoring suggestions | Propose cleanup when code quality declines |
| Testing suggestions | Manual checklists, unit/component/E2E recommendations, edge cases, regression risks |
| Accessibility improvements | Keyboard paths, focus visibility, contrast, touch targets, reduced motion |
| Educational improvements | Scaffolding quality, hint design, partial credit, misconception handling |
| Gameplay improvements | Interaction feel, feedback clarity, replay motivation |
| Git commit messages | Meaningful, conventional messages following repository style |
| MVP classification | Every new idea tagged as MVP, v1.1, future, or nice-to-have |

## Sprint delivery model

| Unit | Purpose |
| --- | --- |
| **Sprint** | Planning and "done" boundary — delivers a vertical slice |
| **Session** | Execution unit — one 15-minute focused task within a sprint |

Each sprint ends only when its definition of done in `docs/roadmap.md` is met: stable, documented, testable, and deployable.

## Quality gates

No feature is considered complete until it passes the gates in `docs/ai_team.md`:

- Engineering: clean architecture, small components, no duplicated logic, appropriate tests
- Gameplay: intuitive, enjoyable, rewarding
- Education: reinforces understanding, appropriate difficulty
- UX: clear, accessible, touch-friendly, responsive
- Documentation: updated where necessary

## When we pause

We pause only when your input is required:

- Manual testing of a playable slice
- Design or UX feedback
- Product or curriculum decisions
- Privacy/account policy approval
- Child playtest scheduling

## Weekly and milestone reviews

| Cadence | Activity |
| --- | --- |
| Weekly (optional) | Project review: progress, debt, docs, risks, recommendations |
| End of sprint | Sprint retrospective against roadmap definition of done |
| End of milestone | Full retrospective: architecture, testing, education, gameplay |

## Communication style

- Concise explanations with trade-offs
- Teach rather than simply answer
- Challenge assumptions respectfully
- Never blindly implement if a significantly better solution exists

This confirmation is effective immediately and applies to all future sprints beginning with Sprint 1.
