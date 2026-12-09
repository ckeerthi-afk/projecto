# 01 — Project Story

Ten chapters, built around questions, discoveries and decisions rather than methods. Each chapter has one turning point. Status labels show how much of each chapter can be stated as fact today.

---

## Chapter 01 — The rules existed. But knowing them was another story.
**Purpose:** Establish why the problem is worth investigating. Start with people, not technology.

**Story.** Carbon is one of the most complete enterprise design systems in the world. Every component has usage guidance, every colour a token, every pattern a rationale. And yet the people using it don't all start from the same place. An experienced Carbon designer reads a screen and sees the rules. Someone newer, or someone coming from software, content or product, sees a screen that *looks* right and isn't sure what to check. The documentation is all there. The confidence to apply it isn't evenly spread.

**Turning point:** A designer can have every Carbon page open and still not know which rule applies to the screen in front of them.

| Claim | Status |
|---|---|
| Carbon guidance is extensive | Verified (public documentation) |
| Familiarity and confidence vary between people | Interpretation. Needs Slack evidence or observation |
| People from software, content and product also need to interpret Carbon | Reported |

**Gap:** a concrete, anonymised example from your own experience or Slack. `{CONFIRM}`

---

## Chapter 02 — The questions were already being asked.
**Purpose:** Show that real workplace signals motivated the investigation.

**Story.** I didn't have to invent the problem. In internal Slack channels, people were already asking each other for Carbon help: where to find a resource, which pattern to use, whether something was accessible. Each request is small. Together they show where the documentation stops and people start relying on colleagues.

**Turning point:** People were asking each other, not the documentation.

**Synthesis structure (to fill once excerpts are analysed — see 02):**
| Pattern | Observation (what was asked) | Interpretation (possible need) | Count |
|---|---|---|---|
| Discovering resources | `{from excerpts}` | Findability | `{n}` |
| Interpreting a component guideline | | Understanding | |
| Choosing between patterns | | Judgment | |
| Accessibility or implementation clarification | | Confidence | |
| Asking for expert review | | Reassurance / validation | |
| Other, if supported | | | |

| Claim | Status |
|---|---|
| Slack requests for Carbon help exist | Reported |
| Any specific pattern or proportion | **Unknown** until analysed |

**Rule:** do not assume every request is a documentation problem. Some may be about trust, social reassurance or speed.

---

## Chapter 03 — Finding an answer isn't the same as understanding it.
**Purpose:** Reveal the deeper opportunity beyond resource discovery.

**Three guiding questions** (research questions, not findings):
1. What makes Carbon guidance hard to find or apply?
2. Which design questions have one right answer from an established rule, and which need contextual judgment?
3. How might guidance help designers become more independent?

**Story.** Once I looked at what people were asking, the questions split into two kinds. Some had one right answer: a token value, a contrast ratio, a spacing step. Others depended on context: is a toggle right here, does this label make sense, is this custom card a justified exception. A tool that treats both kinds the same way would either be too timid on the first or too confident on the second.

**Turning point:** The questions split into rules and judgment calls, and they need different kinds of help.

| Claim | Status |
|---|---|
| The three questions | Hypothesis / research questions |
| The rule-versus-judgment split | Interpretation. Strengthened if the Slack analysis shows both kinds |

---

## Chapter 04 — What if AI could improve the designer, not just the design?
**Purpose:** Introduce the central insight.

**Story.** The obvious product was a faster way to get answers. But a faster answer fixes one screen. If the same question comes back next week, nothing has been learned, and the person is now dependent on the tool. So I changed the goal. Instead of "answer the question faster", I asked: "could the tool make the next question unnecessary?"

**Contrast:** immediate task completion versus long-term understanding.

**Product hypothesis:** A specialised, context-aware AI mentor could make Carbon guidance easier to access and understand, while helping designers develop independent knowledge. **[Hypothesis]**

**Why it's worth testing:** if it holds, expertise scales without scaling the number of experts. If it doesn't, the tool becomes another dependency, which is exactly what it's meant to avoid.

**Turning point:** The goal moves from faster answers to fewer questions next time.

---

## Chapter 05 — Choosing the right kind of intelligence.
**Purpose:** Demonstrate deliberate product judgment.

