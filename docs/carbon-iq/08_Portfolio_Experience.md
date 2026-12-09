# 08 — Portfolio Experience

Visual identity to preserve: minimal editorial layout, large Swiss-inspired type, black/grey text, IBM-inspired blue (`#0f62fe`, `#0043ce`), near-black sections (`#161616`), generous whitespace, restrained motion.

## Recurring motif: one dot = one person
| Chapter | What the dots mean | Rule |
|---|---|---|
| 01 | People with different familiarity with Carbon | Illustrative, labelled as such; no count implied |
| 02 | Slack requests (one dot per request, coloured by code) | Only the real count from the analysed sample |
| 08 | Playback attendees | Only if the count is known; otherwise "a packed room" without dots per person |
| 08 | Interns | Only verified counts; otherwise show disciplines, not dots |
| 09 | Planned participant slots | Outlined rings, never filled, labelled "planned" |
| 10 | Return as a field: the ambition of access to expertise | Clearly metaphorical |

## Chapter plan
| Ch | Opening headline | Key content | Visual | Interaction | Evidence | Transition |
|---|---|---|---|---|---|---|
| 01 | The rules existed. But knowing them was another story. | Carbon is complete; confidence isn't | Field of dots in grey tones that sharpen into a few blue "experts" | Hover a dot: illustrative profile (role, familiarity) | Public Carbon docs | "So what were people actually doing?" |
| 02 | The questions were already being asked. | Slack request patterns | Anonymised request cards that sort themselves into code columns | Scroll: cards fall into columns; click a column for the paraphrases and the possible need | Slack analysis (02) | "Not all of these were about finding a page." |
| 03 | Finding an answer isn't the same as understanding it. | Three guiding questions; rules vs judgment | Split screen: "one right answer" vs "depends on context" | Drag example questions onto either side; the reasoning appears | Interpretation | "If the hard part is understanding…" |
| 04 | What if AI could improve the designer, not just the design? | Reframe; hypothesis | Two timelines: same mistake recurring vs fading | Toggle "checker" / "mentor" | Hypothesis | "Which kind of AI does that?" |
| 05 | Choosing the right kind of intelligence. | Four directions | Comparison matrix; one issue, four behaviours | Select a direction to see how it handles the same contrast issue | Retrospective or historical `{CONFIRM}` | "Here's what I built." |
| 06 | Introducing Carbon IQ. | Real prototype journey | Sticky scroll: real screens on the right, steps on the left | Scroll advances the real screens; optional embedded recording | Real screens (04) | "How do you trust what it says?" |
| 07 | Making AI accountable. | Three lanes; pipeline; failure | Lane diagram; rule pipeline | Pick an issue, see its lane; step through a rule | 05 (with status labels) | "Then I put it in front of people." |
| 08 | The first reality check. | Playback, interns, limits | Dots (verified only); observed vs unknown cards | Click a discipline for what was heard | 06 | "Useful. But useful isn't the point." |
| 09 | People found it useful. But did they learn anything? | Study design, matrix, session | Planned slots; session timeline; evaluation matrix | Recolour slots by role/familiarity/order; select a stage or dimension | 07 | "And what does that mean for the product?" |
| 10 | Better designs today. Better designers tomorrow. | Reflection; closing line | Dots return as an open field | Cursor reveals connections (decorative, quiet) | — | End |

## What already exists in the codebase (reuse)
| Component | File | Use in chapter |
|---|---|---|
| Personas + knowledge map | `src/case/carbon-iq/Chapters1.tsx` | 01 (label as proto-personas or remove) |
| Journey storyboard | `Chapters1.tsx` | 01 / 03 |
| Observed vs concluded table | `Chapters1.tsx` | 02 (re-fill with Slack analysis) |
| Concepts + comparison matrix | `Chapters2.tsx` | 05 |
| One issue, three behaviours | `Chapters2.tsx` | 05 |
| Sticky walkthrough | `Walkthrough.tsx` | 06 (replace mock with real screens) |
| Simulated plugin | `Plugin.tsx` | Only if it matches the real prototype |
| Decision logic, rule path | `Walkthrough.tsx` | 07 |
| Certainty voice, failure scenario | `Accountable.tsx` | 07 (label as illustrative) |
| Playback dots | `Story.tsx` | 08 |
| Next phase (room, session, matrix, roadmap) | `NextPhase.tsx` | 08–09 |
| Reflection, closing animation | `Chapters3.tsx`, `Closing.tsx` | 10 |

## Two viewing modes
- **Browsing mode:** the scroll case study; every interaction has a short caption and an optional "more detail" expander.
- **Presentation mode:** one screen per storytelling beat (see 12), keyboard-driven, minimal text, same content source.
