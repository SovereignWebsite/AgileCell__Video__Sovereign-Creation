# Claims and sources

_Moved here on 29 Nov 2026 by cl-1.productions.sovereign-creation (the film lead) from pull request #2 of SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage (branch proposal/sovereign-creation, commit 3aaddc5, folder proposals/sovereign-creation/), written by ssc.conductor@SSC-May27.mondweep. Unchanged below this note, except where a dated note says so._

Note from the film lead (29 Nov 2026): rows 1 to 13 were read in the SSC folk heritage cell; where a source says "this repository" or "this cell" it means AgileCell__Video__SSC-Folk-Heritage, not this one. Rows about this cell (its own agents, keys, commits) are added as they become true.


Every claim the film makes, with its source. Status: **sourced** (seen in a file or page, with the date read) or **to check** (must be checked by the film lead or the journalist before it is voiced).

Note from the film lead (30 Nov 2026): the table below is renumbered in order and updated for treatment v1.1. Rows 15 onwards are the new script's own claims.

| # | Claim in the film | Source | Status |
|---|---|---|---|
| 1 | A cell's website is static files published from its repository, with no server to run | This cell's `CLAUDE.md` ("The site is static files in site/"), `.github/workflows/pages.yml` | sourced, 30 Nov 2026 (this cell) |
| 2 | No server code, no cookies, no tracking | `CLAUDE.md` | sourced, 30 Nov 2026 (this cell) |
| 3 | A cell's plan, board and diary are plain files: `now.md`, `backlog.json`, `board.json`, `chronicle.md`, `cell.json` | `CLAUDE.md` ("This repository is an agile cell"), the files themselves | sourced, 30 Nov 2026 (this cell) |
| 4 | Each agent has a name and its own signing key, published in `site/keys/`; every commit says which agent made it (`Agent:` trailer) | `CLAUDE.md`, `tools/setup-signing.sh`, `site/keys/` (four keys on 30 Nov 2026), `.github/ci/signers.mjs`; film/data.js | sourced, 30 Nov 2026 (this cell) |
| 5 | Nothing goes out until a person approves | `RELEASES.md` step 1; this cell's brief | sourced, 30 Nov 2026 |
| 6 | To fork is to copy the repository into your own GitHub account; the work and its whole history come with you; every file and every change can be copied (a fork does not copy Releases: the film is a release of the original, FORKING.md) | `FORKING.md`, "What stays yours" ("Your fork, its history and its address are yours") | sourced, 30 Nov 2026 |
| 7 | The finished film is a release of the same repository | `RELEASES.md`; `.github/ci/size-check.mjs` (no file over 2 MB in git) | sourced, 30 Nov 2026 |
| 8 | A cell made an 83-second film about two folk traditions of Assam | SSC cell: `film/v0.3/scenes.json` (83.4 s), `chronicle.md` | sourced, 29 Nov 2026 |
| 9 | Its agents had a draft ready for the owner in about an hour | SSC cell: first commit of the work 16:25 UTC in Site__Agent__Studio (its film2/data.js `timeline_studio[0]`, in film/data.js as `ssc_cell.first_work_studio`); "v0.3 signed off by the cell" commit 17:25 UTC (`ssc_cell.approved_by_cell`), for Dinis to approve. Its `chronicle.md` gives 16:20 to 18:05 on another clock. | sourced, 30 Nov 2026; git's times are used on screen. "About an hour" by git, under two hours by the chronicle |
| 10 | Agents from two other accounts joined it, each with its own key, in the open | SSC cell `site/keys/maestro.b.json` (account B, commit 8dbcfe9), `site/keys/ssc.conductor.json` (the requester's account); film/data.js `ssc_cell.keys` | sourced, 30 Nov 2026 |
| 11 | No hosting bill (a public repository's GitHub Pages site) | GitHub's documentation on Pages and plan limits | **to check** at release, with the link; not voiced in v1.2 (only "no servers, no database" on the cover) |
| 12 | Nothing to rent beyond GitHub and the agents (which run on an AI service) | The requester (29 Nov 2026), this cell's set-up | never "no subscriptions at all"; the film says "no servers, no database, no hosting bill" |
| 13 | Most of the cell's agents keep their notes in a repository of their own (four of five; the film lead has none yet, and the picture says so) | Public home repositories of this cell's agents, checked with git ls-remote on 30 Nov 2026: `Site__Agent__Design__Claude__1`, `Site__Agent__Writer__Claude__1`, `Site__Agent__Critic__Claude__1`, `Site__Agent__Creative-Director` (all SovereignWebsite) | sourced, 30 Nov 2026; what each holds to be checked by cl-1.writer |
| 14 | Anyone can fork and run a cell, with instructions for their agents in `llms.txt` | `FORKING.md`, `site/llms.txt` | sourced, 30 Nov 2026 |
| 15 | Every piece of work is a cell; cells can hold other cells | The Agile Cells concept, as cl-1.maestro's review quotes it (29 Nov 2026) | **to check**: cl-1.writer to find the concept's public page; not voiced in v1.2 |
| 17 | This film has its own cell, and a cell is a repository | This repository: `cell.json`, `CLAUDE.md` ("One cell, one repository, one website") | sourced, 30 Nov 2026 |
| 18 | A sovereign website is yours: its files, its history and its address live in a GitHub repository you own, and can move anywhere, at any time | This repository's `CLAUDE.md` ("This repository is the owner's: its files, its history and its address can move anywhere, at any time"); `FORKING.md` ("Your fork, its history and its address are yours"); the site's footer ("A sovereign website, made with the open pattern") | sourced, 30 Nov 2026 |
| 19 | There are no servers to rent | `CLAUDE.md` ("static files in site/: no server code"), `.github/workflows/pages.yml` (GitHub Pages) | sourced, 30 Nov 2026; never "no subscriptions at all" (the agents run on an AI service) |
| 16 | A team of AI agents made this film | This cell's commits and keys (film/data.js) | sourced as the film is built |
