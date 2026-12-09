# 12 — Presentation Storyboard (interview-led)

The spoken story comes first; the screens are designed to support it. This is the **20-minute deep dive** (≈ 19 min + questions). The narration is roughly 13 minutes of speech at a relaxed pace; the rest is the live demo, interaction and pauses. If you run short, expand S05, S09 and S15 with real examples rather than adding screens. `09_Interview_Presentation.md` contains the 10-minute version.

Anything in `{CONFIRM: …}` must be replaced with a real fact, or the line removed, before you present.

**Controls in presentation mode:** → / Space advance one reveal step · ← back · number keys jump to a chapter · Esc exits · `N` toggles speaker notes (on your screen only, if presenting from a second display).

---

## Act I — The problem (≈ 5 min)

### S01 · What if AI could improve the designer, not just the design? — 0:45
**What I say**
"I want to show you Carbon IQ. It's a concept I came up with and prototyped at IBM. It started from one question: what if AI could improve the designer, not just the design? Most AI design tools are built to fix the screen. I wanted to see whether one could leave the person a little better at their job each time they used it."

**What the interviewer sees:** White screen. The question set large, left-aligned, the second half in grey. Below it, small: "IBM · Original AI product concept". The blue orb rests on the right.
**Hierarchy:** 1) the question 2) the orb 3) the label.
**Interaction:** On advance, "not just the design" turns blue.
**Evidence:** —
**Transition:** "Let me start with the people this is for."

### S02 · What this is, and what it isn't — 0:45
**What I say**
"Quickly, so you know what you're looking at. Nobody assigned this to me. I noticed the problem, framed the concept, designed the experience and built a working prototype using IBM Bob {CONFIRM: and Claude}. I presented it at an IBM design playback, and I've since shared it with interns across software, design and OMS. It's a prototype, not a launched product, and I'll be clear throughout about what's been tested and what hasn't."

**What the interviewer sees:** Four short rows: *My role · What I built · Where it's been · What it isn't*. The last row in grey: "Not a launched IBM product. Learning outcomes not yet measured."
**Hierarchy:** 1) "What it isn't" (deliberately) 2) role 3) the rest.
**Interaction:** Rows reveal one per advance.
**Evidence:** Playback date `{CONFIRM}`.
**Transition:** "So, the people."

### S03 · The rules existed — 0:45
**What I say**
"Carbon is one of the most complete design systems out there. Every component has guidance, every colour has a token. But the people using it start from very different places. Someone who's lived in Carbon for years reads a screen and sees the rules. Someone newer, or someone from software or content, sees a screen that looks right and isn't sure what to check."

**What the interviewer sees:** A field of grey dots. A handful glow blue. Caption: "Illustrative. Familiarity with Carbon varies."
**Hierarchy:** 1) the few blue dots 2) the many grey ones 3) the caption.
**Interaction:** Dots drift in on entry; hover a dot for an illustrative profile in browsing mode.
**Evidence:** Public Carbon documentation.
**Transition:** "And the knowledge doesn't just sit in the docs. It sits with a few people."

### S04 · Knowing them was another story — 0:45
**What I say**
"So the documentation is there, but knowing which part applies to your screen, right now, is a different skill. You can have every Carbon page open and still not be sure. That gap is where people turn to each other."

**What the interviewer sees:** A real Carbon component page `{screenshot, public}` with many open tabs stacked behind it, slightly blurred. One line: "Every page open. Still not sure which rule applies."
**Hierarchy:** 1) the line 2) the stack of tabs.
**Interaction:** Tabs fan out on advance.
**Evidence:** Public documentation screenshot.
**Transition:** "And I could see that happening."

### S05 · The questions were already being asked — 1:30
**What I say**
"In our internal Slack, people were already asking colleagues for Carbon help. {CONFIRM: I went back through N requests from {time window}.} I grouped them by what was actually being asked. {CONFIRM: Describe the real split, e.g. 'Only some were about finding a resource. More were about interpreting a guideline or choosing between two patterns, and a good number were simply asking someone to check their work.'} That mattered, because it told me the problem wasn't only findability."

**What the interviewer sees:** Anonymised, paraphrased request cards (never verbatim, never names) that sort into columns: *Finding · Interpreting · Choosing · Accessibility · Review*. One dot per real request below each column.
**Hierarchy:** 1) the column that's largest 2) the cards 3) the counts.
**Interaction:** Each advance drops the next group of cards into its column. Click a column (browsing mode) for paraphrases and the possible need.
**Evidence:** Slack analysis (02) — **required before using this screen**. Without it, replace with S05-alt.
**S05-alt (no analysis yet):** "I noticed people regularly asking colleagues for Carbon resources in Slack. I haven't analysed them systematically yet; that's part of the next phase." Show a single empty grid with the five column labels and "Analysis in progress".
**Transition:** "Not every question was the same kind of question."