> **Label required:** present this as *historical concept exploration* only if you confirm you considered these at the time. Otherwise present it as **a retrospective analysis of the product strategy**. `{CONFIRM}`

| Direction | Strength | Limitation |
|---|---|---|
| Documentation assistant | Accurate answers on demand | Only answers what people know to ask |
| Rule-based design checker | Fast, consistent, cheap | Flags problems without building understanding; can't handle context |
| Context-aware design mentor | Explains in context, supports decisions, builds knowledge | Harder to build; risk of lecturing or over-automating |
| Autonomous design fixer | Fastest path to a passing screen | Designer learns nothing; changes work without their intent |

**Why the mentor:** it is the only direction that serves both the immediate task and the hypothesis about independence. The others optimise one at the expense of the other.

**Turning point:** The most impressive option, the autonomous fixer, is the worst one for learning.

---

## Chapter 06 — Introducing Carbon IQ.
**Purpose:** Make the solution tangible. **Use real prototype screens only.**

Walk through, using the actual prototype (see 04):
1. How the user begins
2. How an issue is identified
3. How the relevant Carbon guidance is surfaced
4. How the recommendation is explained
5. What the designer can do
6. How the designer stays in control
7. What happens when the system is uncertain or wrong — **only if the prototype supports it**

**Turning point:** The tool explains; the designer decides.

| Claim | Status |
|---|---|
| Every feature in this chapter | `{CONFIRM against real prototype}` |

---

## Chapter 07 — Making AI accountable.
**Purpose:** Systems thinking and responsible AI design.

**Story.** Not every check deserves the same confidence. Anything with one right answer should be calculated, not guessed. Anything that depends on context can use AI, but must say it's a suggestion and show where it came from. Anything that's really a product decision belongs to a person.

Three lanes:
- **Deterministic validation:** token values, contrast thresholds, defined component properties
- **Contextual AI assistance:** component suitability, label clarity, interaction appropriateness
- **Human judgment:** exceptions, product trade-offs, anything the tool can't see

Also: Carbon documentation as the knowledge source, approved rule definitions, traceability, uncertainty, failure and recovery, over-reliance risk.

**Each element must be marked Implemented / Partially prototyped / Proposed (see 05).**

**Turning point:** Certainty is split three ways, and the tool says which one it's using.

---

## Chapter 08 — The first reality check.
**Purpose:** Show you exposed the concept to people and reflected critically.

**Two moments:**
1. **The IBM playback.** You presented the concept and prototype. Reported reception: a packed room, strong praise. `{CONFIRM: date, approximate count, roles, what was recorded}`
2. **Intern exploration.** You shared Carbon IQ with interns across software, design and OMS. They explored it and gave informal feedback. A recurring observation: it felt useful and more convenient than configuring IBM Bob for similar tasks. `{CONFIRM: number, format, how feedback was gathered}`

**What it suggests:** a specialised tool may lower the setup effort of getting Carbon help. **[Interpretation]**
**What it cannot establish:** task success, accuracy, understanding, trust, learning, or any comparison with Bob. This was not a controlled comparison.

**Turning point:** People valued it for convenience, not learning, which is the part it was designed to prove.

---

## Chapter 09 — People found it useful. But did they learn anything?
**Purpose:** Show how you'd test the most important assumption. See 07.

Proposed: ~6–8 participants (subject to recruitment and approval), design and software roles, 30–40 minute moderated sessions, realistic Carbon tasks, a comparison with an equivalent IBM Bob workflow where feasible, an independent task without AI, and qualitative feedback on trust, confidence, clarity and effort.

Measures: efficiency, quality, learning, trust.

**Turning point:** The study is designed to prove me wrong, not to confirm that people like the idea.

**Status:** Proposed. Not approved, recruited or scheduled unless you confirm otherwise.

---

## Chapter 10 — Better designs today. Better designers tomorrow.
**Purpose:** Leave the interviewer with your product-design philosophy.

**Reflection themes:**
- Automation, education, trust and control pull against each other. Lean too far on any one and something breaks.
- The hardest design work was deciding what the tool should *not* do.
- The prototype's limits: `{from 04/05: what is simulated}`.
- The evidence still needed: whether people understand, transfer and appropriately distrust.

**Closing line:**
> "The next milestone isn't getting Carbon IQ to fix more mistakes. It's finding out whether designers need it less as they learn more."
