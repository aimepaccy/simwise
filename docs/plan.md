# SimWise build plan

Agreed with Rugimbana on 2026-11-21. Tick items as they are done; `PROGRESS.md` holds the detail.

**Walkthrough** marks a phase with new concepts: the AI builds it, then stops to explain before the next phase.

## Phase 0: setup (auto)
- [x] Project files (AGENTS.md, CLAUDE.md, README, PROGRESS, LEARNING, this plan)
- [x] Post-compaction hook (`.claude/settings.json`)
- [x] Back-end core copied from WardWise, tests green
- [x] Front-end shell: pages with sample data (teal and coral at first; midnight navy and amber since 2026-12-05)
- [x] Draft output spec (`docs/output-spec.md`) for Rugimbana to approve
- [x] Git repo, public GitHub repo (github.com/aimepaccy/simwise), listed in `_hub/projects.txt`

## Phase 1: back end and database (walkthrough) - built 2026-11-21, walkthrough pending
- [x] Database as a setting (SQLite locally, Postgres hosted), ORM models: debrief, document, teaching output (versioned); share links move to phase 4
- [x] Migrations
- [x] Debriefs API (create, list, read, update, delete, save an edit as a new version)
- [ ] Walkthrough with Rugimbana
- Concepts: database, table, row, primary key, foreign key, ORM, migration

## Prototype for the sim lab head (2026-12-04)
After meeting the head of the sim lab: add a student side and pitch SimWise as a student problem. Built on invented data, front end only.
- [x] Landing page that leads with the student problem; demo sign-in (student or sim team); one-tap role switch
- [x] Student side: case library (search, filters by specialty, year and own class), case page, share button only for cases marked shareable outside, revision quiz (per case and mixed by specialty)
- [x] Sim team side: visibility picker at publish (own cohort, whole school, shareable outside), insights across years (theme by year heat grid, library gaps)
- [x] Netlify config (`netlify.toml` at the repo root)
- [ ] Rugimbana connects the repo in Netlify (one-time), then sends the link
- [ ] Concept note for the sim lab head (after the prototype)
- Concepts: authentication vs authorization, why checks in the browser are not security, single-page app routing on a host

## Phase 2: inputs (walkthrough)
- [ ] Record in the browser or upload audio; transcription job
- [ ] Upload PPTX, PDF, DOCX; text extraction
- [ ] Photos of sim cards read by the vision model
- Concepts: file parsing, MIME types, why files are deleted after reading

## Phase 3: AI pipeline
- [ ] Participant names swapped for "Team member A, B..." before any AI call; final name check on the output
- [ ] Teaching output written as validated JSON, every point tied to a quote; long debriefs split and condensed (WardWise method)
- Concepts: de-identification limits, grounding

## Phase 4: review, edit, publish (walkthrough)
- [ ] Facilitator edits any section, then publishes with a visibility per case (migration: `visibility`, `specialty`, `year_of_study`, `class_of`)
- [ ] Outside-share link: long random token, only for "shareable outside", switched off by unpublishing
- Concepts: unguessable tokens, revocation, public vs private routes

## Phase 5: student library (walkthrough)
- [ ] Library API: only cases this student may see, filtered on the server
- [ ] Revision questions drafted by the AI from the teaching points, checked by the facilitator before publishing
- [ ] Further reading from real APIs only
- [ ] Ask-the-case chat grounded in the session (later)
- Concepts: authorization on the server, query filtering

## Phase 6: dashboard
- [ ] Session cards (processing, draft, published), stats, recurring themes across sessions

## Phase 7: hosting and passcode gate (walkthrough)
- [ ] Free hosting for front end, API and database
- [ ] Team passcode in front of the sim team side (needed before real use)
- Concepts: deployment, environment secrets, cold starts

## Phase 8: accounts (walkthrough, now needed before real use)
- [ ] Real accounts for the sim team and students, roles, class of (Supabase Auth); the student side needs this, so it can no longer wait until "later"
- [ ] What is stored about a student (who they are, quiz answers?) decided and kept to the minimum
- Concepts: authentication vs authorization, sessions and tokens