### S06 · Finding an answer isn't the same as understanding it — 1:15
**What I say**
"When I looked at the questions, they split in two. Some have one right answer: a token value, a contrast ratio, a spacing step. Others depend on context: is a toggle right here, does this label make sense, is this custom card a justified exception? That shaped everything that came after. A tool that treats both the same way is either too timid on the first kind or too confident on the second."

**What the interviewer sees:** Split screen. Left: "One right answer" (calculated). Right: "Depends on context" (judgment). Example questions sort into each side.
**Hierarchy:** 1) the dividing line 2) the two headings 3) the examples.
**Interaction:** Each advance slides one example to its side.
**Evidence:** Interpretation; stronger with S05 codes.
**Transition:** "Which made me question what the product should be for."

### S07 · What if it made the next question unnecessary? — 1:00
**What I say**
"The obvious product was a faster way to get answers. But a faster answer fixes one screen. If the same question comes back next week, nothing's been learned, and now you depend on the tool. So I changed the goal. Not 'answer faster', but 'make the next question unnecessary'. That's the hypothesis Carbon IQ is built to test."

**What the interviewer sees:** Two rows across three weeks. *With a checker:* the same flagged button each week. *With a mentor:* flagged, then practised, then caught by the designer. The hypothesis appears below in a dashed purple box, labelled "Hypothesis".
**Hierarchy:** 1) the mentor row changing 2) the checker row staying the same 3) the hypothesis.
**Interaction:** Each advance moves both rows one week on.
**Evidence:** Hypothesis — illustrative story, labelled.
**Transition:** "Which kind of AI could actually do that?"

---

## Act II — The product (≈ 7 min)

### S08 · Choosing the right kind of intelligence — 1:30
**What I say**
"{CONFIRM: 'I looked at four directions' — or, if retrospective: 'Looking back, there were four ways to go.'} A documentation assistant answers well, but only what you know to ask. A rule checker is fast and cheap, but it flags without teaching. An autonomous fixer is the most impressive demo, and the worst for learning, because the screen improves and the designer doesn't. The mentor was the hardest to build, but it was the only one that served both today's screen and the next one."

**What the interviewer sees:** The four directions as columns over a small comparison matrix: finds unknown issues · explains why · builds skill · keeps control · simple to build. Three columns fade as you talk; the mentor stays.
**Hierarchy:** 1) the mentor column 2) the matrix row "builds skill" 3) the rest.
**Interaction:** Advance highlights one direction at a time; final advance fades the other three.
**Evidence:** Sketches or notes `{CONFIRM}`, else labelled retrospective.
**Transition:** "Here's what I built."

### S09 · Introducing Carbon IQ — 2:30
**What I say**
"This is the prototype. {CONFIRM and narrate the real flow, e.g. 'I select a frame in Figma and run Carbon IQ.'} It finds an issue, here the button text contrast, and marks it on the element itself. It shows the one Carbon rule that applies, why it matters and where it comes from. Then it gives me a choice: {CONFIRM: try it myself, fix it, or ask why}. If I try it myself, I can see the number move until it passes. {CONFIRM: It then rechecks the frame.} The point is that I make the decision, and I understand it."

**What the interviewer sees:** The **real prototype**, as a screen recording or a live demo, full width. A thin step indicator below: *Detect · Explain · Decide · Recheck*.
**Hierarchy:** 1) the prototype 2) the step indicator.
**Interaction:** In presentation mode the recording plays; each advance jumps to the next step's timestamp. Browsing mode: sticky scroll with real screenshots.
**Evidence:** **Real screens or recording — required.** Never use the simulated plugin as if it were the prototype.
**Transition:** "And when I don't want to learn, just to get it done?"

### S10 · The designer stays in control — 1:00
**What I say**
"Not everyone wants a lesson every time. {CONFIRM: describe what the prototype actually offers, e.g. modes or a quick-fix option.} But whatever the mode, anything consequential, like changing a component or rewriting a label, waits for my approval. The tool can suggest. It doesn't get to decide for me."

**What the interviewer sees:** Two columns: *Can be automated (with consent)* vs *Always needs approval*, with examples.
**Hierarchy:** 1) "Always needs approval" 2) examples.
**Interaction:** Items slide into each column.
**Evidence:** Prototype `{CONFIRM}` or labelled "design principle".
**Transition:** "Which raises the real question: why should anyone trust it?"

