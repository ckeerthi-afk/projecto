# Carbon IQ — Project Master File

The source of truth for the Carbon IQ case study, interview presentations and future development.

**Proposition:** Design expertise, without the dependency.
**Central question:** What if AI could improve the designer, not just the design?

## How the files connect

| File | What it is | Feeds into |
|---|---|---|
| `00_Project_Overview.md` | Context, proposition, scope, status, contribution | Everything |
| `01_Project_Story.md` | The ten-chapter narrative | 08, 09, 12 |
| `02_Research_and_Evidence.md` | Slack analysis method, research register, evidence register, unsupported claims | 01, 06, 11 |
| `03_Product_Strategy.md` | Opportunity, hypotheses, product directions, decision log | 01 (ch. 04–05), 10 |
| `04_Product_Experience.md` | The real user journey and prototype features, with what is confirmed | 01 (ch. 06), 12 |
| `05_AI_System_and_Trust.md` | Architecture, rule logic, AI boundaries, what is implemented | 01 (ch. 07), 10 |
| `06_Early_Feedback.md` | Playback and intern exploration, and their limits | 01 (ch. 08) |
| `07_Next_Phase_Validation.md` | The proposed structured study | 01 (ch. 09) |
| `08_Portfolio_Experience.md` | Chapter-by-chapter UI and interaction direction for the website | Website |
| `09_Interview_Presentation.md` | 10-minute script and 20-minute run sheet | Interviews |
| `10_Interview_QA.md` | Hard questions with grounded answers | Interviews |
| `11_Evidence_Gaps.md` | Everything still missing, and the checklist of artifacts | You |
| `12_Presentation_Storyboard.md` | The original interview-led blueprint (planning document) | Superseded by 13 for delivery |
| `13_Interview_Narration.md` | The narration for the built 16-scene experience, generated from the same file the interview mode uses | Interviews |

## The built experience
- **Code:** `src/case/carbon-iq/story/` — `narration.json` (scenes, timing, narration), `fieldguide.json` (Carbon summaries), one file per group of scenes, `Simulator.tsx` (the working simulation) and `Experience.tsx` (portfolio and interview modes).
- **PDFs:** `public/carbon-iq/` — built by `python3 scripts/build-field-guide.py` from `fieldguide.json`.
- **Narration doc:** `python3 scripts/build-narration.py`.
- **Participant dots:** set verified intern counts in `EXPLORATION` in `src/case/carbon-iq/NextPhase.tsx`; scene 13 then draws one dot per person.

**Order of work (interview-led):** facts (`00`, `02`, `11`) → story (`01`) → spoken script (`12`, `09`) → screens (`12`, `08`) → build.

## Evidence status labels

Every meaningful claim carries one of these labels.

| Label | Meaning |
|---|---|
| **Verified** | Backed by an artifact, observation or documented result that has been seen |
| **Reported** | Your recollection or informal feedback, not yet corroborated by an artifact |
| **Interpretation** | Analysis of the available evidence |
| **Hypothesis** | Believed, not validated |
| **Proposed** | Future work, functionality or evaluation |
| **Unknown** | Not yet supplied |

Placeholders that you need to fill in are written as `{CONFIRM: …}`.

## Current state of evidence

At the time of writing, **no artifact has been reviewed** (no prototype screens, Slack excerpts, playback notes or feedback records). Nearly every claim is therefore **Reported** or **Unknown**. Treat `11_Evidence_Gaps.md` as the to-do list before any interview.

## Working rules

1. Truth before polish.
2. Keep what happened apart from what is planned.
3. Carbon IQ is an original concept, not a redesign or a commissioned product.
4. Show decisions, not deliverables.
5. Make the story interesting: tension, turning points, purposeful visuals.
6. Be specific. No "improved collaboration" without evidence.
7. Protect confidential IBM information. Anonymise or paraphrase, with permission.
8. Challenge assumptions, including the research plan.
