# 03 — Product Strategy

## Opportunity
Carbon's knowledge exists, but it is unevenly applied. The people who can interpret it are few, and the number of people producing screens (including with AI tools) keeps growing. **[Interpretation]**

**Opportunity statement:** Help people apply Carbon correctly at the moment of work, in a way that leaves them more capable next time, without replacing the judgment of designers or the authority of the Carbon team.

## Hypotheses
| ID | Hypothesis | How it would be tested | Status |
|---|---|---|---|
| H1 | A specialised tool reduces the effort of reaching the relevant Carbon guidance | Time and setup effort vs existing workflow (07) | Hypothesis. Early informal signal from interns |
| H2 | Explanations in context lead to correct understanding of the guideline | Explain-back task (07) | Hypothesis |
| H3 | Guided practice transfers: people apply the principle without the tool | Independent task, ideally delayed (07) | Hypothesis — **the core one** |
| H4 | Labelling certainty (measured / suggestion / your call) supports appropriate reliance | Seeded wrong suggestions; confidence vs correctness (07) | Hypothesis |
| H5 | Designers want to stay in control of changes | Observation and reflection interview (07) | Hypothesis |

**Rule:** convenience (H1) is a precondition, not proof. The product succeeds only if H3 holds.

## Product directions
> `{CONFIRM: were these explored at the time?}` If yes, call this "the directions I explored". If no, call it "how I'd evaluate the strategy in hindsight".

| | Documentation assistant | Rule-based checker | Context-aware mentor | Autonomous fixer |
|---|---|---|---|---|
| Finds issues people didn't ask about | No | Yes | Yes | Yes |
| Explains why, with a source | Yes | Rarely | Yes | No |
| Builds independent knowledge | Partly | No | **Intended** | No |
| Keeps the designer in control | Yes | Yes | Yes, by design | No |
| Handles context | Partly | No | Yes, with labelled uncertainty | Poorly |
| Cost and risk to build | Low | Low | High | High |

**Selected:** context-aware (agentic) mentor. It is the only direction aligned with both the immediate task and the independence hypothesis.

## Design decision log
> All entries are **inferred from the final concept** unless you confirm when and how the decision was made. Replace "Inferred" with "Confirmed" as you verify each.

### D1 — Specialised assistant vs general-purpose AI
1. **Problem:** General AI tools can answer Carbon questions, but need setup and context, and may invent rules that sound plausible.
2. **Alternatives:** Use IBM Bob or another general AI with a prompt; build a Carbon-specific tool.
3. **Selected:** A Carbon-specific tool grounded in Carbon guidance.
4. **Why:** Less setup for the user; answers can be traced to a Carbon source.
5. **Trade-off:** Narrower; can only help within its rule set; needs maintenance.
6. **Evidence:** Intern feedback on convenience vs configuring Bob **[Reported]**.
7. **Unvalidated:** Whether it is more *accurate* than a well-configured Bob, not just easier.
*Status: Inferred*

### D2 — Education vs automatic correction
1. **Problem:** Auto-fixing passes the screen but may teach nothing.
2. **Alternatives:** Fix automatically; explain only; explain and let the designer try.
3. **Selected:** Explain first; let the designer act; automation only for routine, measurable fixes, with approval.
4. **Why:** Supports the independence hypothesis.
5. **Trade-off:** Slower than one-click fixing; some users want speed.
6. **Evidence:** Playback feedback about learning while fixing **[source Unknown]**.
7. **Unvalidated:** Whether people actually learn more (H3).
*Status: Inferred. `{CONFIRM: does the prototype offer both "try it" and "fix it"?}`*

### D3 — Deterministic rules vs AI interpretation
1. **Problem:** One model sounding equally sure about everything can't be trusted on anything.
2. **Alternatives:** Model judges everything; rules only; hybrid.
3. **Selected:** Hybrid: code for objective rules, AI for context, people for judgment.
4. **Why:** Each claim carries the confidence of its source.
5. **Trade-off:** More complex; AI is limited to cited rules; issues outside the rule set are missed.
6. **Evidence:** Reasoning. `{Slack codes 2–5 would support}`.
7. **Unvalidated:** Whether users understand and respect the distinction (H4).
*Status: Inferred. `{CONFIRM which lane the prototype implements}`*

### D4 — Contextual guidance vs separate documentation search
1. **Problem:** Finding the page isn't the same as knowing which part applies.
2. **Alternatives:** Better search; links in a sidebar; guidance on the element itself.
3. **Selected:** Show the relevant guideline next to the issue, with a link to the source.
4. **Why:** Reduces interpretation effort; keeps the user in their tool.
5. **Trade-off:** Only covers what the tool detects; browsing still needs the docs.
6. **Evidence:** Slack code 1 vs 2 balance `{pending}`.
7. **Unvalidated:** Time to relevant guidance (07).
*Status: Inferred*

### D5 — Human approval and control
1. **Problem:** An agent changing components or wording can override intent.
2. **Alternatives:** Full autonomy; approve every step; approval by type of change.
3. **Selected:** Approval required for anything consequential; routine fixes only with consent.
4. **Why:** Designers stay responsible for decisions.
5. **Trade-off:** Extra clicks.
6. **Evidence:** Principle-led.
7. **Unvalidated:** Whether the right changes are classed as routine.
*Status: Inferred. `{CONFIRM prototype behaviour}`*

### D6 — Explainability and traceability
1. **Problem:** Advice people can't trace gets ignored or blindly accepted.
2. **Alternatives:** No explanation; a confidence percentage; rule + evidence + source.
3. **Selected:** Each recommendation shows what was measured or inferred, the rule, and its source.
4. **Why:** Lets people check claims, which supports learning and appropriate trust.
5. **Trade-off:** More content per recommendation; needs careful writing.
6. **Evidence:** Principle-led `{or benchmarking, if done}`.
7. **Unvalidated:** Whether people open the evidence (07).
*Status: Inferred*

### D7 — Handling uncertainty
1. **Problem:** The tool will sometimes lack context (custom components, dynamic data).
2. **Alternatives:** Guess; stay silent; say what it can't know and ask.
3. **Selected:** Say what it can't verify and hand the decision to the designer.
4. **Why:** Narrows claims rather than inventing them.
5. **Trade-off:** Can feel less "smart".
6. **Evidence:** Principle-led.
7. **Unvalidated:** User perception.
*Status: Inferred. `{CONFIRM if the prototype shows uncertainty states}`*

### D8 — Scope of the prototype
1. **Problem:** Limited time; no production infrastructure.
2. **Alternatives:** Broad and shallow; narrow and working.
3. **Selected:** `{CONFIRM: which checks / flows you actually built}`
4. **Why:** `{CONFIRM}`
5. **Trade-off:** `{CONFIRM}`
6. **Evidence:** —
7. **Unvalidated:** —
*Status: Unknown*

### D9 — Research and evaluation strategy
1. **Problem:** Informal praise can't validate a learning claim.
2. **Alternatives:** Survey; analytics; moderated task-based study with an independent task.
3. **Selected:** Moderated task-based study, compared with an equivalent Bob workflow where feasible, plus an unaided task.
4. **Why:** The only way to observe understanding and transfer, not just preference.
5. **Trade-off:** Small sample; results are formative and descriptive.
6. **Evidence:** Gap identified in 06.
7. **Unvalidated:** Everything, until the study runs.
*Status: Proposed*