### S11 · Making AI accountable — 1:15
**What I say**
"I split certainty three ways. Anything with one right answer, like contrast or spacing, is calculated in code, not guessed. Anything that needs context, like which component fits, can use AI, but it's labelled as a suggestion and shows its reasoning. And anything that's really a product decision goes to a person. {CONFIRM: In the prototype, the measured checks are real; the AI suggestions are {live / written in advance}.}"

**What the interviewer sees:** Three lanes: *Measured · AI suggestion · Your call*, each with one example and how it's phrased. Small status tags: Implemented / Prototyped / Proposed.
**Hierarchy:** 1) the three lane names 2) the status tags 3) examples.
**Interaction:** One lane per advance.
**Evidence:** 05 implementation table.
**Transition:** "And every claim has to be traceable."

### S12 · Where the rules come from — 0:45
**What I say**
"{CONFIRM: I took Carbon's guidance from the website and PDFs and turned the checkable parts into structured rules.} Each rule has an ID, a category, whether it's measured or contextual, and its source. So when Carbon IQ says something, you can see exactly which piece of Carbon it's based on. In production, those rules would need to be co-owned and approved by the Carbon team."

**What the interviewer sees:** One rule travelling left to right: *Carbon guideline → rule definition → check → message in Figma*.
**Hierarchy:** 1) the message at the end 2) the path.
**Interaction:** Each advance moves to the next stage.
**Evidence:** A real rule definition `{CONFIRM}`.
**Transition:** "But what happens when it's wrong?"

### S13 · When it's confidently wrong — 1:00
**What I say**
"Any AI will sometimes be confidently wrong, so I designed for it. Here's an illustrative case: it suggests radio buttons because it counted four options, but the real list has nearly two hundred. The designer opens 'Why?', sees the assumption, rejects it, and nothing in the file changes. {CONFIRM: say whether the prototype supports rejecting suggestions, or present this as a designed behaviour.}"

**What the interviewer sees:** The failure-and-recovery click-through: suggestion → evidence with the assumption highlighted → reject → "Withdrawn. Nothing in your file changed." Labelled "Illustrative scenario".
**Hierarchy:** 1) the highlighted assumption 2) "Nothing changed".
**Interaction:** Each advance performs the next click.
**Evidence:** Illustrative; prototype support `{CONFIRM}`.
**Transition:** "Then I put it in front of people."

---

## Act III — Evidence (≈ 5 min)

### S14 · The first reality check — 1:30
**What I say**
"Two things happened. I presented it at an IBM design playback, {CONFIRM: to around N people across design, product and engineering}, and the response was really positive, especially about its potential to raise design quality across teams. Then I shared it with interns across software, design and OMS {CONFIRM: N people}. The thing I heard most was that it was useful, and much less effort than setting up IBM Bob to do something similar. That's encouraging. But I want to be honest about what it is: informal feedback, not a controlled study."

**What the interviewer sees:** Left: "Observed" cards (green): what I did, what I heard. Right: "Unknown" card (dashed purple): task success, understanding, trust, transfer. Dots only for verified counts; otherwise disciplines without dots.
**Hierarchy:** 1) the dashed "Unknown" card 2) what I heard 3) the dots.
**Interaction:** Observed cards appear first; the Unknown card arrives last and stays.
**Evidence:** 06.
**Transition:** "Which leaves the uncomfortable question."

### S15 · People found it useful. But did they learn anything? — 1:30
**What I say**
"Convenience is the part I designed it to go beyond. So the next phase is a structured study: about six to eight people from design and software, a mix of Carbon experts and newcomers, in 30 to 40 minute moderated sessions. They solve realistic Carbon problems with Carbon IQ and, where it's feasible, with an equivalent IBM Bob setup, in a counterbalanced order. Then I take the AI away and give them a new, related problem to see if the principle stuck. {Optional: and I'd check again a week later.} It's proposed, not scheduled yet."

**What the interviewer sees:** Eight outlined rings (never filled), labelled "Planned". Below: the five-stage session timeline.
**Hierarchy:** 1) the "Independent challenge" stage 2) the rings 3) the rest of the timeline.
**Interaction:** Advance lights each stage; the independent challenge holds.
**Evidence:** 07 (Proposed).
**Transition:** "And I'm deliberately not measuring only speed."

### S16 · Measuring learning, not just speed — 0:45
**What I say**
"If people are faster but can't explain the rule, that's convenience, not learning. So I measure efficiency, but also quality, understanding, independent application, and whether they can spot a wrong suggestion. I've written down in advance what would prove me wrong. With six to eight people, I'll report it per person, with the limits, not as statistics."

