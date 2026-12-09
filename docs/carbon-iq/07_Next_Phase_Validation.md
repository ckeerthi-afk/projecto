# 07 — Next Phase Validation

**Status: Proposed.** Not approved, recruited or scheduled `{unless you confirm otherwise}`.

## Objective
Evaluate whether Carbon IQ helps people resolve Carbon-related design problems more effectively **and more independently** than their existing workflows.

## Central research question
Does guidance from Carbon IQ leave people able to apply Carbon principles **without** it?

## Participants
- About 6–8, subject to recruitment and approval
- Design and software roles that work with or interpret Carbon
- A mix of people familiar and unfamiliar with Carbon
- Balanced across tool order (see design)

## Session (≈ 30–40 minutes, moderated, think-aloud)
| Stage | ~min | Participant | Moderator watches for | Evidence |
|---|---|---|---|---|
| 01 Baseline | 5 | Describes how they find Carbon guidance today and which AI tools they use; answers one Carbon question | Familiarity, habits, workarounds | Self-rated familiarity; baseline answer |
| 02 Task execution | 12 | Resolves seeded Carbon issues on a realistic screen with Carbon IQ | Hesitation, opening the evidence, try vs fix | Time to guidance, issues resolved, explain-back, confidence |
| 03 Workflow comparison | 8 | Comparable task with IBM Bob, set up as they normally would | Setup steps, prompting effort, checking answers | Setup time, time to guidance, accuracy, effort rating |
| 04 Independent challenge | 7 | New, related problem with no AI; explains the principle | Applies the principle vs copies the earlier fix | Correct decisions; explanation quality |
| 05 Reflection | 5 | Clarity, usefulness, trust, limitations, preferred workflow | Gaps between said and done | Interview notes |

## Design decisions in the study — and a challenge to the current plan

**1. Counterbalancing.** Half start with Carbon IQ, half with IBM Bob. Comparable but different task sets (A and B) alternate between tools, so practice doesn't favour the second tool.

**2. ⚠ Learning attribution.** If everyone uses *both* tools and then does one independent task, you can't tell which tool any learning came from. Fix it one of two ways:
- **Paired principles (recommended):** each tool is used to resolve a *different* Carbon principle (e.g. contrast with one, component choice with the other). The independent challenge tests *both* principles. Compare transfer per principle, per tool.
- **Split groups:** for the learning measure only, half use Carbon IQ, half use Bob. With 6–8 people this gives very small groups; report it purely descriptively.

**3. ⚠ Retention.** A test straight after guidance measures short-term understanding, not lasting skill. Add a **10-minute follow-up 5–7 days later** with a fresh, related problem. It is the strongest test of H3 for the least extra effort.

**4. ⚠ A fair IBM Bob comparison.** Define the Bob condition in advance: what the participant is given (e.g. a standard prompt and the same Carbon links) and what they set up themselves. Otherwise the comparison mainly measures setup friction, which you already have a signal about.

**5. Seeded errors.** Include one or two incorrect AI suggestions in the Carbon IQ task to measure appropriate reliance. Disclose this in the debrief.

## Measures
| Category | Measure | Dimension |
|---|---|---|
| Efficiency | Setup time, time to relevant guidance, task completion time | Time to relevant guidance; perceived setup effort |
| Quality | Correct decisions, issues resolved, recommendation reliability (seeded errors + expert review of a sample) | Task completion and accuracy; recommendation reliability |
| Learning | Explain-back scored correct / partial / incorrect by two reviewers; independent application (immediate and delayed) | Understanding; independent learning transfer |
| Trust | Wrong suggestions challenged; confidence vs correctness | Trust and appropriate reliance |

## Proposed success criteria (not results)
- Time to guidance: consistently shorter with Carbon IQ, reported per person with ranges
- Accuracy: at least as good as the existing workflow, no new errors
- Understanding: most explanations include the reason behind the rule
- Transfer: more correct independent decisions on the Carbon IQ principle, interpreted cautiously
- Reliance: most seeded errors challenged for the right reason; confidence tracks correctness

## What would prove the hypothesis wrong
| If | Then |
|---|---|
| Faster, but can't explain the rule | It's convenience, not learning |
| Independent decisions no better | The mentoring isn't transferring |
| Seeded wrong suggestions accepted | Over-reliance; add friction |
| Bob is as fast once set up | The advantage is setup, not the product |

## Reporting
Formative and descriptive: per-participant results, variation between people, limitations of the setup. No claims of statistical significance from 6–8 people.

## Ethics and logistics `{CONFIRM}`
- Approval route inside IBM
- Consent, recording, anonymisation
- No performance judgement of participants; results not shared with managers
- Realistic but non-confidential task screens
