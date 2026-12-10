# 08 · Request board and weekly drops

> **For agentic workers:** read [00-roadmap.md](00-roadmap.md) first. Depends on plan 01 phase 2
> (search before asking).

**Goal:** a public, voteable list of missing icons, and a small weekly drop of the most-voted
ones, so people have a reason to come back.

**Novelty:** asking *is* searching. The ⌘K "no result" state turns the query into a request in
one keystroke, and the board shows a **glazed preview of the request** made from the closest
Lucide glyph through plan 02, so people vote on something they can already see and use today.

**Owns:** `site/app/requests/*`, `site/components/Request*.tsx`, `CHANGELOG.md`,
`scripts/drop.mjs`, `.github/ISSUE_TEMPLATE/icon-request.yml`, `.github/workflows/drop.yml`.

## Backend choice

The site is a static export, so the board lives on GitHub: each request is an issue with the
`icon-request` label; a vote is a 👍 reaction. No accounts of our own, no server, no cost. The
board page reads issues at build time and through the public API on the client for fresh counts
(unauthenticated, 60 requests an hour per visitor is enough; cache in `sessionStorage`).

## Phase 1 · Requests on GitHub ✅

- [x] Issue form `icon-request.yml`: name, what it is for (one line), link to an example. Label
  `icon-request`.
- [x] README and site footer: "Missing an icon? Ask for it" linking to the form.
- [x] ⌘K empty state links to the form with `title=` (and the `name` field) prefilled from the query.

## Phase 2 · The board page ✅

- [x] `/requests`: list sorted by 👍, each row a glazed preview, the request, votes, status.
  Built: the preview is the closest existing Glazed tile by meaning search (typo-only matches
  are skipped for a neutral placeholder); status shows open and a `drawing` label. Lucide via
  `glazeSvg` and "shipped in drop N" wait for plan 02's Lucide set and the first drop.
- [x] "Vote" opens the issue on GitHub (we cannot vote for the user).
- [x] Search box first; typing an existing icon's name shows it instead of a request.
- [x] Operate mode: a dense list, no hero.

## Phase 3 · Weekly drops ✅

- [x] `scripts/drop.mjs`: reads the top 10 open requests (or `--from file.json`), writes
  `drops/YYYY-WW.md` as a checklist for the drawer. Tested in `test/drop.test.mjs`.
- [ ] After release, close the shipped issues with a comment naming the version (needs a token;
  for now a checklist step in each drop file).
- [x] `CHANGELOG.md` in Keep a Changelog style; every release lists the icons added with their
  names.
- [ ] The site gets `/changelog` rendering it with each new tile.
- [x] Minor version per drop (`0.3.0`, `0.4.0`…); never remove or rename an icon without a
  deprecation alias for one major.

## Phase 4 · Recognition game (shares with plan 05)

- [ ] `/play`: show a tile, guess what it does, see how others answered. Answers post as reactions
  on a per-icon discussion; scores roll into `research/recognition/scores.json` at build.

## Skills to use

- `design-skills:ux-writing` for the request form copy; `impeccable` (Operate).
