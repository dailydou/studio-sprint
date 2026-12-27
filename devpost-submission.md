# Devpost submission draft — Studio Sprint (Cosmo Hacks 2026, College division)

> Copy each section into the matching Devpost field. Remember: public GitHub repo link + 2–3 minute demo video, and state "College/University division" at the start of the video.

## Project name
Studio Sprint

## Tagline (elevator pitch)
Big brief. Small steps. No all-nighter. Studio Sprint turns scary design briefs into calm day-by-day plans.

## Inspiration
I'm a design student (packaging, branding, advertising). Every semester the same film plays: a brief lands, it looks manageable, then suddenly it's critique eve and I'm printing mockups at 2 a.m. Generic to-do apps never helped, because they don't know how studio work actually flows — that a packaging project needs a dieline before decoration, that a poster must be printed and pinned up before you can judge it, that "sketch 20 thumbnails" is a real, schedulable step. I built the planner I wish my tutors had handed me in week one.

## What it does
You enter a brief — title, course, type (packaging / branding / poster & editorial / presentation / general), deadline, the deliverables and specs from the actual brief, hours per day, and how confident you feel. Studio Sprint builds a day-by-day plan from a hand-written studio workflow where every step has an estimated duration and priority, then packs the steps against your real available hours, reserving the final day for critique prep and file checks. Paste “A2 poster, CMYK, PDF upload” and rule-based deliverable matching (transparent keyword rules, not AI brief understanding — negated items like “no mockup” are skipped) adds print-spec/bleed/readability, CMYK-proof and submission-file checks; paste “box dieline + mockup photos” and it adds dieline and mockup-photography steps — different brief, visibly different plan. If you mark yourself "Nervous", it adds an extra sketch round and a "ask the tutor one question" step.

Most importantly, it does the maths honestly: if the work doesn't fit your hours, the brief is flagged **Overloaded** with the exact shortfall and concrete fixes — add X hours a day, cut these named optional steps, or move the deadline by Z days — instead of spreading tasks evenly and letting you discover the problem at 2 a.m. The dashboard shows active briefs, steps due today and overall progress. Steps due today or overdue are highlighted; deadline badges count down the days. A built-in focus timer (15/25/50 minutes) pairs with the plan — one step, one sprint. A critique-day checklist covers the five questions tutors actually ask. You can filter and search briefs, copy a weekly plan to share or paste into notes, and print a clean plan for your studio wall. Everything is stored locally in the browser — no account, no server, works offline.

## How we built it
A single self-contained `index.html` with vanilla HTML, CSS and JavaScript — no frameworks, no build step, no external assets, so it runs anywhere, even offline in a studio with bad Wi-Fi. State persists in `localStorage`. The design uses a warm paper-and-ink palette with a bold editorial layout, because a tool for design students should look like it respects design.

## Challenges we ran into
- **Making templates feel like a tutor, not a textbook.** Each step needed a tip that's genuinely useful in one line. We rewrote them several times, cutting anything generic.
- **Scheduling logic.** The first version spread steps evenly across the days — which looks calm but lies: it ignored hours per day entirely. We rebuilt it as a capacity scheduler: estimated hours per step, per-day packing, multi-day spans for long steps, a reserved final day, and explicit overload detection with computed fixes. Nothing is ever scheduled past the deadline; overflow is marked, not hidden.
- **Confidence without stigma.** Adding support steps for nervous students had to feel encouraging, not remedial — the copy frames extra sketching as what professionals do.

## Accomplishments that we're proud of
- A complete, working product in one file that a judge can open and use in five seconds — demo briefs are pre-loaded.
- The scheduler tells the truth: based on the estimated task durations, a packaging brief squeezed to 3 days out at 2.5 h/day is approximately 19 hours over capacity (an estimate from the step templates, not a measured user result) and is flagged Overloaded with three concrete ways out, while the same brief at 4 h/day over two weeks fits — change the inputs and the plan genuinely changes.
- Privacy by design: student data never leaves the browser.

## What we learned
Design students don't have a motivation problem; they have a *sequencing* problem. Once the order of work is visible and each day asks for one small thing, the panic drops. We also learned that constraints (one file, no dependencies) make a tool more trustworthy for students, not less.

## What's next for Studio Sprint
- Drag-to-reschedule steps and a calendar view
- Class timetable import so steps avoid lecture-heavy days
- Shared boards for group briefs
- Print-shop checklists (bleed, CMYK, paper stock) per brief type
- A Chinese-language version for my own campus first, then other design schools

## Built with
HTML, CSS, JavaScript, localStorage. No frameworks or external APIs.

## AI use disclosure (required by Cosmo Hacks)
AI tools were used and are disclosed as required: an AI coding assistant (Muse, by Meta) helped write and structure the code, draft the workflow templates, and draft English copy (UI text, README, this description, demo script) from my concept and direction. I chose the problem, defined the users and brief types, directed features and visual style, and reviewed and tested everything. I understand the project and can explain how it works. The project was built during the official build window and is original work for Cosmo Hacks.
