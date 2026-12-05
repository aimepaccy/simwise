# SimWise learning log

## 2026-11-21: planning, and keeping long sessions on track
- **Client-side vs server-side storage.** WardWise keeps packs in each student's browser (IndexedDB), so only that student sees them. SimWise's output is made by one group and read by another, so it must live on a server both can reach. This one requirement is what brings in a database, share links and, later, login.
- **Copy vs fork.** A git fork carries the whole history and every feature of the original. Copying the proven modules gives a clean start and keeps only what fits.
- **Hooks in Claude Code.** A hook is a command the tool runs by itself when an event happens. SimWise has a `SessionStart` hook with the `compact` matcher: after the conversation is summarised to save space, it feeds `PROGRESS.md` and `docs/plan.md` back in, so the state of the work survives the summary.
- You should be able to explain: why a share link forces a server database, and why state belongs in files rather than in an assistant's memory.

## 2026-11-21: front-end shell (built on auto, walkthrough to come)
- **Routing.** A router maps the address bar to a page: `/sessions/septic-shock` shows the review page for that session; `/s/<token>` shows the student page. The `:id` and `:token` parts are route parameters. SimWise uses React Router; WardWise needed none because it had one screen.
- **Scroll-driven animation.** `useInView` notices when something enters the screen (reveals, counters, scramble); `useScroll` turns scroll position into a number from 0 to 1 that can drive anything (the progress bar, the hero parallax).
- **Motion values and springs.** The tilting cards track the pointer as numbers that change many times a second without re-drawing React components; a spring smooths them so the card eases instead of snapping.
- **Accessibility with effects.** `prefers-reduced-motion` is a device setting; every effect checks it. Scrambled text hides from screen readers and gives them the real word instead.
- To explain later: why a share link is a "token", and why the student page lives outside the sim team's layout.

## 2026-11-21: phase 1 built on auto (walkthrough pending)
- The database layer exists: three tables, a first migration, and a CRUD API. The concepts are listed in `docs/glossary.md` (Phase 1) and will be walked through together, following one request from `/docs` to a row in `simwise.db`.
- A design idea worth being able to defend: the teaching is **versioned**, never overwritten, so anyone can see what the AI wrote and what a person changed. That is an audit trail, the same instinct as not erasing entries in a clinical record.

## 2026-12-04: a student side, and who may see what
- **Authentication vs authorization.** Authentication answers "who are you?" (the demo sign-in, later real accounts). Authorization answers "what may you open?" (a student sees their own class's cohort-only cases, not another class's). They are separate pieces of code, and mixing them up is a classic security bug.
- **A check in the browser is not security.** The prototype decides visibility in the browser (`visibleTo()`), which is fine for invented data. With real data, the server must filter, because anyone can open the browser's developer tools and switch a front-end check off. The page also gives the same answer for "does not exist" and "not yours", so it gives nothing away.
- **Open redirects.** After sign-in, the app follows a `next=` address. If it followed any address, a crafted link could send someone to a fake site that looks like SimWise. It only follows addresses inside the app.
- **Transitions and a race.** React Router 7 treats navigation as low priority (a "transition") so the page stays responsive. Changing the role urgently and the address slowly let one render see the new role on the old page, and the guard bounced to sign-in. Doing both in one transition fixed it. The lesson travels: when two pieces of state must change together, change them together.
- **Single-page apps on a host.** There is only one real page, `index.html`; the router draws each screen from the address. A host asked for `/s/abc` looks for that file and returns 404, so the host is told to send every address to `index.html` (a redirect rule in `netlify.toml`; on 2026-12-05 the host moved from Vercel to Netlify, which Rugimbana already uses).
- AI-tool features used: Playwright (a browser driven by code) for screenshots and click-through tests, reused from another project instead of downloading anything; the dataviz skill for the heat grid (one hue, a number in every cell, a scale key).
- You should be able to explain: why "who may see this" must move to the server before real use, and why a facilitator, not a default, decides how far a debrief travels.
