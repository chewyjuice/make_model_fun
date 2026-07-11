# Risk Assessment

The five highest risks for Model Builder, assessed at kickoff.

## 1. Structural validation complexity

| | |
| --- | --- |
| **Why it matters** | The core differentiator is semantic validation with partial credit—not right/wrong grading. A naive or overly rigid validator will frustrate children and undermine the educational goal |
| **Likelihood** | High |
| **Impact** | Critical — bad validation makes the game feel unfair or broken |
| **Early mitigation** | Start with one problem family (equal groups / total). Define constraints as data, not code branches. Build a golden corpus of valid, partial, and invalid model fixtures. Test validators before UI |

## 2. Canvas interaction usability (touch + mouse + keyboard)

| | |
| --- | --- |
| **Why it matters** | Children must drag, resize, and snap bars intuitively on tablets and laptops. Canvas-only interactions exclude keyboard and screen-reader users |
| **Likelihood** | High |
| **Impact** | High — poor interaction blocks the entire learning loop |
| **Early mitigation** | Provide React-side keyboard alternatives for every core action from Sprint 1. Test touch emulation in Playwright. Run the first adult playtest after Sprint 1. Enforce minimum touch target sizes in CSS |

## 3. Scope creep before core loop validation

| | |
| --- | --- |
| **Why it matters** | The vision document describes rewards, AI, multiplayer, dashboards, and seasonal events. Building these before children can complete one lesson risks months of work on the wrong thing |
| **Likelihood** | Medium–High |
| **Impact** | High — delays MVP and obscures whether the core mechanic works |
| **Early mitigation** | Use MVP classification on every feature request. Keep Sprint 1 to one lesson and bars only. Defer Supabase, rewards, and Ghost Builder until Sprint 2. Schedule child playtest as soon as Sprint 1 is stable |

## 4. Content quality and educational accuracy

| | |
| --- | --- |
| **Why it matters** | Misleading problem wording, incorrect expected models, or hints that reveal answers will damage trust with parents, teachers, and children |
| **Likelihood** | Medium |
| **Impact** | High — educational products fail on accuracy, not polish |
| **Early mitigation** | Hand-author the first five levels. Review with an educator before scaling. Never ship AI-generated questions without human review. Version level files and validate at load time |

## 5. React/Phaser state boundary drift

| | |
| --- | --- |
| **Why it matters** | Duplicated state between React and Phaser causes desync bugs, untestable logic, and painful refactors |
| **Likelihood** | Medium |
| **Impact** | High — architectural debt that compounds with every new tool and concept |
| **Early mitigation** | Enforce single source of truth in the domain reducer. Phaser emits typed intents only; it never owns save state. Ban direct Phaser imports from domain code. Document the boundary in ADR-002 and test reducer without a canvas |

## Risk monitoring

Review this list at the end of every sprint. Escalate any risk whose likelihood or impact has increased. Add new risks when a sprint introduces a new problem family, persistence layer, or user account flow.
