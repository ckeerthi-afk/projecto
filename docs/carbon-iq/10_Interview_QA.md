# 10 — Interview Q&A

Confidence: **●●●** answerable now · **●●○** answerable once a fact is confirmed · **●○○** not yet answerable; say so honestly.

**Why did you choose this problem?** ●●●
"I kept seeing the same pattern: Carbon has the answers, but people still had to ask someone to know which one applied. And with AI tools making screens faster, that gap was only going to grow. It felt like a problem where the obvious solution, a faster checker, might make things worse long-term, which made it interesting."

**How did you know it was a real problem?** ●●○
"The first signal was people asking colleagues for Carbon help in Slack. {CONFIRM: I reviewed N requests and grouped them…} I'd be careful not to overstate it: it showed the problem exists; it didn't size it."
*If not analysed yet:* "Honestly, at this point it's an observation from Slack and my own work. Analysing those requests properly is part of the next phase."

**Why couldn't designers just use the Carbon documentation?** ●●●
"They can, and they should. The docs are excellent. The gap is applying them: knowing which part matters for this screen, now. Carbon IQ points to the docs; it doesn't replace them."

**Why not use IBM Bob?** ●●○
"Bob is a general AI development partner. You can configure it to help with Carbon, and the interns told me that setup was the friction. A specialised tool removes that setup and grounds answers in Carbon rules. What I haven't shown yet is whether it's more *accurate* than a well-configured Bob. That's part of the study."

**What makes this agentic AI?** ●●○
"It works toward a goal rather than answering one prompt: it {CONFIRM: plans the checks, runs them, observes the result, adapts and rechecks}, and it knows when to hand over to a person." *Only claim what the prototype does.*

**What did you actually build?** ●●○
Use the explanation in `05_AI_System_and_Trust.md`. Be precise about: what you designed, what Bob generated, what runs for real, and what is simulated.

**How did you validate the recommendations?** ●○○
"For the measured checks, the logic is deterministic. Contrast, for example, is calculated with the WCAG formula, so I can verify it directly. {CONFIRM.} For the AI suggestions, I haven't validated them systematically yet. The study includes seeded wrong suggestions and an expert review of a sample."

**How did you evaluate accuracy?** ●○○
"I haven't yet, beyond checking the measured rules. Accuracy of AI suggestions is one of the seven dimensions in the next phase."

**How many people tested it?** ●●○
"{CONFIRM: N} interns explored it informally, and I presented it at a playback to {CONFIRM: roughly N} people. Neither was a usability test. The structured study plans for six to eight."

**What did the testing reveal?** ●●●
"That people found it useful and easier than setting up Bob. What it didn't reveal is whether anyone learned anything, and that's the part that matters most."

**What would you change based on feedback?** ●●○
"{CONFIRM: any real change.} Mostly it changed what I test next: convenience came through clearly, so the study focuses on learning and trust instead."

**How would you measure learning?** ●●●
"Ask people to explain the recommendation in their own words, then give them a new, related problem with the AI switched off. Ideally again a week later. If they're faster but can't explain the rule, that's convenience, not learning."

**What would you do if the AI gave incorrect guidance?** ●●●
"Design for it. Every suggestion is labelled by certainty, shows its evidence and source, can't change the file without approval, and can be rejected with a reason. In the study, I'd seed wrong suggestions to see whether people catch them."

**What were your biggest trade-offs?** ●●●
"Learning versus speed: practice-first is slower, so there needs to be a quick path. Scope versus trust: limiting AI to cited rules means it misses things outside the rule set. And ambition versus honesty: the mentor is the hardest direction to build and to prove."

**How would you take this toward production?** ●●●
"Three things before scale: co-own and approve the rule set with the Carbon team, validate learning and reliability with the study, and do the engineering work: security, model hosting, Figma integration at scale. I'd also want a clear owner inside IBM."

**What was your individual contribution?** ●●○
"The idea, the framing, the product principles, the experience design and the prototype direction. IBM Bob {and Claude} wrote much of the code from my plans. {CONFIRM: anyone else involved.}"

## Questions to prepare for even if they aren't asked
- "Isn't 'agentic' just a buzzword here?" — answer with concrete behaviour only.
- "Did IBM adopt it?" — "No. It's a concept prototype. I've shown it internally and I'm planning the evaluation."
- "Where did the 40% come from?" — if not substantiated, remove it everywhere so this question never comes up.
