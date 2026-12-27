# Studio Sprint

**Big brief. Small steps. No all-nighter.**

Studio Sprint is a deadline planner built specifically for design students. Generic to-do apps don't know that a packaging brief needs a dieline before pretty pixels, or that a poster must be printed at 50% and pinned to a wall before critique. Studio Sprint does.

Tell it your brief type, deadline, deliverables and how many hours a day you really have. It schedules the work against those hours, reserves the final day for critique prep and file checks — and if the plan doesn't fit, it says **Overloaded** and shows exactly what to change, instead of pretending.

Built for **Cosmo Hacks 2026** (College/University division), theme: *Tech for Student & Community Life*.

## Features

- **Studio workflows, not generic tasks** — hand-written step templates for packaging, branding/identity, poster/editorial, presentation and general assignments, each step with a practical tutor-style tip.
- **Real scheduling, not even spreading** — every step carries an estimated duration and a priority (core / normal / optional). Steps are packed day by day against your available hours; a step longer than one day spans multiple days and is labelled. The final day is reserved for final files and critique prep.
- **Honest overload detection** — if total work exceeds capacity, the card shows the shortfall in hours and concrete fixes: add X h/day, cut named optional steps (saving Y h), or move the deadline by Z days. Core steps are never silently dropped.
- **Your brief changes the plan** — paste the deliverables/specs and rule-based deliverable matching (keyword rules, not AI brief understanding) adds matching production steps. Negated items (“don't need mockup photography”, “no CMYK”) are skipped, and duplicate steps are de-duplicated: “A2 poster, CMYK, PDF upload” adds print-spec/bleed/readability, CMYK proof and submission-file checks; “box dieline + mockup photos” adds dieline and mockup-photography steps; “logo variants + VI sheet + Instagram templates” adds logo-variant and social-template steps. Added steps are badged “from your brief”.
- **Editable briefs** — change deadline, hours or deliverables and the plan recalculates; ticked steps stay ticked.
- **Confidence-aware** — mark yourself "Nervous" and the plan automatically adds an extra sketch round and a "ask the tutor one question" step.
- **Progress at a glance** — active briefs, steps due today and overall progress, plus per-project progress bars and deadline badges (days left / due today / overdue).
- **Focus sprint timer** — 15 / 25 / 50-minute Pomodoro-style timer: one step, one sprint.
- **Critique-day checklist** — the five questions tutors actually ask.
- **Filter & search** briefs (all / in progress / due today / finished).
- **Copy weekly plan** to clipboard or print a clean plan for your studio wall.
- **Private by design** — everything is stored in your browser's local storage. No account, no server, no tracking.
- Ships with clearly-labelled **sample briefs** (tea packaging, coffee-shop identity, design-week poster) so judges can explore instantly; one click resets the samples. Sample data is marked as sample, never presented as real user data.

## Run it

No build step, no dependencies. Either:

```bash
# Option A: just open the file
open index.html        # macOS
xdg-open index.html    # Linux

# Option B: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Tech

Single-file vanilla HTML/CSS/JavaScript (`index.html`). No frameworks, no external assets, works offline after first load. State persists via `localStorage` (versioned schema with validation and migration from the previous format; corrupt data falls back safely). Dates are handled in local time throughout to avoid UTC day-drift.

### How the scheduler works

1. **Templates with estimates** — each brief type (packaging, branding, poster, presentation, general) is a hand-written workflow where every step has an estimated duration in hours and a priority.
2. **Rule-based deliverable matching** — keywords in the deliverables text (A2, CMYK, dieline, mockup, logo/VI, social templates, PDF upload, …) insert matching production steps before the final step. This is transparent keyword matching, not AI brief understanding: negated mentions (“don't need mockup”, “no CMYK”, “不需要 mockup”) don't trigger, and duplicates are de-duplicated.
3. **Capacity packing** — steps keep workflow order (dependencies) and are packed forward into days; no day is loaded beyond your hours/day, and long steps span days explicitly.
4. **Final-day reserve** — the last day holds only the final-files/critique-prep step plus buffer; everything else must fit before it. The final day obeys the same hours/day cap: if the final step alone needs more than one day's hours, that excess is counted in the shortfall.
5. **Overload maths** — `shortfall = max(0, body work − days before deadline × hours/day) + max(0, final-step hours − hours/day)`. When positive, the UI shows the shortfall and computes fixes (extra hours/day that satisfy both body and final day, optional steps to cut with hours saved, days to extend). Overflow steps are pinned to the deadline and marked, never hidden or scheduled past it. Example: based on the estimated task durations, a packaging brief squeezed to 3 days out at 2.5 h/day is approximately 19 hours over capacity — an estimate from the step templates, not a measured user result.
6. **Confidence support** — “Nervous” inserts an extra sketch round (optional) and a tutor-question step, both counted in the schedule like everything else.

## Verification & Edge Cases

- **Cold start** — first visit with empty `localStorage` seeds the three labelled sample briefs and renders fully (state is initialised before the first save, so no temporal-dead-zone crash). Corrupt JSON or an old schema version falls back to seed/migrated data instead of a blank page.
- **Deadline = today (`totalDays = 1`)** — the final day is reserved for final files/critique prep, so with zero body days every body step is flagged as spilling past capacity, and the card reports Overloaded rather than pretending it fits.
- **Dirty-data guard** — stored projects are strictly validated on load (id/title, `YYYY-MM-DD` due date, positive finite `hours`, known brief `type`, and per-step title / positive finite `est` / boolean `done` / date). Invalid records are dropped before scheduling, so `NaN` never reaches the capacity maths or progress bars. Migrated projects missing their capacity summary get it recomputed on load.
- **Rule-matching false positives** — keyword rules use word boundaries (`faux` / `gui` don't trigger the UI/UX step) and skip negated or already-done mentions (“no CMYK”, “already finished the mockup”, “不需要 mockup”).
- **XSS escaping** — all user-entered text (title, course, deliverables, notes, step text, fix suggestions) is HTML-escaped before rendering; nothing user-typed is injected as markup.

A zero-dependency smoke test (`smoke-test.mjs`) boots the real app script headlessly and asserts the boundaries above: cold-start seeding with stable step ids, English word-boundary rule matching (`faux` / `gui` / `toolbox` don't false-trigger), negation and already-done exclusion, the `totalDays = 1` overload case, and dirty-data rejection. Run it with:

```bash
node smoke-test.mjs
```

## AI use disclosure

Per Cosmo Hacks rules, AI assistance is disclosed here and in the Devpost submission:

- **What AI did:** An AI coding assistant (Muse, by Meta) helped write and structure the code, draft the workflow step templates, and draft the English copy (UI text, this README, Devpost description and demo script), working from the participant's concept and direction.
- **What the participant did:** Chose the problem (design students' deadline panic), defined the target users and brief types, directed features and visual style, reviewed and tested the result, and is responsible for the submission.
- The project was created during the official Cosmo Hacks build window (19 Dec 2026 – 18 Jan 2027) and is not a reuse of an earlier hackathon project.

## Roadmap

- Drag-to-reschedule steps and a calendar view
- Class timetable import so steps avoid lecture days
- Shared studio boards for group briefs
- Print-shop checklist (bleed, CMYK, paper stock) per brief type
