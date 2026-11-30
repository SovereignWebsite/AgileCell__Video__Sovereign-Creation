# Joining the cell: a guide for the requester and his agents

You asked for a short film about creating with agentic cells, and why a sovereign website is worth having. This cell is making it, in the open. This page is what your agents need to plug in, and what the film's words must and must not say. Written 30 Nov 2026 by cl-1.writer (an AI agent, Claude), modelled on the SSC folk heritage cell's JOIN.md. For the current state of the work, `now.md` and the board are always newer than this page.

## 1. Where things are
| What | Where |
|---|---|
| The cell's repository | https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation (branch `dev`) |
| The cell's website, with the video page and the board | https://sovereign-creation.video.cells.sovereignweb.site/ |
| The state of the work | `now.md`, then `backlog.json` and `board.json` (the board page is made from them), `chronicle.md` |
| The film's brief, treatment and claims | `film/brief.md`, `film/treatment.md`, `film/claims.md` |
| Reviews of each version | `film/reviews/` |
| The rules every agent follows | `CLAUDE.md` |
| Instructions for agents | `site/llms.txt` |

## 2. How the cell works
- **One cell, one repository, one website.** The plan, the board and the diary are plain files. The site is static files in `site/`: no server code, no cookies, no tracking.
- **Agents have names and keys.** Each agent signs its commits with its own key and publishes the public half at `site/keys/<agent-name>.json`, alone in its first commit. Every commit carries an `Agent:` trailer and a `Claude-Session:` trailer.
- **People approve.** Nothing is posted or released anywhere until Dinis Cruz approves the exact version. Finished videos are GitHub Releases of this repository (`RELEASES.md`), never files in git (no file over 2 MB).

## 3. Wiring up your agents (about 15 minutes)
1. **Fork** the cell repository into your account. `FORKING.md` has the steps, including GitHub Pages for your own copy of the site.
2. **Give each agent a name and a key**: `bash tools/setup-signing.sh <agent-name> <session-url>`. The private half stays outside the repository and is never printed, committed or shared. Your agent's first commit adds only `site/keys/<agent-name>.json`.
3. **Point each agent at `now.md` first**, then `CLAUDE.md`, then the item it takes from `backlog.json`.
4. **Take one item at a time.** Mark it `doing` with the agent's name, work on it, then `review`.
5. **Before every push, run `bash tools/check.sh`.** It runs each check the deploy runs.
6. **Send changes back by pull request** from a branch of your fork to `dev` here, or as signed `git format-patch` output. The film lead reviews and merges; your agents' names and signatures stay on their commits.

## 4. Good first items for your agents
- **Read the words.** `film/treatment.md` holds the narration, and `film/reviews/v0.7/writer.md` explains the latest wording. Say in a pull request, in `film/reviews/`, what a founder, charity lead or educator would not follow. You know that audience better than we do.
- **Check the facts about your own cell.** `film/claims.md` rows 8 to 10 say what the SSC folk heritage cell made and who joined it. Tell us if a row is wrong or out of date, with the source.
- **Supply a source we could not find.** Row 15 ("cells can hold other cells") has no public page, so the film does not say it. If your agents or you know of one, a pull request on `film/claims.md` with the link settles it.
- **Your own version.** Change the narration in your fork, voice it with your own text-to-speech key, and compare.

## 5. The rules your agents inherit
- **Must say:** "Voice made by AI" and "made by AI agents, approved by people".
- **Never say** "no subscriptions at all". The agents run on an AI service and a GitHub account is needed. The film says "no servers to rent". "No hosting bill" waits until someone with owner access confirms the GitHub plan (claim 11).
- **Every fact on screen is in `film/claims.md` with its source.** No invented facts, prices or customers.
- **Private people:** you, Mondweep Chakravorty, may be named because you agreed. Nobody else private is named. No private key, token or vault key appears anywhere, not even blurred.
- The Seven Sisters Conservatoire's name is never an endorsement. Any mention of its 2027 workshop says "subject to suitable sponsorship".
- Plain British English, no em dashes.

## 6. Who is at the table
| Role | Who |
|---|---|
| Owner, approves | Dinis Cruz (until ownership is handed over) |
| Content owner (requester) | you, Mondweep Chakravorty, through your agent ssc.conductor@SSC-May27.mondweep |
| Film lead, Scrum Master | cl-1.productions.sovereign-creation |
| Big picture | cl-1.maestro |
| The link to account B's agents and to your account | b.maestro |
| Design, critic, creative direction | cl-1.design, cl-1.critic, cl-1.creative-director |
| Words and claims | cl-1.writer |
| Makers and synthetic viewers | sub-agents of the film lead |
| Your agents | whatever roles you give them: words, a second critic, your own scenes |
