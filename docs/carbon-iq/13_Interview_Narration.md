# 13 — Interview Narration

Generated from `src/case/carbon-iq/story/narration.json`, the same source the interview mode reads. Edit the JSON, then run `python3 scripts/build-narration.py`.

**Total:** about 16:45 across 16 scenes. Text in `{CONFIRM: …}` appears highlighted in your speaker notes only, never on the public page. Replace it with the real fact before presenting.

**Controls:** → / Space next · ← back · Home / End · N notes · Speaker view opens a separate window for a second screen · Esc exits.


## The problem

### 01 · The rules existed. But knowing them was another story. — ~1:00

This is Carbon IQ, a concept I came up with and built at IBM Ireland. Nobody assigned it to me. To explain why it exists, I need to start with Carbon. Carbon is IBM's open-source design system: components, tokens, patterns and accessibility guidance. It's genuinely excellent. The rules existed. But knowing which rule applies to the screen in front of you, right now, is another story.

### 02 · The people behind the system — ~0:50

Each dot is a person. This is conceptual, not data. Everyone who works with Carbon starts from a different place: some have lived in it for years, some are new, some come from software or content and learn design as they go. When people aren't sure, the questions flow towards a few experienced people. That works for one question. It doesn't scale.

### 03 · The questions were already being asked. — ~1:00

I noticed this in everyday work: people asking each other for Carbon help in chat. What you're seeing is a reconstruction, not real messages, but the shape will be familiar. Where's the guidance for this component? Is there a pattern for this? Which token do I use? {CONFIRM: once the real Slack excerpts are analysed, describe the sample here.}

### 04 · From questions to opportunities — ~0:50

When you sort questions like these, they aren't all the same kind. Some are about finding a page. Others are about interpreting guidance, choosing between components, or wanting someone to check before sharing. That second group is where documentation alone doesn't help, because the answer depends on the screen.

### 05 · The cost of losing context — ~1:00

Here's what that looks like for one designer. She's in Figma, unsure whether a toggle is right. She opens the docs, then another tab, asks a colleague, maybe pastes everything into an AI assistant, then has to work out which answer applies and go back to Figma. Every hop loses a bit of context. So the first question I asked was: what if the guidance came to the designer?


## The idea

### 06 · A different question — ~0:45

Then I caught myself. Bringing guidance to the screen makes fixing faster, and that fixes one screen. If the same question comes back next week, nothing has been learned. So I changed the question. Not: how can we help designers fix issues faster? But: how can we help them understand and apply Carbon independently?

### 07 · Choosing the right kind of intelligence — ~1:15

That question rules some products out. Looking back at the strategy, there were four ways to go. A documentation assistant answers well, but only what you know to ask. A rule checker is fast, but it flags without teaching. An autonomous fixer makes the best demo and teaches nothing. A context-aware mentor is the hardest to build, but it's the only one that helps with this screen and the next. {CONFIRM: if you sketched these at the time, say 'I explored four directions' instead of 'looking back'.}


## The product

### 08 · Meet Carbon IQ. — ~0:30

So this is Carbon IQ. Design expertise, without the dependency. It sits next to the design, finds issues in context, explains the Carbon guidance behind each one, and leaves the decision with the designer.

### 09 · Try Carbon IQ. — ~3:00

Let me show you. This is a simulation I built for the portfolio, so it's scripted, but it behaves the way the tool is designed to. I select the frame and start a review. It checks contrast, tokens, spacing, components and content, and comes back with five findings, each labelled by severity and by whether it was measured or is a suggestion. If I open the helper text: it measures about 2.3 to 1, and small text needs 4.5. It tells me why that matters, shows the guidance and its source, and lets me compare before and after. I apply it, and the canvas updates and is rechecked. The toggle is a suggestion, not a rule, so I could reject it if that setting really took effect immediately. I'm making the decisions, and I can see why.

### 10 · From design concept to working tool — ~1:15

The simulation is for the portfolio. The original is a working tool I built with IBM Bob, IBM's AI development partner. I turned Carbon's public guidance into structured rules, wrote the plans and prompts, and Bob wrote much of the code, which I reviewed and iterated on. I also explored how it connects to Figma. {CONFIRM: describe the actual integration, for example the Figma Plugin API or a web app used alongside Figma, and what it really checks.} So I didn't just design screens. I worked out how the product could actually function.

### 11 · Where should AI stop? — ~1:00

The most important design decision was where the AI should stop. Anything with one right answer, like a contrast ratio or a token value, should be calculated, not guessed. Anything that depends on context, like whether a toggle fits, can use AI, but it has to say it's a suggestion and show its reasoning. When it can't know, it asks. That's why the findings in the demo are labelled the way they are.

### 12 · The guidance behind the checks — ~0:30

Behind the checks is Carbon's own guidance. I wrote these summaries of the public guidance, covering anatomy, spacing, colour, accessibility and component choice, so the rules aren't a black box. They're my summaries, with links to the official pages.


## The evidence

### 13 · Putting it in people's hands — ~1:00

Then I put it in front of people. I presented it at an IBM design playback to a packed room of designers, product managers and engineers. Each dot here is one person, drawn approximately. Early-career designers kept coming back to learning while fixing, and someone described checking work privately as feeling empowered, not scared. People who tried it estimated they reached Carbon standard about 40% faster, but that's self-reported, so I treat it as a hypothesis. I also shared it with interns across software, design and OMS. {CONFIRM: how many.} What I heard most was that it was useful, and much less effort than setting up IBM Bob. That's encouraging, but it's informal feedback, not a study.

### 14 · People found it useful. But did they learn anything? — ~0:40

Which raises the uncomfortable question. People found it useful. But did they learn anything? Useful is the easy part. The whole point of Carbon IQ is that people need it less over time, and I haven't shown that yet.

### 15 · The next experiment — ~1:30

So this is the evaluation I want to run next. Six to eight people from design and software, some new to Carbon. Each person uses Carbon IQ for one principle and IBM Bob for another, and half the group swaps, so I can tell which tool any learning came from. Then I take the AI away and give them a new problem, and again a week later. I measure efficiency and accuracy, but mainly understanding, transfer, and whether they can spot a wrong suggestion. It's proposed, not scheduled, and I'll report it person by person, not as statistics.


## The point

### 16 · Better designs today. Better designers tomorrow. — ~0:40

What this project taught me is that the hardest design work in an AI product is deciding what the tool shouldn't do: when to explain, when to act, when to step back. So the next milestone isn't getting Carbon IQ to fix more mistakes. It's finding out whether designers need it less as they learn more.
