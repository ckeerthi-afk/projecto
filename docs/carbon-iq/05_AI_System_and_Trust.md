# 05 — AI System and Trust

## Intended workflow
```
Carbon documentation and guidance
  → rule extraction and structuring
  → validated rule definitions
  → Carbon IQ evaluation  (deterministic checks + contextual AI)
  → contextual recommendations  (labelled by certainty, with source)
  → designer interpretation and action  (approve / try / reject / escalate)
```

## Three lanes of certainty
| Lane | Examples | Who decides | Can it change the design? | How it is phrased |
|---|---|---|---|---|
| Deterministic validation | Token values, contrast thresholds, defined component properties | The rule | Only with approval | States the number and the rule |
| Contextual AI assistance | Component suitability, label clarity, interaction appropriateness | The designer, helped by a labelled suggestion | Never without approval | "This looks like… because… Your call" |
| Human judgment | Custom components, product trade-offs, missing context | The designer, or a senior designer | Never | "I can't verify this. Is it intentional?" |

## Rule definition (example structure)
```json
{
  "id": "A11Y-01",
  "category": "Accessibility",
  "rule": "Text contrast is at least 4.5:1 (3:1 for large text)",
  "check": "measured",
  "source": "Carbon accessibility guidance; WCAG 2.2 1.4.3",
  "status": "draft"
}
```
`{CONFIRM: did you create rules like this? how many? which categories?}`
**Governance (proposed):** rules are drafted from Carbon sources, reviewed by someone on the Carbon team, versioned, and marked `approved` before production use.

## Traceability
Each recommendation should carry: what was measured or inferred, the rule ID, the source, and the certainty lane. `{CONFIRM what the prototype shows}`

## Uncertainty, failure and recovery
- **Missing information** (no component metadata, dynamic data): say so, don't guess.
- **Confidently wrong suggestion:** the designer opens the evidence, sees the assumption, rejects it; nothing changes in the file; the reason is recorded.
- **Interrupted run:** keep what was found; change nothing.

`{CONFIRM which of these the prototype supports}`. The country-dropdown failure scenario on the current site is **an illustrative scenario I wrote**, not a recorded incident.

## Over-reliance risks
- Accepting suggestions without reading them
- Confidence growing faster than understanding
- Treating "no issues found" as "this is good design"
**Mitigations (proposed):** certainty labels, "try it first" in learning mode, asking for a prediction before showing an AI suggestion, never showing a single compliance score.

## Implementation status
| Component | Implemented | Partially prototyped | Proposed | Unknown |
|---|---|---|---|---|
| Rule extraction from Carbon docs | | | | ● |
| Structured rule definitions | | | | ● |
| Deterministic checks | | | | ● |
| Contextual AI recommendations | | | | ● |
| Certainty labels | | | | ● |
| Source links / traceability | | | | ● |
| Approval and undo | | | | ● |
| Uncertainty states | | | | ● |
| Rule governance with the Carbon team | | | ● | |
| Production hosting, security, scale | | | ● | |

Move each ● once confirmed.

## What "built" means — keep these separate
| Layer | What it means | Your role |
|---|---|---|
| Product design | Problem, concept, principles, experience | `{CONFIRM}` |
| Prompt engineering | Instructions to an AI tool or model | `{CONFIRM}` |
| Prototyping | A working demonstration | `{CONFIRM}` |
| Implemented logic | Code that actually runs the checks | `{CONFIRM: written by Bob/Claude from your direction?}` |
| AI-assisted development | Using Bob / Claude to write code | Reported |
| Integrations | Figma API, model API | `{CONFIRM}` |
| Proposed architecture | Designed but not built | Yes, see above |
| Production engineering | Hardening, security, scale | **Not done** |

**Do not claim:** a custom machine-learning model, training data, or production deployment, unless true.

## Interview-ready explanation (fill the braces, then rehearse)
> "I designed Carbon IQ end to end: the problem framing, the mentor concept, the interaction model and the rules for when the AI should and shouldn't act. I built the prototype using AI-assisted development with IBM Bob {and Claude}: I wrote the plans and prompts, and Bob wrote most of the code, which I reviewed and iterated. The prototype {does X for real — e.g. calculates contrast and spacing in code}. {The AI suggestions are / are not} generated live. I haven't built a custom model, and it isn't production software. The architecture beyond that is a proposal."
