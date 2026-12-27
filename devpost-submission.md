# Devpost submission — Studio Sprint (final, copy each section into Devpost)

## Project name
Studio Sprint

## Tagline (elevator pitch)
Big brief. Small steps. No all-nighter. Studio Sprint turns scary design briefs into calm day-by-day plans.

## Inspiration
I'm a design student (packaging, branding, advertising). Every semester the same film plays: a brief lands, it looks manageable, then suddenly it's critique eve and I'm printing mockups at 2 a.m. Generic to-do apps never helped, because they don't know how studio work actually flows — that a packaging project needs a dieline before decoration, that a poster must be printed and pinned up before you can judge it, and that "sketch 20 thumbnails" is a real, schedulable step. I built the planner I wish my tutors had handed me in week one.

## What it does
Enter a brief — title, course, type (packaging / branding / poster & editorial / presentation / general), deadline, deliverables and specs, hours per day, and how confident you feel. Studio Sprint builds a day-by-day plan from a hand-written studio workflow where every step has an estimated duration and priority, then packs those steps against your real available hours while reserving the final day for critique prep and file checks.

- **Rule-based deliverable matching (no black-box AI):** Paste "A2 poster, CMYK, PDF upload" and transparent keyword rules add print-spec/bleed/readability, CMYK-proof, and submission-file checks (negated items like "no mockup" are skipped). Paste "box dieline + mockup photos" and it adds dieline and mockup-photography steps — different brief, visibly different plan. Mark yourself "Nervous", and it adds an extra sketch round and an "ask the tutor one question" step.
- **Honest overload warnings:** If the work doesn't fit your hours, the brief is flagged **Overloaded** with the exact shortfall and concrete fixes — add X hours a day, cut named optional steps, or move the deadline by Z days — instead of spreading tasks evenly and letting you discover the problem at 2 a.m.
- **Built for daily studio work:** The dashboard tracks active briefs, steps due today, overdue highlights, countdown badges, and overall progress. It pairs the plan with a focus timer (15/25/50 minutes — one step, one sprint), a five-question critique-day checklist, search and filters, a copyable weekly plan, and a print view for your studio wall. Everything lives locally in the browser — no account, no server, works offline.

## How we built it
A single self-contained `index.html` with vanilla HTML, CSS, and JavaScript — no frameworks, no build step, and no external assets, so it runs anywhere, even offline in a studio with bad Wi-Fi. State persists in `localStorage`. The UI uses a warm paper-and-ink palette with a bold editorial layout, because a tool for design students should look like it respects design.

## Challenges we ran into
- **Making templates feel like a tutor, not a textbook.** Each step needed a tip that's genuinely useful in one line. I rewrote them several times, cutting anything generic.
- **Rebuilding the scheduling logic.** The first version spread steps evenly across days — which looks calm but lies, because it ignored hours per day entirely. I rebuilt it as a capacity scheduler: estimated hours per step, per-day packing, multi-day spans for long steps, a reserved final day, and explicit overload detection with computed fixes. Nothing is ever scheduled past the deadline; overflow is marked, not hidden.
- **Confidence without stigma.** Adding support steps for nervous students had to feel encouraging, not remedial — the copy frames extra sketching as what professionals do.

## Accomplishments that we're proud of
- A complete, working product in one file that a judge can open and use in five seconds, with demo briefs pre-loaded.
- Honest maths: based on the template durations (estimates, not measured user results), a packaging brief squeezed to 3 days out at 2.5 h/day is roughly 18.5 hours over capacity and gets flagged **Overloaded** with three concrete ways out. Give the same brief 12 days at 2.5 h/day and it fits cleanly — change the inputs and the plan genuinely changes.
- Privacy by design: student data never leaves the browser.

## What we learned
Design students don't have a motivation problem; we have a *sequencing* problem. Once the order of work is visible and each day asks for one small thing, the panic drops. I also learned that tight constraints (one file, no dependencies) make a tool more trustworthy for students, not less.

## What's next for Studio Sprint
- Drag-to-reschedule steps and a calendar view
- Class timetable import so steps avoid lecture-heavy days
- Shared boards for group briefs
- Print-shop checklists (bleed, CMYK, paper stock) per brief type
- A Chinese-language version for my own campus first, then other design schools

## Built with (tags)
HTML, CSS, JavaScript, localStorage

## AI use disclosure (required by Cosmo Hacks)
AI tools were used and are disclosed as required: an AI coding assistant (Muse, by Meta) helped write and structure the code, draft the workflow templates, and draft English copy (UI text, README, this description, demo script) from my concept and direction. I chose the problem, defined the users and brief types, directed features and visual style, and reviewed and tested everything. I understand the project and can explain how it works. The project was built during the official build window and is original work for Cosmo Hacks.
