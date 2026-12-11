# SimWise progress

## Status
**2026-12-05: live on Netlify.** https://simwise.netlify.app, deployed with the Netlify CLI (now the standard for demos, in `_hub/CONVENTIONS.md`). Checked live: 33 screenshots and the flow tests pass, deep links work, headers are set.

**2026-12-05: concept note written.** One page (cut from two at Rugimbana's request), for the sim lab head to use herself: the student problem, what SimWise does (a flow with the facilitator as the gate), what students get, the sim team's control, where it leads for AI in simulation, and who is building it. It names her institution, so it lives in the private outreach repo (`outreach/simwise/`), not here. The prototype link goes in the covering email, not the note.

**2026-12-05: look refreshed after Rugimbana's click-through.** New palette, midnight navy and amber (WardWise is teal too, so this also separates the siblings), with matching dark theme and favicon; amber is a fill, and text uses a darker `amber-ink` so it stays readable. Landing hero now centres the name: a "Recording the debrief" pill and live waveform, an amber pen nib writing "SimWise" stroke by stroke (`src/components/fx/WrittenName.tsx`), then "Debrief saved as a case" as the waveform settles into an amber underline. The name left the top corner (mark only). The Year 3 / Year 6 line moved down to head the student problem section, and it is now the only decode effect in the app. Wide screens get two drifting cards beside the name (a case stack and a quiz question). Heat grid colours now mix in oklab, because mixing navy with white in oklch drifted towards mauve. Checked again: 33 screenshots and the flow tests, no console errors, no sideways scroll.

**2026-12-04: two-sided prototype built for the head of the sim lab.** She suggested a student side: instead of one share link per session, students get their own page with all the cases they may see, so a Year 6 student can review cases from earlier years and share them with students elsewhere. She asked for SimWise to be pitched as a student problem, and for a concept note she can use herself.
- Decisions taken with Rugimbana: demo sign-in (no real accounts yet); the facilitator picks visibility per case (own cohort, whole school, shareable outside); student features are the case library and a revision quiz, plus a share button only on cases allowed outside; a clickable prototype on invented data, deployed through GitHub (Netlify, changed from Vercel on 2026-12-05); neutral branding (no university name in the public prototype; the concept note names her lab); extras: one-tap role switch, cross-year insights, motion.
- Built (front end only): landing page (`/`), demo sign-in (`/signin`), student side under `/learn` (library, case page with quiz and share, `/learn/revise`), sim team side moved under `/team` (dashboard, new debrief, review with visibility picker, `/team/insights`), public outside link `/s/:token`. Twelve invented sessions from 2024 to 2026, ten published with teaching and 27 quiz questions; doses and thresholds follow widely used guidance. Guards in `src/lib/demo-auth.tsx`; the "who may see this" rule is `visibleTo()` in `src/data/sample.ts` (moves to the server in phase 5).
- Checked: type check, lint and build pass; 33 screenshots (11 pages, light, dark, phone width): no console errors, no sideways scroll, the security policy (CSP) blocks nothing. Flows tested in Edge: sign-in redirect and return, quiz answer, role switch keeps you on the same session, a student cannot open a team page, a cohort-only case is hidden from other classes, a school-only case has no working outside link, the sign-in `next` address cannot point to another site.
- Bug found and fixed in testing: switching role sent you to sign-in, because React Router runs navigation as a low-priority transition while the role change was urgent, so for one render the old page's guard saw the new role. Both now change in one transition (`useSwitchRole`).

Phase 0 (setup) done, and phase 1 (database) built, both on auto on 2026-11-21 while Rugimbana was away. Phase 1's walkthrough is pending. Checklist in `docs/plan.md`.

- **Phase 1 (database), built, not yet walked through:** SQLAlchemy models (`app/models.py`) for three tables: `debriefs`, `documents` (text read from files; files themselves not kept) and `teaching_outputs` (versioned: the AI writes version 1, each facilitator edit adds a version, nothing is overwritten). Participants' names are never stored, only a count. Database connection in `app/db.py`, chosen by `DATABASE_URL` (empty means `backend/simwise.db`). First Alembic migration in `migrations/versions/`. API in `app/debriefs.py`: `GET/POST /api/debriefs`, `GET/PATCH/DELETE /api/debriefs/{id}`, `PUT /api/debriefs/{id}/output` (save an edit). camelCase JSON to match the front end. Seed script `app/seed.py` (3 invented debriefs). 17 new tests, including one that fails if a model change has no migration. Live run checked: migrate, seed, list, patch, `/docs`.
- **Back-end wording adapted** (subagent): transcription hint, vision prompt (now reads sim cards, charts and slides, not handwriting), name check (keeps sim roles such as "team leader", removes every real person's name, and removes when unsure), busy and progress messages. 3 new tests.

- **Back end** (`backend/`): the reusable core copied from WardWise by a subagent: settings, provider layer (LLM, Whisper, vision), pacer, background jobs, access code and rate limits, de-identification, further reading (PubMed/StatPearls, Wikipedia, YouTube). Routes: `/api/health`, `/api/limits`, `/api/access`, `/api/sessions` (audio and photos), `/api/reading`, `/api/jobs/{id}`. Pack, quiz, ask and highlights code was left out for redesign. 117 tests pass.
- **Front end** (`frontend/`): its own look, not WardWise's. Teal and coral, Plus Jakarta Sans headings, light and dark. Routes: `/` dashboard, `/new` new debrief form, `/sessions/:id` review and publish, `/s/:token` student page. All on invented sample data (`src/data/sample.ts`); nothing talks to the back end yet. Effects in `src/components/fx/`: scroll reveals, hero parallax and a reading-progress bar (`Reveal.tsx`), pointer-tilt cards with a following light and press-in on tap (`Surface.tsx`), scramble-decode text (`ScrambleText.tsx`). All switch off under "reduce motion". Type check and build pass; screenshots checked at desktop width (all pages, reduced motion) and the dashboard at phone width.
- **Docs:** `docs/output-spec.md` (draft, has three questions for Rugimbana).

## Next
1. Rugimbana clicks through the live prototype at https://simwise.netlify.app.
2. Done (by 2026-12-11): concept note and the Netlify link emailed to her. Wait for her reply.
3. Phase 1 walkthrough (plan below), then phase 2 (inputs). Phases 4, 5 and 8 in `docs/plan.md` were reshaped for the student side.

## Needs Rugimbana
- **Live at https://simwise.netlify.app** (2026-12-05). Deployed from this laptop with the Netlify CLI: `netlify deploy --build --prod` at the repo root. Netlify login protection is limited to previews for this site only (his yes, 2026-12-05); the team default and the other demos stay protected. The free-plan badge script is blocked by the CSP, one harmless console message.
- Click through the prototype and say what feels off before it goes to her.
- Click through the screens (`cd frontend; npm run dev`) and say what feels off.
- Answer the three questions at the end of `docs/output-spec.md` (debrief framework, where objectives come from, "Team member A" vs roles).
- Phase 1 walkthrough. Defaults chosen on auto that are worth questioning together: SQLAlchemy and Alembic (industry standard) rather than SQLModel; random string ids; teaching stored as one JSON column per version rather than a table per section; a new status `new` (created, nothing uploaded); share links left for phase 4 so they arrive as a second migration.

## Phase 1 walkthrough plan
Follow one request end to end: the sim team creates a debrief (`POST /api/debriefs` from `/docs`). Order: what a database is and why SimWise needs one (WardWise did not) → `models.py` (tables, keys, relationships) → the migration file (what it does to the database) → `db.py` (engine, session, one per request) → `debriefs.py` (CRUD, status codes, why an edit is a new version) → `test_debriefs.py` (a throwaway database per test). Then open `simwise.db` in a viewer to see the rows. Terms are in `docs/glossary.md`.

## For phase 3 (from the wording review)
- Names are replaced with `[name]`; AGENTS.md promises "Team member A, B...". Consistent labels per person matter for teaching ("Team member A led, B took airway"), so phase 3 should map each name the facilitator types to its own letter before the AI call.
- Renames due: `read_handwriting` to `read_photo`, `NO_HANDWRITING` to `NO_TEXT`, `READ_NOTES` to `READ_PHOTO`, the `notes` field in `Materials` and `deidentify.clean`, and the `fake_read_handwriting` fixture.

## Back-end wording
Adapted on 2026-11-21 (see Status). Still open: the renames listed under "For phase 3", `/api/sessions` accepting only audio and photos (phase 2), and `ncbi.py`'s unused `find_for_answer` and `abstracts` (likely useful for the phase 5 chat).

## Front-end checks (2026-11-21, subagent)
- Every route checked at phone width (390 px) in light and dark: no sideways scroll anywhere. Fixed: labels running together in the upload boxes on `/new`, and dark-on-dark hero text in dark mode (new `--hero-*` tokens; light mode unchanged).
- Bundle split by page (lazy loading): main chunk 512 kB to 259 kB; the student page no longer downloads sim team pages.
- Watch out: `Surface` wraps its children in an inner box, so layout classes (flex, grid) on `<Surface>` do not reach the content. Put them on a wrapper inside it, or change `Surface` to pass them through.

## Blockers
None.

## Decisions
- 2026-12-05: Palette midnight navy and amber, theme follows the device; the name is the landing headline with a writing and recording effect; decode effect on the landing page only.
- 2026-12-04: Students get their own side (a case library), replacing "share link, no student login". Visibility is chosen per case by the facilitator (own cohort, whole school, shareable outside); outside links exist only for the last. Students never see transcripts.
- 2026-12-04: Pitch as a student problem ("the case you ran in Year 3 should still teach you in Year 6"), at the sim lab head's suggestion.
- 2026-12-04: Cohorts named by graduating class ("Class of 2027"), because "Year 3" changes every year and the library spans years.
- 2026-12-04: Prototype hosted through GitHub (Vercel at first; Netlify from 2026-12-05, the host Rugimbana already uses), front end only, invented data, no university name. Real accounts (phase 8) are now needed before real use, not "later".
- 2026-11-21: Sibling of WardWise. Proven parts copied, not a git fork, so SimWise has a clean history and can drop what it does not need.
- 2026-11-21: Demo MVP first, built to be usable by the sim lab soon (the head of the sim lab agreed to try it). Free tier only.
- 2026-11-21: Students get output through a share link (works on Canvas); no student login.
- 2026-11-21: Team-level output only. Names are stripped in code before the AI sees anything; audio deleted after transcription.
- 2026-11-21: A facilitator reviews and edits the draft, then publishes.
- 2026-11-21: Output for the MVP: core debrief summary, further reading, ask-the-debrief chat (no flashcards or quiz yet).
- 2026-11-21: Login comes after a working sim team side. Condition agreed: a shared team passcode before any real use on the internet.
- 2026-11-21: Dashboard is the sim team home. Look: teal and coral, and deliberately not like WardWise (Rugimbana's call), with scroll transitions, touchable cards and scramble text.
- 2026-11-21: Learning mode: walkthrough for new concepts only.
- 2026-11-21: Public repo.
- 2026-11-21: Server database is a setting: SQLite locally, Supabase Postgres when hosted (share links need content on a server; WardWise kept everything in the browser).
- 2026-11-21: Teaching output is versioned (each facilitator edit is a new row), so what the AI wrote and what a person changed stay visible. Useful for trust and for improving prompts later.
- 2026-11-21: Participants' names are never stored; the API refuses a names field outright.
- 2026-11-21: Routing with React Router (WardWise had a single screen; SimWise has real pages and a public link).