**What the interviewer sees:** Three columns: *Efficiency · Quality · Learning and trust* (the last in blue). Below, one line: "If faster but can't explain the rule → convenience, not learning."
**Hierarchy:** 1) the blue column 2) the falsifier line.
**Interaction:** Columns appear in order; the falsifier appears last.
**Evidence:** 07.
**Transition:** "So here's where it stands."

### S17 · Now, next, later — 0:30
**What I say**
"Now: exploratory feedback, done. Next: the structured evaluation, planned. Later: refine the prototype and the rules from what I learn, and look at longer-term learning."

**What the interviewer sees:** Three connected cards. Now: solid black with a check. Next: blue outline. Later: dashed grey.
**Hierarchy:** 1) Next 2) Now 3) Later.
**Interaction:** Cards appear left to right.
**Evidence:** —
**Transition:** "What it taught me."

### S18 · Better designs today. Better designers tomorrow. — 1:00
**What I say**
"The hardest design work wasn't the features. It was deciding what the tool shouldn't do: when to teach, when to act, and when to step back for a person. Education, automation and judgment pull against each other, and leaning too far on any one breaks something. So the next milestone isn't getting Carbon IQ to fix more mistakes. It's finding out whether designers need it less as they learn more."

**What the interviewer sees:** The closing line, large, left-aligned. The dots return softly behind it as an open field.
**Hierarchy:** 1) the line.
**Interaction:** The line reveals in two halves.
**Evidence:** —
**Transition:** "Happy to go deeper anywhere." (Questions.)

**Total ≈ 19:15**

---

## Visual design specification
| Element | Spec |
|---|---|
| Canvas | 16:9 in presentation mode; content max-width 1180px |
| Headline | 64–88px, weight 400, tracking −0.045em, line-height 0.98; second clause grey `#8c8c87` |
| Body | 17–19px, line-height 1.6, `#6e6e6e` |
| Labels | 13px, sentence case |
| Colour | Ink `#0d0d0d`, paper `#f4f4f2`, white, near-black `#161616`, blue `#0f62fe`, vivid tile `#0043ce`, light blue `#78a9ff` on dark |
| Evidence colours | Observed green `#198038` · Hypothesis purple `#8a3ffc` (dashed) · Proposed grey dashed · Planned blue outline |
| Grid | 12 columns; text column ≤ 62ch |
| Text per screen | Major story screens ≤ 15 words on screen |

## Interaction and animation specification
- **Advance model:** each → reveals one step; a screen's last step moves to the next screen.
- **Motion:** 300–600ms, `cubic-bezier(.22,1,.36,1)`; elements move ≤ 28px; no looping animation behind narration, except the closing dots.
- **Reduced motion:** all steps render as instant state changes; nothing depends on animation to be understood.
- **Focus:** visible focus ring on every control; all reveals reachable by keyboard.
- **Never** animate a number upward to imply a result.

## Narration-to-visual mapping
| Beat | Key spoken phrase | Visual change |
|---|---|---|
| S01 | "not just the design" | Phrase turns blue |
| S03 | "very different places" | Grey dots vs a few blue |
| S05 | "grouped them" | Cards fall into columns |
| S06 | "split in two" | Divider appears |
| S07 | "nothing's been learned" | Checker row repeats |
| S08 | "worst for learning" | Autopilot column fades |
| S09 | "I make the decision" | Step indicator reaches *Decide* |
| S11 | "calculated, not guessed" | Measured lane lights |
| S13 | "nothing in the file changes" | Recovery state |
| S14 | "not a controlled study" | Unknown card arrives |
| S15 | "take the AI away" | Independent challenge stage holds |
| S18 | "need it less" | Closing line completes |

## Responsive implementation plan
- **Shared content:** one data source for chapters, beats, narration notes and evidence labels; both modes read from it.
- **Presentation mode:** a full-screen route (e.g. `#/carbon-iq/present`), one beat per screen, keyboard controls, optional speaker notes window.
- **Browsing mode:** the existing scroll case study, with each beat as a section and short captions replacing narration; expanders for detail.
- **Breakpoints:** ≥1280 full layouts; 768–1279 stacked two-column; <768 single column, sticky scroll replaced by stepped cards, matrices horizontally scrollable.
- **Build order once approved:** S01–S04 → S14–S18 (no missing artifacts) → S06–S08, S10–S13 → S05 and S09 last (they depend on Slack analysis and real prototype screens).
