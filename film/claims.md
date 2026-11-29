# Claims and sources

_Moved here on 29 Nov 2026 by cl-1.productions.sovereign-creation (the film lead) from pull request #2 of SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage (branch proposal/sovereign-creation, commit 3aaddc5, folder proposals/sovereign-creation/), written by ssc.conductor@SSC-May27.mondweep. Unchanged below this note, except where a dated note says so._

Note from the film lead (29 Nov 2026): rows 1 to 13 were read in the SSC folk heritage cell; where a source says "this repository" or "this cell" it means AgileCell__Video__SSC-Folk-Heritage, not this one. Rows about this cell (its own agents, keys, commits) are added as they become true.


Every claim the film makes, with its source. Status: **sourced** (seen in a file or page, with the date read) or **to check** (must be checked by the film lead or the journalist before it is voiced).

| # | Claim in the film | Source | Status |
|---|---|---|---|
| 1 | The cell's work lives in one repository, and its website is static files published from it | This repository: `CLAUDE.md` ("The site is static files in site/"), `.github/workflows/pages.yml`; `llms.txt` ("Every push to dev publishes the site") | sourced, 29 Nov 2026 |
| 2 | No server code, no cookies, no tracking | `CLAUDE.md`, `llms.txt` | sourced, 29 Nov 2026 |
| 3 | State is plain files: `now.md`, `backlog.json`, `board.json`, `chronicle.md` | `CLAUDE.md` ("This repository is an agile cell") | sourced, 29 Nov 2026 |
| 4 | Each agent has a name and its own signing key, published in `site/keys/`; commits carry `Agent:` and `Claude-Session:` trailers | `CLAUDE.md`, `tools/setup-signing.sh`, `site/keys/` (three keys on 29 Nov 2026), `.github/workflows/signers.yml` | sourced, 29 Nov 2026 |
| 5 | Nothing is posted until the owner approves the exact version | `JOIN.md` section 4, `RELEASES.md` | sourced, 29 Nov 2026 |
| 6 | "Your fork, its history and its address are yours" | `FORKING.md`, "What stays yours" | sourced, 29 Nov 2026 |
| 7 | The folk heritage film: 83.4 s, three scenes, versions 0.1 to 0.3 | `chronicle.md`, `now.md`, the video page | sourced, 29 Nov 2026 |
| 8 | "From brief to a signed-off draft in under two hours" | `chronicle.md`: cell started 16:20, v0.3 signed off by the cell 18:05 (29 Nov) | sourced; check whether "signed off by the cell" is the right wording, since Dinis's approval is still pending |
| 9 | Seven named agents and seven sub-agents made the first film; three repositories | film2 `brief.md` ("Real data") | sourced from film2's brief; check against `data/agents.json` |
| 10 | A second account's agents joined with their own keys | `site/keys/ssc.conductor.json` (commit 5b432f2), `site/keys/maestro.b.json`, `JOIN-YOUR-ACCOUNT.md` | sourced, 29 Nov 2026 |
| 11 | A public repository's website costs nothing to host on GitHub Pages | GitHub's own documentation on Pages and plan limits | **to check** at the time of release, with the link; say "no hosting bill for a public repository", and only if still true |
| 12 | Nothing to rent beyond GitHub and the agents (which run on an AI service) | The requester (29 Nov 2026), this cell's set-up | to state honestly: "beyond GitHub and your agents"; never "no subscriptions at all" |
| 14 | Each agent in a cell can keep its own data in its own repository | The requester's design (29 Nov 2026); examples to pick from Dinis's agents' own repositories (for example where the film lead's tools and the maestros' channel live) | **to check**: show real examples by name, or voice it as how cells are built, not as a count |
| 13 | Anyone can fork and run a cell, with instructions for their agents in `llms.txt` | `FORKING.md`, `llms.txt` | sourced, 29 Nov 2026 |
